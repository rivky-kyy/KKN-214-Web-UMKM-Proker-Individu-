import { TABLE_NAMES, type TableName } from "./schema";
import type { DataStore } from "./store";

export interface DatabaseValidationReport {
  valid: boolean;
  counts: Record<TableName, number>;
  errors: string[];
  warnings: string[];
}

function missingReference(
  errors: string[],
  source: string,
  sourceId: string,
  field: string,
  targetId: string
) {
  errors.push(`${source} ${sourceId}: referensi ${field}=${targetId} tidak ditemukan.`);
}

export async function validateDatabase(
  store: DataStore
): Promise<DatabaseValidationReport> {
  const [
    users,
    categories,
    umkm,
    umkmOwnerships,
    locations,
    contacts,
    businessHours,
    products,
    productVariants,
    media,
    submissions,
    reviewActions,
    auditLogs,
    notifications,
  ] = await Promise.all([
    store.list("users", { fresh: true }),
    store.list("categories", { fresh: true }),
    store.list("umkm", { fresh: true }),
    store.list("umkmOwnerships", { fresh: true }),
    store.list("locations", { fresh: true }),
    store.list("contacts", { fresh: true }),
    store.list("businessHours", { fresh: true }),
    store.list("products", { fresh: true }),
    store.list("productVariants", { fresh: true }),
    store.list("media", { fresh: true }),
    store.list("submissions", { fresh: true }),
    store.list("reviewActions", { fresh: true }),
    store.list("auditLogs", { fresh: true }),
    store.list("notifications", { fresh: true }),
  ]);
  const data = {
    users,
    categories,
    umkm,
    umkmOwnerships,
    locations,
    contacts,
    businessHours,
    products,
    productVariants,
    media,
    submissions,
    reviewActions,
    auditLogs,
    notifications,
  };
  const counts = Object.fromEntries(
    TABLE_NAMES.map((table) => [table, data[table].length])
  ) as Record<TableName, number>;
  const errors: string[] = [];
  const warnings: string[] = [];

  const userIds = new Set(data.users.map((row) => row.id));
  const categoryIds = new Set(data.categories.map((row) => row.id));
  const umkmIds = new Set(data.umkm.map((row) => row.id));
  const productIds = new Set(data.products.map((row) => row.id));
  const submissionIds = new Set(data.submissions.map((row) => row.id));

  data.umkm.forEach((row) => {
    if (row.primaryCategoryId && !categoryIds.has(row.primaryCategoryId)) {
      missingReference(errors, "UMKM", row.id, "primary_category_id", row.primaryCategoryId);
    }
  });
  data.umkmOwnerships.forEach((row) => {
    if (!umkmIds.has(row.umkmId)) missingReference(errors, "UMKM_OWNERSHIPS", row.id, "umkm_id", row.umkmId);
    if (!userIds.has(row.userId)) missingReference(errors, "UMKM_OWNERSHIPS", row.id, "user_id", row.userId);
    if (row.verifiedBy && !userIds.has(row.verifiedBy)) missingReference(errors, "UMKM_OWNERSHIPS", row.id, "verified_by", row.verifiedBy);
  });
  for (const [name, rows] of [
    ["LOCATIONS", data.locations],
    ["CONTACTS", data.contacts],
    ["BUSINESS_HOURS", data.businessHours],
    ["PRODUCTS", data.products],
  ] as const) {
    rows.forEach((row) => {
      if (!umkmIds.has(row.umkmId)) missingReference(errors, name, row.id, "umkm_id", row.umkmId);
    });
  }
  data.productVariants.forEach((row) => {
    if (!productIds.has(row.productId)) missingReference(errors, "PRODUCT_VARIANTS", row.id, "product_id", row.productId);
  });
  data.submissions.forEach((row) => {
    if (!userIds.has(row.submittedBy)) missingReference(errors, "SUBMISSIONS", row.id, "submitted_by", row.submittedBy);
    if (row.umkmId && !umkmIds.has(row.umkmId)) missingReference(errors, "SUBMISSIONS", row.id, "umkm_id", row.umkmId);
    try {
      JSON.parse(row.payloadSnapshot);
    } catch {
      errors.push(`SUBMISSIONS ${row.id}: payload_snapshot bukan JSON yang valid.`);
    }
  });
  data.reviewActions.forEach((row) => {
    if (!submissionIds.has(row.submissionId)) missingReference(errors, "REVIEW_ACTIONS", row.id, "submission_id", row.submissionId);
    if (!userIds.has(row.reviewerId)) missingReference(errors, "REVIEW_ACTIONS", row.id, "reviewer_id", row.reviewerId);
  });
  data.auditLogs.forEach((row) => {
    if (row.actorUserId && !userIds.has(row.actorUserId)) missingReference(errors, "AUDIT_LOGS", row.id, "actor_user_id", row.actorUserId);
  });
  data.notifications.forEach((row) => {
    if (!userIds.has(row.userId)) missingReference(errors, "NOTIFICATIONS", row.id, "user_id", row.userId);
  });

  const primaryLocationIds = new Set(
    data.locations.filter((row) => row.isPrimary).map((row) => row.umkmId)
  );
  data.umkm
    .filter((row) => row.status === "active" && !primaryLocationIds.has(row.id))
    .forEach((row) => warnings.push(`UMKM aktif ${row.id} belum memiliki lokasi utama.`));

  return { valid: errors.length === 0, counts, errors, warnings };
}
