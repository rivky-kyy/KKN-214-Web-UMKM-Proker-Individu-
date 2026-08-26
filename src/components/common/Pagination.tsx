"use client";

import React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface PaginationProps {
  currentPage: number;
  totalItems: number;
  pageSize: number;
  onPageChange: (page: number) => void;
  onPageSizeChange: (pageSize: number) => void;
  pageSizeOptions?: number[];
  itemLabel?: string;
  variant?: "top" | "bottom";
}

export function Pagination({
  currentPage,
  totalItems,
  pageSize,
  onPageChange,
  onPageSizeChange,
  pageSizeOptions = [15, 30, 50, 100],
  itemLabel = "data",
  variant = "top",
}: PaginationProps) {
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
  const safeCurrentPage = Math.min(Math.max(1, currentPage), totalPages);

  const startIndex = totalItems === 0 ? 0 : (safeCurrentPage - 1) * pageSize + 1;
  const endIndex = Math.min(safeCurrentPage * pageSize, totalItems);

  // Generate page numbers to show (smart window around current page)
  const getPageNumbers = () => {
    const pages: (number | string)[] = [];
    if (totalPages <= 7) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else {
      if (safeCurrentPage <= 4) {
        pages.push(1, 2, 3, 4, 5, "...", totalPages);
      } else if (safeCurrentPage >= totalPages - 3) {
        pages.push(
          1,
          "...",
          totalPages - 4,
          totalPages - 3,
          totalPages - 2,
          totalPages - 1,
          totalPages
        );
      } else {
        pages.push(
          1,
          "...",
          safeCurrentPage - 1,
          safeCurrentPage,
          safeCurrentPage + 1,
          "...",
          totalPages
        );
      }
    }
    return pages;
  };

  const containerClasses =
    variant === "top"
      ? "flex flex-col sm:flex-row items-center justify-between gap-3 p-3 sm:py-2.5 sm:px-4 bg-[#F7FAFC] border border-[#D8E5EB] rounded-2xl"
      : "flex flex-col sm:flex-row items-center justify-between gap-4 py-4 px-2 border-t border-[#D8E5EB] bg-white/50 rounded-b-2xl";

  return (
    <div className={containerClasses}>
      {/* Kiri: Info Data & Selector Limit */}
      <div className="flex flex-wrap items-center justify-between sm:justify-start w-full sm:w-auto gap-2.5 text-xs text-[#53707B]">
        <span>
          Menampilkan <strong className="text-[#00414F]">{startIndex}</strong> -{" "}
          <strong className="text-[#00414F]">{endIndex}</strong> dari{" "}
          <strong className="text-[#00414F]">{totalItems}</strong> {itemLabel}
        </span>

        <div className="flex items-center gap-1.5 ml-auto sm:ml-2">
          <span className="text-[#53707B]">Tampilkan:</span>
          <select
            value={pageSize}
            onChange={(e) => {
              const newSize = Number(e.target.value);
              onPageSizeChange(newSize);
              onPageChange(1); // Reset to page 1 on page size change
            }}
            className="bg-white border border-[#D8E5EB] rounded-lg px-2 py-1 text-xs font-semibold text-[#00414F] focus:outline-none focus:border-[#008BA9] shadow-2xs"
            aria-label="Pilih jumlah baris per halaman"
          >
            {pageSizeOptions.map((size) => (
              <option key={size} value={size}>
                {size} / hal
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Kanan: Navigasi Tombol Halaman */}
      {totalPages > 1 && (
        <div className="flex items-center justify-center w-full sm:w-auto gap-1">
          {/* Tombol Prev */}
          <button
            type="button"
            disabled={safeCurrentPage <= 1}
            onClick={() => onPageChange(safeCurrentPage - 1)}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-[#D8E5EB] bg-white text-xs font-semibold text-[#0F242A] hover:bg-[#E6F7FA] hover:text-[#006A82] disabled:opacity-40 disabled:pointer-events-none transition-colors"
            aria-label="Halaman sebelumnya"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Sebelumnya</span>
          </button>

          {/* Nomor Halaman */}
          <div className="flex items-center gap-1">
            {getPageNumbers().map((p, idx) => {
              if (p === "...") {
                return (
                  <span
                    key={`ellipsis-${idx}`}
                    className="px-1.5 py-1 text-xs text-[#53707B]"
                  >
                    ...
                  </span>
                );
              }

              const isCurrent = p === safeCurrentPage;
              return (
                <button
                  key={p}
                  type="button"
                  onClick={() => onPageChange(p as number)}
                  className={`min-w-7 h-7 sm:min-w-8 sm:h-8 px-2 rounded-lg text-xs font-bold transition-colors ${
                    isCurrent
                      ? "bg-[#008BA9] text-white shadow-2xs"
                      : "bg-white border border-[#D8E5EB] text-[#0F242A] hover:bg-[#E6F7FA] hover:text-[#006A82]"
                  }`}
                  aria-label={`Ke halaman ${p}`}
                  aria-current={isCurrent ? "page" : undefined}
                >
                  {p}
                </button>
              );
            })}
          </div>

          {/* Tombol Next */}
          <button
            type="button"
            disabled={safeCurrentPage >= totalPages}
            onClick={() => onPageChange(safeCurrentPage + 1)}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-[#D8E5EB] bg-white text-xs font-semibold text-[#0F242A] hover:bg-[#E6F7FA] hover:text-[#006A82] disabled:opacity-40 disabled:pointer-events-none transition-colors"
            aria-label="Halaman selanjutnya"
          >
            <span className="hidden sm:inline">Berikutnya</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      )}
    </div>
  );
}
