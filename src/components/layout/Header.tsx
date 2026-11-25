"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Menu, X } from "lucide-react";
import { nav, site } from "@/data/site";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const toggleRef = useRef<HTMLButtonElement>(null);

  // 첫 화면의 다크 헤더를 스크롤 후 밝은 고정 메뉴로 전환합니다.
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const solid = scrolled || open;
  const dark = pathname === "/" && !solid;

  return (
    <header
      className={[
        "fixed inset-x-0 top-0 z-50 transition-[transform,background-color,border-color] duration-500 ease-out",
        "translate-y-0",
        dark ? "border-b border-white/15 bg-[#171c1a] text-[#f3f4ed]" : "border-b border-line/80 bg-ink/95 text-fg backdrop-blur-xl",
      ].join(" ")}
    >
      <div className="container-x flex h-16 items-center justify-between md:h-[4.5rem]">
        <Link href="/" className="group flex items-center gap-2.5" aria-label={`${site.name} 홈`}>
          <span
            aria-hidden
            className={`grid size-9 place-items-center text-[15px] font-black leading-none tracking-[-0.06em] transition-transform duration-300 group-hover:-rotate-6 ${dark ? "bg-[#d1ef78] text-[#171c1a]" : "bg-[#263724] text-white"}`}
          >
            JR
          </span>
          <span className="text-[17px] font-semibold tracking-[-0.02em]">정률<span className="ml-2 text-[10px] font-normal tracking-[.08em] opacity-60">CREATIVE PORTFOLIO</span></span>
        </Link>

        <nav aria-label="주 메뉴" className="hidden lg:block">
          <ul className="flex items-center gap-6">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="group relative py-2 text-[14px] opacity-80 transition-opacity hover:opacity-100"
                >
                  {item.label}
                  <span className="absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-lime transition-transform duration-500 ease-out group-hover:scale-x-100" />
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/#contact"
                className={`inline-flex items-center px-4 py-2 text-xs font-semibold transition-opacity hover:opacity-85 ${dark ? "bg-[#d1ef78] text-[#171c1a]" : "bg-[#263724] text-white"}`}
              >
                연락하기
              </Link>
            </li>
          </ul>
        </nav>

        <button
          ref={toggleRef}
          type="button"
          className="-mr-2 grid size-11 place-items-center lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "메뉴 닫기" : "메뉴 열기"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-menu"
            aria-label="모바일 메뉴"
            className="fixed inset-x-0 top-16 h-[calc(100dvh-4rem)] bg-ink md:top-[4.5rem] md:h-[calc(100dvh-4.5rem)] lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <ul className="container-x flex flex-col gap-1 pt-8">
              {nav.map((item, i) => (
                <motion.li
                  key={item.href}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 + i * 0.06, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                >
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="display flex items-baseline justify-between border-b border-line py-4 text-4xl"
                  >
                    {item.label}
                  </Link>
                </motion.li>
              ))}
            </ul>
            <p className="container-x mt-10 text-sm text-muted">{site.contact.email}</p>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
