"use client";

import { useEffect, useState, useRef } from "react";
import { usePathname, useSearchParams } from "next/navigation";

// SVG Data URI: Logo Resmi Desa di Bagian Tengah + Cincin Loading Halus di Sekelilingnya (1.8px)
const SPINNER_FAVICON_SVG = `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="32" height="32"><defs><linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="%23006A82"/><stop offset="100%" stop-color="%23008BA9"/></linearGradient></defs><circle cx="16" cy="16" r="14.5" fill="none" stroke="%23E2EDF2" stroke-width="1.8"/><circle cx="16" cy="16" r="14.5" fill="none" stroke="%23008BA9" stroke-width="2" stroke-linecap="round" stroke-dasharray="32 60"><animateTransform attributeName="transform" type="rotate" from="0 16 16" to="360 16 16" dur="0.9s" repeatCount="indefinite"/></circle><rect x="7" y="7" width="18" height="18" rx="4.5" fill="url(%23g)"/><path d="M9.5 13.5 L16 9.5 L22.5 13.5 L22.5 15.5 L9.5 15.5 Z" fill="%23FFFFFF"/><rect x="11" y="16" width="2" height="4.5" rx="0.5" fill="%23FFFFFF"/><rect x="15" y="16" width="2" height="4.5" rx="0.5" fill="%23F5B544"/><rect x="19" y="16" width="2" height="4.5" rx="0.5" fill="%23FFFFFF"/><rect x="9.5" y="21" width="13" height="1.5" rx="0.5" fill="%23FFFFFF"/></svg>`;

export function RouteLoadingIndicator() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [isLoading, setIsLoading] = useState(false);
  const [progress, setProgress] = useState(0);
  const progressTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Fungsi untuk mengganti Favicon Tab Browser secara realtime
  const setTabFavicon = (url: string) => {
    const existingLinks = document.querySelectorAll("link[rel*='icon']");
    if (existingLinks.length > 0) {
      existingLinks.forEach((link) => {
        (link as HTMLLinkElement).href = url;
      });
    } else {
      const link = document.createElement("link");
      link.rel = "icon";
      link.type = "image/svg+xml";
      link.href = url;
      document.head.appendChild(link);
    }
  };

  const startLoading = () => {
    setIsLoading(true);
    setProgress(25);
    setTabFavicon(SPINNER_FAVICON_SVG);

    if (progressTimerRef.current) clearInterval(progressTimerRef.current);

    // Animasi perayapan halus asimtotik (smooth continuous curve)
    progressTimerRef.current = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 82) {
          return prev + 0.3;
        }
        return prev + (85 - prev) * 0.15;
      });
    }, 180);
  };

  const stopLoading = () => {
    if (progressTimerRef.current) clearInterval(progressTimerRef.current);
    setProgress(100);

    const fadeTimer = setTimeout(() => {
      setIsLoading(false);
      setTimeout(() => {
        setProgress(0);
        setTabFavicon("/icon.svg");
      }, 200);
    }, 280);

    return () => clearTimeout(fadeTimer);
  };

  // Deteksi ketika navigasi selesai (Pathname atau SearchParams berubah)
  useEffect(() => {
    stopLoading();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname, searchParams]);

  // Intersep klik pada semua link internal <a> di halaman
  useEffect(() => {
    const handleDocumentClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement)?.closest("a");
      if (!target) return;

      const href = target.getAttribute("href");
      if (!href) return;

      // Abaikan anchor link (#), link eksternal, link mailto/tel, target="_blank", atau download
      if (
        href.startsWith("#") ||
        href.startsWith("mailto:") ||
        href.startsWith("tel:") ||
        target.target === "_blank" ||
        target.hasAttribute("download")
      ) {
        return;
      }

      // Pastikan link berada di origin/domain yang sama
      try {
        const url = new URL(href, window.location.origin);
        if (url.origin === window.location.origin) {
          const currentFullUrl = window.location.pathname + window.location.search;
          const targetFullUrl = url.pathname + url.search;
          if (currentFullUrl !== targetFullUrl) {
            startLoading();
          }
        }
      } catch {}
    };

    document.addEventListener("click", handleDocumentClick, true);

    return () => {
      document.removeEventListener("click", handleDocumentClick, true);
      if (progressTimerRef.current) clearInterval(progressTimerRef.current);
    };
  }, []);

  if (!isLoading && progress === 0) return null;

  return (
    <div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 z-[99999] h-[2px] bg-transparent pointer-events-none transition-opacity duration-300 ease-out"
      style={{ opacity: isLoading ? 1 : 0 }}
    >
      <div
        className="h-full bg-[#008BA9] relative shadow-[0_0_8px_rgba(0,139,169,0.35)]"
        style={{
          width: `${progress}%`,
          transition: "width 400ms cubic-bezier(0.16, 1, 0.3, 1)",
        }}
      >
        {/* Subtle head shimmer / soft glow tip */}
        <div className="absolute right-0 top-0 bottom-0 w-16 bg-gradient-to-r from-transparent via-white/30 to-white/80 opacity-90" />
      </div>
    </div>
  );
}
