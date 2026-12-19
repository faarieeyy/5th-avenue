"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Footer() {
  const pathname = usePathname();
  const isWorkWear = pathname === "/work-wear";

  return (
    <footer
      className={`py-24 px-8 md:px-12 flex flex-col md:flex-row justify-between items-end transition-colors ${
        isWorkWear
          ? "bg-white text-[#0F172A] border-t border-slate-200"
          : "bg-fmrg-text text-fmrg-bg"
      }`}
    >
      <div className="mb-16 md:mb-0">
        <h2 className="font-fmrg-serif text-5xl md:text-7xl mb-4">5th Avenue.</h2>
        <p className={`fmrg-nav-link ${isWorkWear ? "text-slate-500" : "text-gray-400"}`}>
          A Uniform Brand &copy; 2026
        </p>
      </div>

      <div className={`flex gap-16 md:gap-32 fmrg-nav-link ${isWorkWear ? "text-slate-600" : "text-gray-400"}`}>
        <div className="flex flex-col gap-4">
          <Link
            href="/contact"
            className={isWorkWear ? "hover:text-slate-950 transition-colors" : "hover:text-white transition-colors"}
          >
            Contact Us
          </Link>
          <a
            href="mailto:5thavenueuniforms@gmail.com"
            className={isWorkWear ? "hover:text-slate-950 transition-colors" : "hover:text-white transition-colors"}
          >
            Email
          </a>
        </div>
        <div className="flex flex-col gap-4">
          <span>Coimbatore, India</span>
          <span>+91 97900 03637</span>
        </div>
      </div>
    </footer>
  );
}
