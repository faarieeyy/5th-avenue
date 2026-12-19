"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      // 1. Arch Wheel Cards Fan-Out Entrance
      gsap.fromTo(
        ".arch-wheel-card",
        { scale: 0.75, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 0.9,
          stagger: 0.06,
          ease: "power3.out",
          delay: 0.1,
        }
      );

      // 2. Center Hero Copy Entrance
      gsap.fromTo(
        ".hero-stagger",
        { y: 24, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.85, stagger: 0.1, ease: "power3.out", delay: 0.35 }
      );

      // 3. Dark Bento Grid Scroll Reveal
      gsap.fromTo(
        ".bento-card",
        { scale: 0.88, y: 36, opacity: 0 },
        {
          scale: 1,
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.09,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".bento-grid-section",
            start: "top 78%",
          },
        }
      );
    },
    { scope: containerRef }
  );

  const archCards = [
    { title: "Primary School Set", img: "/images/products/primary_girl_skirt_uniform.jpeg" },
    { title: "Physician Lab Coat", img: "/images/products/medical_doctor_full_coat_male.jpeg" },
    { title: "Quad-House Sports", img: "/images/products/sports_house_quad_chevron.jpeg" },
    { title: "Hospitality Waistcoat", img: "/images/work/work_06.jpeg" },
    { title: "Work Wear Formals", img: "/images/work/work_01.jpeg" },
    { title: "Cobalt V-Neck Scrubs", img: "/images/products/medical_royal_blue_scrub_set.jpeg" },
    { title: "Executive Team Suite", img: "/images/work/work_10.jpeg" },
  ];

  return (
    <main ref={containerRef} className="bg-[#EBE9E4] text-[#111111] min-h-screen overflow-hidden">
      {/* ─────────────────────────────────────────────────────────────
          1. SEMICIRCULAR ARCH WHEEL HERO (7 Larger Well-Spaced Portrait Cards)
      ───────────────────────────────────────────────────────────────── */}
      <section className="relative pt-24 md:pt-28 pb-12 px-4 sm:px-6 overflow-hidden">
        <div className="relative w-full max-w-[1240px] h-[560px] sm:h-[620px] md:h-[680px] mx-auto flex flex-col items-center justify-end">
          {/* Semicircular Arch of 7 Larger Portrait Uniform Cards */}
          <div className="pointer-events-none absolute inset-x-0 bottom-[60px] flex items-center justify-center">
            {archCards.map((card, idx) => {
              const total = archCards.length;
              // Spread 7 larger cards cleanly from -84deg to +84deg
              const deg = -84 + (idx / (total - 1)) * 168;
              const rad = (deg * Math.PI) / 180;
              const radiusX = 520;
              const radiusY = 430;
              const x = Math.sin(rad) * radiusX;
              const y = -Math.cos(rad) * radiusY;

              return (
                <div
                  key={card.title}
                  style={{
                    transform: `translate(${x}px, ${y}px) rotate(${deg * 0.72}deg)`,
                  }}
                  className="arch-wheel-card absolute w-28 sm:w-36 md:w-44 aspect-[3/4] rounded-2xl overflow-hidden shadow-xl border-2 border-white bg-[#EAE5DF]"
                >
                  <img
                    src={card.img}
                    alt={card.title}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              );
            })}
          </div>

          {/* Centered Headline, Subtitle & Dark Pill CTA Inside the Arch */}
          <div className="relative z-20 text-center max-w-xl mx-auto px-4 mb-6">
            <h1 className="hero-stagger font-fmrg-serif text-3xl sm:text-4xl md:text-5xl leading-[1.12] tracking-tight text-[#111111] mb-3.5">
              Crafting Institutional
              <br />
              Uniforms With Pride
            </h1>

            <p className="hero-stagger font-fmrg-sans text-xs sm:text-sm text-neutral-500 max-w-md mx-auto leading-relaxed mb-6">
              Tailored comfort, breathable weaves, and cohesive identity across schools, healthcare, and enterprises.
            </p>

            <div className="hero-stagger mb-8">
              <Link
                href="/all-collections"
                className="inline-flex items-center gap-2.5 px-7 py-3 rounded-full bg-[#1C1D20] hover:bg-black text-white text-xs font-medium tracking-wide transition-colors shadow-lg"
              >
                <span>Explore Collections</span>
                <span>→</span>
              </Link>
            </div>

            {/* Bottom 3-Column Feature Strip */}
            <div className="hero-stagger w-full max-w-2xl mx-auto grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-black/10 pt-2 text-center">
              <div className="px-5 py-2">
                <h3 className="font-fmrg-serif text-base text-[#111111] mb-1">Mill-Direct Fabrics</h3>
                <p className="text-[11px] text-neutral-500 leading-relaxed">
                  Combed cottons and clinical blends tested for daily wear.
                </p>
              </div>
              <div className="px-5 py-2">
                <h3 className="font-fmrg-serif text-base text-[#111111] mb-1">14-Day Turnaround</h3>
                <p className="text-[11px] text-neutral-500 leading-relaxed">
                  Fast, individually sorted batch delivery across India.
                </p>
              </div>
              <div className="px-5 py-2">
                <h3 className="font-fmrg-serif text-base text-[#111111] mb-1">Diverse Verticals</h3>
                <p className="text-[11px] text-neutral-500 leading-relaxed">
                  Dedicated uniform lines for schools, hospitals, and offices.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          2. DARK BENTO SHOWCASE GRID (Exact Reference Bento Structure)
      ───────────────────────────────────────────────────────────────── */}
      <section className="bento-grid-section bg-[#0C0D0F] text-white py-16 md:py-24 px-5 sm:px-8 md:px-12">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-5">
          {/* Top-Left Card (4 cols): Crafted for you! */}
          <Link
            href="/work-wear"
            className="bento-card md:col-span-4 relative h-[230px] sm:h-[260px] rounded-3xl overflow-hidden bg-neutral-900 group"
          >
            <img
              src="/images/work/work_06.jpeg"
              alt="Crafted for every role"
              className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/35 to-transparent" />
            <div className="absolute inset-0 p-6 flex flex-col justify-center">
              <h2 className="font-fmrg-sans font-bold text-2xl sm:text-3xl leading-tight text-white">
                Crafted
                <br />
                for you!
              </h2>
            </div>
          </Link>

          {/* Top-Right Wide Card (8 cols): +500k Uniforms */}
          <Link
            href="/all-collections"
            className="bento-card md:col-span-8 relative h-[230px] sm:h-[260px] rounded-3xl overflow-hidden bg-neutral-900 group"
          >
            <img
              src="/images/work/work_01.jpeg"
              alt="500k+ Uniforms Delivered"
              className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />
            <div className="absolute inset-0 p-6 sm:p-8 flex flex-col justify-between">
              <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-neutral-300">
                5TH AVENUE ATELIER
              </span>
              <div>
                <span className="block font-fmrg-sans font-bold text-4xl sm:text-5xl md:text-6xl text-white tracking-tight">
                  +500k
                </span>
                <span className="block text-xs sm:text-sm text-neutral-300 mt-1">
                  Uniforms delivered to institutions nationwide
                </span>
              </div>
            </div>
          </Link>

          {/* Bottom-Left Tall Card (4 cols): OVER 150 Institutions trusted */}
          <Link
            href="/healthcare-uniforms"
            className="bento-card md:col-span-4 md:row-span-2 relative min-h-[340px] md:min-h-[420px] rounded-3xl overflow-hidden bg-neutral-900 group"
          >
            <img
              src="/images/products/medical_royal_blue_scrub_set.jpeg"
              alt="Healthcare and institutional partners"
              className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/75 via-black/20 to-black/50" />
            <div className="absolute top-7 left-7 right-7">
              <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-neutral-300 block mb-2">
                OVER 150
              </span>
              <h3 className="font-fmrg-sans font-bold text-2xl sm:text-3xl leading-tight text-white">
                Institutions
                <br />
                trusted
              </h3>
            </div>
          </Link>

          {/* Middle Row Right (8 cols split into 2 cards: Mill-Direct & Custom Fit) */}
          <Link
            href="/school-uniforms"
            className="bento-card md:col-span-4 relative h-[195px] rounded-3xl overflow-hidden bg-neutral-900 group"
          >
            <img
              src="/images/products/kindergarten_girl_pinafore.jpeg"
              alt="Mill-Direct Fabrics"
              className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-amber-950/75 via-black/35 to-transparent" />
            <div className="absolute inset-0 p-6 flex items-center">
              <h3 className="font-fmrg-sans font-bold text-2xl sm:text-3xl text-white">
                Mill-Direct
              </h3>
            </div>
          </Link>

          <Link
            href="/sports-wear"
            className="bento-card md:col-span-4 relative h-[195px] rounded-3xl overflow-hidden bg-neutral-900 group"
          >
            <img
              src="/images/products/sports_house_quad_chevron.jpeg"
              alt="Custom Fit Grading"
              className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-slate-950/80 via-black/40 to-transparent" />
            <div className="absolute inset-0 p-6 flex items-center">
              <h3 className="font-fmrg-sans font-bold text-2xl sm:text-3xl text-white">
                Custom Fit
              </h3>
            </div>
          </Link>

          {/* Bottom Row Right (8 cols split into 2 cards: 4-Stage Craft & 14 Days) */}
          <Link
            href="/work-wear"
            className="bento-card md:col-span-5 relative h-[210px] rounded-3xl overflow-hidden bg-neutral-900 group"
          >
            <img
              src="/images/work/work_04.jpeg"
              alt="4-Stage Craftsmanship"
              className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/35 to-black/30" />
            <div className="absolute inset-0 p-6 flex flex-col justify-between">
              <span className="text-[10px] font-mono uppercase tracking-[0.22em] text-neutral-300">
                COIMBATORE PLANT
              </span>
              <div>
                <h3 className="font-fmrg-sans font-bold text-2xl sm:text-3xl text-white">
                  Tailoring
                </h3>
                <p className="text-xs text-neutral-300 mt-0.5">
                  with 4-stage quality assurance
                </p>
              </div>
            </div>
          </Link>

          <Link
            href="/contact"
            className="bento-card md:col-span-3 relative h-[210px] rounded-3xl overflow-hidden bg-neutral-900 group"
          >
            <img
              src="/images/products/primary_boy_plaid_shorts.jpeg"
              alt="14-Day Turnaround"
              className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/35 to-black/40" />
            <div className="absolute inset-0 p-6 flex flex-col justify-center">
              <span className="text-xs text-neutral-300 mb-1">Turnaround</span>
              <span className="font-fmrg-sans font-bold text-4xl text-white tracking-tight">
                14 Days
              </span>
            </div>
          </Link>
        </div>
      </section>
    </main>
  );
}
