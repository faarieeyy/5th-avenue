"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navigation() {
  const [showNavbar, setShowNavbar] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  const isHome = pathname === "/";

  useEffect(() => {
    const handleScroll = () => {
      if (isHome) {
        // Stay hidden during the 886-frame hero video scrub; reveal when 5TH AVENUE enters
        setShowNavbar(window.scrollY >= window.innerHeight * 13.2);
      } else {
        setShowNavbar(true);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [pathname, isHome]);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
  }, [mobileMenuOpen]);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "All Collections", href: "/all-collections" },
    { name: "School", href: "/school-uniforms" },
    { name: "Healthcare", href: "/healthcare-uniforms" },
    { name: "Work Wear", href: "/work-wear" },
    { name: "About", href: "/about" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <>
      <header
        className={`fixed top-4 md:top-5 left-0 w-full z-[100] px-4 md:px-8 flex items-center justify-center pointer-events-none transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          showNavbar ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-full"
        }`}
      >
        {/* Liquid-Glass Floating Pill Container */}
        <nav
          aria-label="Primary Navigation"
          className="pointer-events-auto flex items-center justify-between md:justify-center gap-1.5 sm:gap-2 p-1.5 rounded-full bg-slate-900/45 backdrop-blur-2xl border border-white/30 shadow-[0_12px_36px_rgba(0,0,0,0.22),inset_0_1px_1px_rgba(255,255,255,0.45)] w-full max-w-fit"
        >
          {/* Brand Logo Pill */}
          <Link
            href="/"
            className="font-fmrg-serif text-xl sm:text-2xl leading-none text-white px-4 py-1.5 rounded-full hover:bg-white/15 transition-colors shrink-0"
          >
            5.A
          </Link>

          {/* Desktop Links (Active link gets solid white pill, others stay semi-transparent glass) */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`px-4 lg:px-5 py-2 rounded-full text-xs tracking-wide transition-all duration-300 whitespace-nowrap ${
                    isActive
                      ? "bg-white text-[#111111] font-semibold shadow-sm"
                      : "text-white/90 hover:text-white hover:bg-white/15 font-medium"
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </div>

          {/* Mobile Hamburger Button inside glass pill */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            className="md:hidden flex flex-col justify-center items-center gap-1.5 w-10 h-9 rounded-full bg-white/15 hover:bg-white/25 transition-colors shrink-0 mr-0.5"
          >
            <span
              className={`w-5 h-0.5 bg-white transition-all duration-300 ${
                mobileMenuOpen ? "rotate-45 translate-y-2" : ""
              }`}
            ></span>
            <span
              className={`w-5 h-0.5 bg-white transition-all duration-300 ${
                mobileMenuOpen ? "opacity-0" : ""
              }`}
            ></span>
            <span
              className={`w-5 h-0.5 bg-white transition-all duration-300 ${
                mobileMenuOpen ? "-rotate-45 -translate-y-2" : ""
              }`}
            ></span>
          </button>
        </nav>
      </header>

      {/* Mobile Menu Drawer Overlay */}
      <div
        className={`fixed inset-0 z-[95] bg-[#0F172A]/95 backdrop-blur-2xl text-white flex flex-col justify-between p-8 md:hidden transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          mobileMenuOpen
            ? "opacity-100 pointer-events-auto translate-y-0"
            : "opacity-0 pointer-events-none -translate-y-4"
        }`}
      >
        <div className="pt-24 flex flex-col gap-5">
          <span className="fmrg-nav-link text-gray-400 text-xs tracking-[0.2em]">Navigation</span>
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`font-fmrg-serif text-3xl transition-colors ${
                  isActive ? "text-white underline underline-offset-8" : "text-white/75 hover:text-white"
                }`}
              >
                {link.name}
              </Link>
            );
          })}
        </div>

        <div className="border-t border-white/10 pt-6 flex flex-col gap-2 text-sm text-gray-400">
          <p className="font-fmrg-serif text-lg text-white">5th Avenue. A Uniform Brand</p>
          <p>Coimbatore, Tamil Nadu</p>
        </div>
      </div>
    </>
  );
}
