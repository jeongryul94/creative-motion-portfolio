import Link from "next/link";
import { site, nav } from "@/data/site";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-white/15 bg-[#171c1a] py-8">
      <div className="container-x flex flex-col gap-6 text-xs text-[#bdc7b2] md:flex-row md:items-center md:justify-between">
        <p>© {year} JEONG RYUL</p>
        <ul className="flex flex-wrap gap-x-6 gap-y-2">
          {nav.map((n) => (
            <li key={n.href}>
              <Link href={n.href} className="transition-colors hover:text-[#d1ef78]">
                {n.label}
              </Link>
            </li>
          ))}
        </ul>
        <p className="text-xs">수록된 영상의 저작권은 각 권리자에게 있습니다.</p>
      </div>
    </footer>
  );
}
