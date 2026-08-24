import assert from "node:assert/strict";
import { generateKeyPairSync } from "node:crypto";
import seedData from "../spreadsheet/seed-data.json";
import { GoogleSheetsStore } from "../src/db/google-sheets-store";
import { MemoryStore, type SeedData } from "../src/db/memory-store";
import {
  dateToSheetSerial,
  headersFor,
} from "../src/db/schema";
import { validateDatabase } from "../src/db/validate-database";
import { verifyPassword } from "../src/lib/auth/password";

async function main() {
  const store = new MemoryStore(seedData as unknown as SeedData);
  const report = await validateDatabase(store);
  assert.equal(report.valid, true, report.errors.join("\n"));
  assert.equal(report.counts.users, 6);
  assert.equal(report.counts.umkm, 5);
  assert.equal(report.counts.products, 6);
  const users = await store.list("users");
  assert.equal(
    verifyPassword(
      "admin123",
      users.find((item) => item.id === "usr-admin-desa")?.passwordHash || ""
    ),
    true
  );
  assert.equal(
    verifyPassword(
      "password123",
      users.find((item) => item.id === "usr-owner-siti")?.passwordHash || ""
    ),
    true
  );

  const activeUmkm = (await store.list("umkm")).filter(
    (item) => item.status === "active"
  );
  assert.equal(activeUmkm.length, 5);
  assert.equal(
    (await store.list("products")).filter((item) => item.status === "active").length,
    6
  );

  await store.insert("notifications", {
    id: "notif-test",
    userId: "usr-owner-siti",
    title: "Tes",
    message: "Lapisan spreadsheet dapat menulis data.",
  });
  assert.equal((await store.list("notifications")).length, 1);
  await store.updateById("notifications", "notif-test", { isRead: true });
  assert.equal((await store.list("notifications"))[0].isRead, true);

  const privateKey = generateKeyPairSync("rsa", { modulusLength: 2048 })
    .privateKey.export({ type: "pkcs8", format: "pem" })
    .toString();
  const categoryValues: unknown[][] = [
    headersFor("categories"),
    [
      "cat-test",
      "Kategori Test",
      "kategori-test",
      "Data uji",
      "Leaf",
      1,
      true,
      dateToSheetSerial(new Date("2026-01-01T00:00:00Z")),
      dateToSheetSerial(new Date("2026-01-01T00:00:00Z")),
    ],
  ];
  const mockFetch: typeof fetch = async (input, init) => {
    const url = String(input);
    if (url.includes("oauth2.googleapis.com/token")) {
      return new Response(JSON.stringify({ access_token: "test-token", expires_in: 3600 }), {
        status: 200,
        headers: { "content-type": "application/json" },
      });
    }
    assert.equal(new Headers(init?.headers).get("authorization"), "Bearer test-token");
    const decoded = decodeURIComponent(new URL(url).pathname);
    const method = init?.method || "GET";
    if (decoded.includes("/values/'CATEGORIES'!A:ZZ") && method === "GET") {
      return Response.json({ values: categoryValues });
    }
    if (decoded.includes(":append") && method === "POST") {
      const body = JSON.parse(String(init?.body)) as { values: unknown[][] };
      categoryValues.push(...body.values);
      return Response.json({ updates: { updatedRows: body.values.length } });
    }
    if (decoded.includes("/values/'CATEGORIES'!A2:I2") && method === "PUT") {
      const body = JSON.parse(String(init?.body)) as { values: unknown[][] };
      categoryValues[1] = body.values[0];
      return Response.json({ updatedRows: 1 });
    }
    throw new Error(`Request mock tidak dikenali: ${method} ${decoded}`);
  };
  const googleStore = new GoogleSheetsStore(
    {
      spreadsheetId: "spreadsheet-test",
      serviceAccountEmail: "test@example.iam.gserviceaccount.com",
      privateKey,
      cacheTtlMs: 0,
    },
    mockFetch
  );
  assert.equal((await googleStore.list("categories")).length, 1);
  await googleStore.insert("categories", {
    id: "cat-baru",
    name: "Kategori Baru",
    slug: "kategori-baru",
    sortOrder: 2,
  });
  assert.equal((await googleStore.list("categories", { fresh: true })).length, 2);
  await googleStore.updateById("categories", "cat-test", {
    isActive: false,
    updatedAt: new Date("2026-01-02T00:00:00Z"),
  });
  assert.equal((await googleStore.list("categories", { fresh: true }))[0].isActive, false);
  console.log("Seluruh pengujian lapisan data spreadsheet berhasil.");
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
