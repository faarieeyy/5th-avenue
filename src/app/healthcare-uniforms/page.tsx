"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SplitText from "@/components/SplitText";
import Link from "next/link";
import PageScribbles from "@/components/PageScribbles";

gsap.registerPlugin(ScrollTrigger);

export default function HealthcareUniforms() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    // Hero text animation
    gsap.fromTo(".reveal-text .split-char",
      { y: 100, opacity: 0 },
      { y: 0, opacity: 1, duration: 1.5, stagger: 0.04, ease: "power4.out", delay: 0.2 }
    );

    // Hero Parallax Scrub
    const heroTl = gsap.timeline({
      scrollTrigger: {
        trigger: ".healthcare-hero",
        start: "top top",
        end: "+=150%",
        pin: true,
        scrub: 1,
      }
    });

    gsap.utils.toArray(".parallax-img").forEach((img: any) => {
      const speed = parseFloat(img.getAttribute("data-speed") || "1");
      heroTl.to(img, {
        y: () => -window.innerHeight * speed,
        ease: "none"
      }, 0);
    });

    // Make sure the first image is visible on load
    gsap.set(".product-image-0", { opacity: 1, scale: 1 });

    const textSections = gsap.utils.toArray(".text-section");

    textSections.forEach((section: any, i) => {
      // Title text reveal animation
      const titleChars = section.querySelectorAll(".product-title .split-char");
      if (titleChars.length) {
        gsap.fromTo(titleChars,
          { y: "100%", opacity: 0 },
          {
            y: "0%", opacity: 1, duration: 0.8, stagger: 0.015, ease: "power4.out",
            scrollTrigger: {
              trigger: section,
              start: "top 75%",
              toggleActions: "play none none reverse",
            }
          }
        );
      }

      // Sticky image crossfade logic
      ScrollTrigger.create({
        trigger: section,
        start: "top 50%",
        end: "bottom 50%",
        onEnter: () => {
          gsap.to(".product-image", { opacity: 0, scale: 1.03, duration: 0.4, ease: "power2.inOut" });
          gsap.to(`.product-image-${i}`, { opacity: 1, scale: 1, duration: 0.5, ease: "power2.out" });
        },
        onEnterBack: () => {
          gsap.to(".product-image", { opacity: 0, scale: 1.03, duration: 0.4, ease: "power2.inOut" });
          gsap.to(`.product-image-${i}`, { opacity: 1, scale: 1, duration: 0.5, ease: "power2.out" });
        }
      });
    });
  }, { scope: containerRef });

  const products = [
    {
      title: "Physician's Consultation Lab Coat",
      role: "Senior Physician & Consultant",
      desc: "Fluid-repellent poly-viscose lab coat with crisp notched lapels, stethoscope pockets, and stain-resistant white medical trousers.",
      quote: "Pristine authority and comfort for daily clinical rounds.",
      specs: [
        "Fluid-Barrier Repellent Twill",
        "Chest Pen Slot & Utility Pockets"
      ],
      img: "/images/products/medical_doctor_full_coat_male.jpeg"
    },
    {
      title: "Specialist Nurse Lilac Tunic Set",
      role: "Nursing & Clinical Care",
      desc: "Pastel lilac tunic with crisp white contrast piping along the mandarin collar and cuffs, paired with ergonomic flex trousers.",
      quote: "Compassionate care with effortless 12-hour mobility.",
      specs: [
        "Antimicrobial Soft-Touch Weave",
        "Ergonomic Flex Trousers"
      ],
      img: "/images/products/medical_nurse_lavender_tunic.jpeg"
    },
    {
      title: "Royal Cobalt Contrast V-Neck Scrubs",
      role: "Emergency & Surgical Units",
      desc: "Lightweight 4-way stretch micro-fiber scrubs with white V-neck piping, deep hip pockets, and drawstring comfort trousers.",
      quote: "High-performance scrubs engineered for demanding shifts.",
      specs: [
        "4-Way Stretch Aerocool Fabric",
        "Antimicrobial Protection"
      ],
      img: "/images/products/medical_royal_blue_scrub_set.jpeg"
    },
    {
      title: "Women's Short-Sleeve Doctor Coat",
      role: "Outpatient & Resident Doctors",
      desc: "Tailored short-sleeve consultation coat with notched lapels and deep utility pockets for unrestricted patient examinations.",
      quote: "Dignified clinical presentation with examination ease.",
      specs: [
        "Unrestricted Short-Sleeve Cut",
        "Stain-Resistant White Trousers"
      ],
      img: "/images/products/medical_female_doctor_coat.jpeg"
    },
    {
      title: "Consultant Coat Over Navy Scrubs",
      role: "Department Chiefs & Surgeons",
      desc: "Structured mid-length white consultation coat layered over deep navy V-neck surgical scrubs for seamless OPD-to-OT transitions.",
      quote: "Executive clinical presence meeting procedural readiness.",
      specs: [
        "Dual-System Layered Set",
        "Autoclave & Industrial Colorfast"
      ],
      img: "/images/products/medical_physician_navy_scrubs.jpeg"
    }
  ];

  return (
    <main ref={containerRef} className="relative bg-[#F8FCFA] text-[#0F2F28] min-h-screen">
      <PageScribbles theme="healthcare" className="top-[100vh] inset-x-0 bottom-0 h-auto" />

      {/* 1. DYNAMIC PARALLAX HERO - Transparent Editorial Mix-Blend Look */}
      <section className="healthcare-hero relative h-screen w-full overflow-hidden flex items-center justify-center bg-fmrg-bg">

        {/* Floating Editorial Images */}
        <div className="absolute inset-0 w-full h-full pointer-events-none">
          <div className="parallax-img absolute top-[14%] left-[4%] md:left-[6%] w-44 md:w-72 aspect-[3/4] opacity-90 shadow-2xl rounded-t-[5rem] rounded-b-2xl border border-teal-900/10 overflow-hidden" data-speed="1.1">
            <img
              src="/images/products/medical_doctor_full_coat_male.jpeg"
              className="w-full h-full object-cover object-top"
              alt="Doctor Consultation Coat"
            />
          </div>
          <div className="parallax-img absolute top-[42%] right-[4%] md:right-[7%] w-52 md:w-84 aspect-[3/4] opacity-90 shadow-2xl rounded-t-[6rem] rounded-b-2xl border border-teal-900/10 overflow-hidden" data-speed="0.7">
            <img
              src="/images/products/medical_nurse_lavender_tunic.jpeg"
              className="w-full h-full object-cover object-top"
              alt="Nurse Tunic Set"
            />
          </div>
          <div className="parallax-img absolute top-[68%] left-[20%] md:left-[28%] w-56 md:w-96 aspect-[3/4] opacity-90 shadow-2xl rounded-t-[6rem] rounded-b-2xl border border-teal-900/10 overflow-hidden" data-speed="1.4">
            <img
              src="/images/products/medical_royal_blue_scrub_set.jpeg"
              className="w-full h-full object-cover object-top"
              alt="Royal Blue Scrubs"
            />
          </div>
        </div>

        {/* Massive Typography */}
        <div className="relative z-10 mix-blend-difference text-white text-center w-full px-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/40 mb-6">
            <span className="w-2 h-2 rounded-full bg-white animate-pulse"></span>
            <span className="text-xs uppercase tracking-[0.25em] text-white font-semibold font-mono">
              Clinical & Healthcare Atelier
            </span>
          </div>

          <h1 className="reveal-text font-fmrg-serif flex flex-col items-center justify-center">
            <span className="text-[14vw] md:text-[12vw] leading-[0.85] tracking-tighter uppercase block overflow-hidden">
              <SplitText text="HEALTHCARE" />
            </span>
            <span className="text-[4.5vw] md:text-[3.5vw] italic font-light block mt-4 tracking-wide overflow-hidden opacity-90 font-fmrg-serif">
              <SplitText text="woven to care." />
            </span>
          </h1>

          <p className="mt-8 max-w-xl mx-auto text-white/85 font-fmrg-sans text-sm md:text-base leading-relaxed">
            Antimicrobial protection, fluid-repellent comfort, and precision department color-coding crafted for doctors, surgeons, nurses, and hospital care teams.
          </p>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 text-white mix-blend-difference pointer-events-none">
          <span className="text-[10px] uppercase tracking-[0.25em] font-mono opacity-80">Scroll to Explore</span>
          <span className="w-px h-8 bg-white/60 animate-pulse"></span>
        </div>
      </section>

      {/* 2. Split-Screen Sticky Showcase (Luminous Clinical Environment) */}
      <section className="relative max-w-[100rem] mx-auto px-8 md:px-14 flex flex-col lg:flex-row pb-32 gap-12 lg:gap-24 pt-28">

        {/* Left Side: Sticky Image (Sculptural curved arch frame) */}
        <div className="w-full lg:w-1/2 relative hidden lg:block">
          <div className="lg:sticky lg:top-36 h-[65vh] lg:h-[78vh] w-full bg-white shadow-2xl rounded-t-[9rem] rounded-b-[2.5rem] border border-teal-200/70 overflow-hidden">
            {products.map((p, i) => (
              <div
                key={i}
                className={`product-image product-image-${i} absolute inset-0 w-full h-full opacity-0`}
              >
                <img
                  src={p.img}
                  alt={p.title}
                  className="w-full h-full object-cover object-top"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Right Side: Scrollable Text */}
        <div className="w-full lg:w-1/2 flex flex-col">
          {products.map((p, i) => (
            <div key={i} className={`text-section text-section-${i} lg:min-h-screen flex flex-col justify-center py-20 lg:py-0 border-b lg:border-none border-teal-100/60`}>

              {/* Mobile Image (Hidden on Desktop, curved arch frame) */}
              <div className="lg:hidden w-full aspect-[3/4] mb-8 bg-white shadow-xl overflow-hidden relative rounded-t-[6rem] rounded-b-3xl border border-teal-200/70">
                <img src={p.img} alt={p.title} className="w-full h-full object-cover object-top" />
              </div>

              {/* Role Badge */}
              <div className="flex items-center gap-3 mb-4">
                <span className="font-mono text-xs tracking-widest uppercase text-teal-800 font-bold px-3 py-1 rounded-full bg-teal-100/70 border border-teal-300/60">
                  Product #{i < 9 ? `0${i + 1}` : i + 1}
                </span>
                <span className="text-teal-400">•</span>
                <span className="text-xs uppercase tracking-wider text-teal-700 font-semibold font-mono">
                  {p.role}
                </span>
              </div>

              {/* Title */}
              <h2 className="product-title font-fmrg-serif text-3xl sm:text-4xl md:text-5xl mb-5 leading-tight text-teal-950">
                <SplitText text={p.title} />
              </h2>

              {/* Quote */}
              <div className="mb-6 pl-5 border-l-2 border-teal-600 bg-teal-50/70 py-3 pr-4 rounded-r-lg">
                <p className="font-fmrg-serif text-lg sm:text-2xl text-teal-900 italic leading-snug">
                  "{p.quote}"
                </p>
              </div>

              {/* Description */}
              <p className="font-fmrg-sans text-base sm:text-lg text-slate-700 leading-relaxed max-w-xl mb-6">
                {p.desc}
              </p>

              {/* Specifications Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-8 max-w-xl">
                {p.specs.map((spec, sIdx) => (
                  <div key={sIdx} className="flex items-center gap-2 text-xs font-medium text-teal-900 bg-teal-50/60 border border-teal-200/60 px-3 py-2 rounded-md">
                    <span className="w-1.5 h-1.5 rounded-full bg-teal-600 shrink-0"></span>
                    <span>{spec}</span>
                  </div>
                ))}
              </div>

              {/* Direct Procurement Link */}
              <div className="flex items-center gap-4">
                <Link
                  href="/contact"
                  className="px-6 py-2.5 rounded-full bg-teal-700 hover:bg-teal-600 text-white font-fmrg-sans text-xs uppercase tracking-wider font-semibold transition-all shadow-md inline-flex items-center gap-2"
                >
                  <span>Request Hospital Samples</span>
                  <span>→</span>
                </Link>
              </div>

            </div>
          ))}

          {/* Footer Contact Callout (Luminous Modern Surgical Teal) */}
          <div className="mt-20 p-10 md:p-14 rounded-2xl bg-gradient-to-r from-[#0F766E] to-[#0D9488] text-white flex flex-col md:flex-row items-center justify-between gap-8 shadow-2xl border border-teal-400/30">
            <div>
              <span className="text-xs uppercase tracking-[0.2em] text-teal-100 font-semibold block mb-2 font-mono">
                Institutional Healthcare Procurement
              </span>
              <h3 className="font-fmrg-serif text-3xl md:text-4xl text-white">
                Equip Your Healthcare Network with 5th Avenue.
              </h3>
              <p className="text-teal-50/90 mt-2 max-w-xl text-sm leading-relaxed">
                Hospital crest embroidery, department color-coding, and antimicrobial fluid-resistant bulk sizing across all clinical roles.
              </p>
            </div>
            <Link
              href="/contact"
              className="px-8 py-4 bg-white hover:bg-teal-50 text-teal-900 rounded-full font-fmrg-sans text-xs uppercase tracking-widest font-bold transition-all shrink-0 shadow-xl"
            >
              Request Hospital Catalog →
            </Link>
          </div>

        </div>

      </section>

    </main>
  );
}
