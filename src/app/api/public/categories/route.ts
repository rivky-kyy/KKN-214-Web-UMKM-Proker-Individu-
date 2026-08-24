import { NextResponse } from "next/server";
import { getActiveCategories } from "@/domain/categories/queries";

export async function GET() {
  try {
    const data = await getActiveCategories();
    return NextResponse.json({
      data,
      meta: {
        total: data.length,
        timestamp: new Date().toISOString(),
      },
    });
  } catch (error: any) {
    return NextResponse.json(
      {
        error: {
          code: "SERVER_ERROR",
          message: "Gagal mengambil daftar kategori.",
        },
      },
      { status: 500 }
    );
  }
}
