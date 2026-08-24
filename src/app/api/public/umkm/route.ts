import { NextRequest, NextResponse } from "next/server";
import { getPublicUmkmList } from "@/domain/umkm/queries";

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const search = searchParams.get("q") || undefined;
    const category = searchParams.get("category") || undefined;
    const hamlet = searchParams.get("hamlet") || undefined;
    const limit = Number(searchParams.get("limit")) || 20;
    const offset = Number(searchParams.get("offset")) || 0;

    const data = await getPublicUmkmList({
      search,
      category,
      hamlet,
      limit,
      offset,
    });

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
          message: "Gagal mengambil daftar katalog UMKM.",
        },
      },
      { status: 500 }
    );
  }
}
