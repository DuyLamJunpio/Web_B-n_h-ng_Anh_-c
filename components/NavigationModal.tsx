"use client";

import { useEffect } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, X } from "lucide-react";
import { useCart } from "@/lib/CartContext";

export default function NavigationModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const { categories, setSelectedCategory } = useCart();

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "unset";
    return () => { document.body.style.overflow = "unset"; };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }} className="fixed inset-0 z-50 flex flex-col overflow-y-auto bg-[#f3f1eb] p-5 sm:p-10 lg:p-14 text-[#282723]">
          <div className="relative mx-auto flex w-full max-w-[1400px] items-center justify-between border-b border-[#282723]/15 pb-4 sm:pb-6">
            <span className="hidden sm:inline text-xs font-semibold uppercase tracking-[0.18em] text-[#77736b]">Menu điều hướng</span>
            <Link href="/" onClick={onClose} className="text-2xl sm:text-3xl font-normal tracking-[0.18em] absolute left-1/2 -translate-x-1/2">RUNGU</Link>
            <button type="button" onClick={onClose} className="flex items-center gap-1.5 sm:gap-2 border border-[#282723]/25 px-3 py-1.5 sm:px-4 sm:py-2 text-xs sm:text-sm font-medium transition-colors hover:border-[#282723] cursor-pointer ml-auto" aria-label="Đóng menu"><X className="h-4 w-4" strokeWidth={1.25} />Đóng</button>
          </div>

          <nav aria-label="Menu mở rộng" className="mx-auto my-auto w-full max-w-3xl py-6 sm:py-10">
            <Link
              href="/san-pham"
              onClick={() => {
                setSelectedCategory("all");
                onClose();
              }}
              className="group flex w-full items-center justify-between border-b border-[#282723]/15 py-3.5 text-left transition-colors hover:border-[#282723]/45 sm:py-5"
            >
              <div>
                <span className="block text-xl font-normal tracking-[-0.03em] sm:text-3xl">Sản phẩm</span>
                <span className="mt-0.5 block text-xs text-[#77736b] sm:text-sm">Khám phá tất cả vật phẩm mộc & hương thơm</span>
              </div>
              <ArrowRight className="h-4 w-4 shrink-0 text-[#77736b] group-hover:text-[#9d753d] sm:h-5 sm:w-5" strokeWidth={1.25} />
            </Link>

            {categories.map((category) => (
              <Link
                key={category.slug}
                href={`/san-pham?category=${encodeURIComponent(category.slug)}`}
                onClick={() => {
                  setSelectedCategory(category.slug);
                  onClose();
                }}
                className={`group flex w-full items-center justify-between gap-3 border-b border-[#282723]/15 py-3.5 text-left transition-colors hover:border-[#282723]/45 sm:py-5 ${category.parent_id !== null ? "pl-4" : ""}`}
              >
                <div className="min-w-0">
                  <span className="block break-words text-xl font-normal tracking-[-0.03em] sm:text-3xl">{category.name}</span>
                  {category.description && (
                    <span className="mt-0.5 block text-xs sm:text-sm text-[#77736b]">{category.description}</span>
                  )}
                </div>
                <ArrowRight className="h-4 w-4 shrink-0 sm:h-5 sm:w-5 text-[#77736b] transition-transform duration-300 group-hover:translate-x-1 group-hover:text-[#9d753d]" strokeWidth={1.25} />
              </Link>
            ))}
            {/* 8. Thư viện */}
            <Link
              href="/#stories"
              onClick={onClose}
              className="group flex w-full items-center justify-between border-b border-[#282723]/15 py-3.5 sm:py-5 text-left transition-colors hover:border-[#282723]/45"
            >
              <div>
                <span className="block text-xl font-normal tracking-[-0.03em] sm:text-3xl">Thư viện</span>
                <span className="mt-0.5 block text-xs sm:text-sm text-[#77736b]">Kho lưu trữ những câu chuyện phía sau mùi hương</span>
              </div>
              <ArrowRight className="h-4 w-4 sm:h-5 sm:w-5 text-[#77736b] transition-transform duration-300 group-hover:translate-x-1 group-hover:text-[#9d753d]" strokeWidth={1.25} />
            </Link>

            {/* 9. Liên hệ */}
            <Link
              href="/#contact"
              onClick={onClose}
              className="group flex w-full items-center justify-between border-b border-[#282723]/15 py-3.5 sm:py-5 text-left transition-colors hover:border-[#282723]/45"
            >
              <div>
                <span className="block text-xl font-normal tracking-[-0.03em] sm:text-3xl">Liên hệ</span>
                <span className="mt-0.5 block text-xs sm:text-sm text-[#77736b]">Cửa hàng tại Hà Nội, hỗ trợ khách hàng và gửi lời nhắn</span>
              </div>
              <ArrowRight className="h-4 w-4 sm:h-5 sm:w-5 text-[#77736b] transition-transform duration-300 group-hover:translate-x-1 group-hover:text-[#9d753d]" strokeWidth={1.25} />
            </Link>
          </nav>

          <div className="mx-auto flex w-full max-w-[1400px] flex-col gap-2 border-t border-[#282723]/15 pt-5 text-xs sm:text-sm text-[#77736b] text-center sm:text-left sm:flex-row sm:items-center sm:justify-between">
            <span>Hương thơm tự nhiên cho những ngày bình thường.</span>
            <span>
              hello@rungu.vn •{" "}
              <a href="tel:0945958185" className="hover:text-[#282723] transition-colors">
                0945 958 185
              </a>
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
