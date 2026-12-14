"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SplitText from "@/components/SplitText";
import Link from "next/link";
import PageScribbles from "@/components/PageScribbles";

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    // 1. Initial Hero Split Text Reveal
    gsap.to(".about-reveal .split-char", {
      y: "0%",
      opacity: 1,
      duration: 1.1,
      stagger: 0.03,
      ease: "power4.out",
      delay: 0.1
    });

    // 2. Hero Lead Paragraphs & Video Card Fade-up
    gsap.fromTo(".hero-fade",
      { y: 35, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, stagger: 0.15, ease: "power3.out", delay: 0.3 }
    );

    // 3. Division Cards Reveal
    gsap.fromTo(".division-card",
      { y: 50, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.9,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".divisions-section",
          start: "top 80%",
        }
      }
    );

    // 4. Process Steps Stagger Reveal
    gsap.fromTo(".process-step",
      { y: 40, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.12,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".process-section",
          start: "top 75%",
        }
      }
    );

    // 5. Dark Legacy Section Reveal
    gsap.fromTo(".legacy-image",
      { scale: 0.95, opacity: 0 },
      {
        scale: 1,
        opacity: 1,
        duration: 1.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".legacy-section",
          start: "top 75%",
        }
      }
    );

    gsap.fromTo(".legacy-text",
      { y: 35, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.12,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".legacy-section",
          start: "top 75%",
        }
      }
    );

    // 6. Quote Section Reveal
    gsap.fromTo(".quote-reveal",
      { y: 30, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".quote-section",
          start: "top 80%",
        }
      }
    );
  }, { scope: containerRef });

  return (
    <main ref={containerRef} className="relative bg-[var(--color-fmrg-bg)] text-[var(--color-fmrg-text)] overflow-hidden">
      <PageScribbles theme="about" />
      
      {/* ─────────────────────────────────────────────────────────────
          1. EDITORIAL HERO SECTION
          Plenty of top clearance so it never collides with fixed 5.A header
      ───────────────────────────────────────────────────────────────── */}
      <section className="relative pt-40 sm:pt-48 md:pt-56 pb-20 md:pb-28 px-8 md:px-12 max-w-7xl mx-auto">
        
        {/* Eyebrow Label */}
        <div className="flex items-center gap-3 mb-8">
          <span className="w-2 h-2 rounded-full bg-[var(--color-fmrg-accent)] animate-pulse"></span>
          <span className="fmrg-nav-link text-gray-500 font-semibold tracking-[0.25em] text-xs">
            WHO WE ARE • EST. 2010 • COIMBATORE, INDIA
          </span>
        </div>

        {/* Massive Serif Headline */}
        <h1 className="about-reveal font-fmrg-serif text-5xl sm:text-6xl md:text-8xl lg:text-[7.5rem] leading-[0.92] tracking-tight mb-14 max-w-5xl">
          <SplitText text="Discipline." className="block text-[#0F172A]" />
          <SplitText text="Woven in." className="block text-[var(--color-fmrg-accent)]" />
        </h1>

        {/* Asymmetric Hero Narrative & Ambient Video Window */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Mission & Highlights (7 cols) */}
          <div className="lg:col-span-7 flex flex-col gap-8">
            <p className="hero-fade font-fmrg-sans text-2xl sm:text-3xl leading-snug text-gray-900 font-normal">
              5th Avenue started with an unyielding mandate: to elevate institutional apparel from an afterthought into a badge of pride, dignity, and performance.
            </p>
            
            <p className="hero-fade font-fmrg-sans text-base sm:text-lg text-gray-600 leading-relaxed max-w-2xl">
              We are not small bespoke tailors; we are an advanced industrial manufacturing ecosystem capable of outfitting entire school boards, tertiary hospital networks, and corporate enterprise forces without sacrificing an inch of tailoring precision or individual comfort.
            </p>

            {/* Quality Badges */}
            <div className="hero-fade grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-gray-200">
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80">
                <span className="text-[10px] uppercase font-mono tracking-widest text-[var(--color-fmrg-accent)] block mb-1">Textile Standard</span>
                <p className="font-fmrg-serif text-base font-semibold text-gray-900">Mill-Direct Weaves</p>
                <p className="text-xs text-gray-500 mt-1">High-denier combed cottons & poly-viscose.</p>
              </div>

              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80">
                <span className="text-[10px] uppercase font-mono tracking-widest text-[var(--color-fmrg-accent)] block mb-1">Color Fidelity</span>
                <p className="font-fmrg-serif text-base font-semibold text-gray-900">Exact Pantone Match</p>
                <p className="text-xs text-gray-500 mt-1">Laboratory verified dye lots across years.</p>
              </div>

              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80">
                <span className="text-[10px] uppercase font-mono tracking-widest text-[var(--color-fmrg-accent)] block mb-1">Turnaround</span>
                <p className="font-fmrg-serif text-base font-semibold text-gray-900">Zero-Delay Logistics</p>
                <p className="text-xs text-gray-500 mt-1">Individually sorted & labeled delivery.</p>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="hero-fade flex flex-wrap gap-4 pt-2">
              <Link
                href="/contact"
                className="px-8 py-4 rounded-full bg-[#0F172A] text-white hover:bg-[var(--color-fmrg-accent)] text-xs uppercase tracking-widest font-semibold transition-all duration-300 shadow-md hover:shadow-xl"
              >
                Inquire For Your Organization
              </Link>
              <a
                href="#divisions"
                className="px-8 py-4 rounded-full border border-gray-300 hover:border-gray-900 text-gray-800 text-xs uppercase tracking-widest font-semibold transition-all duration-300"
              >
                Explore Divisions ↓
              </a>
            </div>
          </div>

          {/* Right Column: Moving Video Atelier Window (5 cols) */}
          <div className="lg:col-span-5 hero-fade">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-gray-300/80 bg-black group aspect-[4/5] max-h-[550px] w-full">
              <video
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-full object-cover opacity-85 transition-transform duration-700 ease-out group-hover:scale-105"
              >
                <source src="/hero-video.mp4" type="video/mp4" />
              </video>

              {/* Ambient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none"></div>

              {/* Floating Caption Badge */}
              <div className="absolute top-5 left-5 z-10">
                <span className="px-3 py-1 rounded-full text-[10px] tracking-wider uppercase font-semibold text-white bg-black/60 backdrop-blur-md border border-white/20">
                  Live Atelier Feed
                </span>
              </div>

              <div className="absolute bottom-6 left-6 right-6 z-10 text-white">
                <p className="font-fmrg-serif text-xl sm:text-2xl mb-1 text-white">Precision Craft in Motion</p>
                <p className="text-xs text-gray-300 leading-relaxed">
                  Automated computer cutting paired with artisanal hand-finishing in our Coimbatore plant.
                </p>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          2. THE THREE UNIFORM DIVISIONS (Interactive Visual Grid)
      ───────────────────────────────────────────────────────────────── */}
      <section id="divisions" className="divisions-section py-24 md:py-32 px-8 md:px-12 bg-slate-50/70 border-t border-slate-200">
        <div className="max-w-7xl mx-auto">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
            <div>
              <span className="fmrg-nav-link text-[var(--color-fmrg-accent)] block mb-3 font-semibold tracking-widest text-xs">
                OUR THREE CORE CAPABILITIES
              </span>
              <h2 className="font-fmrg-serif text-4xl sm:text-5xl md:text-6xl text-gray-900 tracking-tight">
                Specialized by Sector.
              </h2>
            </div>
            <p className="font-fmrg-sans text-gray-600 max-w-md text-sm md:text-base leading-relaxed">
              Every vertical demands unique physical properties: playground resilience, surgical sanitation, or executive drape.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* Division 1: School */}
            <div className="division-card rounded-2xl overflow-hidden bg-white border border-gray-200/90 shadow-sm hover:shadow-xl transition-all duration-500 flex flex-col group">
              <div className="h-64 sm:h-72 w-full overflow-hidden relative bg-slate-100">
                <img
                  src="/images/products/sports_house_quad_chevron.jpeg"
                  alt="5th Avenue School Uniforms"
                  className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <span className="absolute top-4 left-4 px-3 py-1 rounded-full text-[10px] uppercase font-semibold tracking-wider bg-blue-900 text-white">
                  Collegiate & School
                </span>
              </div>
              <div className="p-8 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-fmrg-serif text-2xl text-gray-900 mb-3 group-hover:text-blue-900 transition-colors">
                    School & Sports Systems
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed mb-6">
                    Wrinkle-resistant box-pleated skirts, structured cotton pinafores, and dry-fit sublimated sports house jerseys engineered for durability through hundreds of wash cycles.
                  </p>
                </div>
                <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
                  <span className="text-xs font-mono text-gray-400">Kindergarten to Grade 12</span>
                  <Link href="/school-uniforms" className="text-xs font-bold uppercase tracking-wider text-blue-900 group-hover:underline">
                    View Catalog →
                  </Link>
                </div>
              </div>
            </div>

            {/* Division 2: Healthcare */}
            <div className="division-card rounded-2xl overflow-hidden bg-white border border-gray-200/90 shadow-sm hover:shadow-xl transition-all duration-500 flex flex-col group">
              <div className="h-64 sm:h-72 w-full overflow-hidden relative bg-slate-100">
                <img
                  src="/images/products/medical_royal_blue_scrub_set.jpeg"
                  alt="5th Avenue Healthcare Scrubs and Medical Apparel"
                  className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <span className="absolute top-4 left-4 px-3 py-1 rounded-full text-[10px] uppercase font-semibold tracking-wider bg-teal-800 text-white">
                  Healthcare & Clinical
                </span>
              </div>
              <div className="p-8 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-fmrg-serif text-2xl text-gray-900 mb-3 group-hover:text-teal-800 transition-colors">
                    Medical & Clinical Wear
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed mb-6">
                    Anti-microbial, bleach-safe scrubs, consultant physician lab coats, and flexible nurse tunics engineered with breathable 4-way stretch for grueling 14-hour duty rotations.
                  </p>
                </div>
                <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
                  <span className="text-xs font-mono text-gray-400">Hospitals & Clinics</span>
                  <Link href="/healthcare-uniforms" className="text-xs font-bold uppercase tracking-wider text-teal-800 group-hover:underline">
                    View Catalog →
                  </Link>
                </div>
              </div>
            </div>

            {/* Division 3: Corporate */}
            <div className="division-card rounded-2xl overflow-hidden bg-white border border-gray-200/90 shadow-sm hover:shadow-xl transition-all duration-500 flex flex-col group">
              <div className="h-64 sm:h-72 w-full overflow-hidden relative bg-slate-100">
                <img
                  src="/images/products/corporate_polo_tees_1789840388961.webp"
                  alt="5th Avenue Corporate Formal and Polo Apparel"
                  className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <span className="absolute top-4 left-4 px-3 py-1 rounded-full text-[10px] uppercase font-semibold tracking-wider bg-slate-900 text-white">
                  Corporate & Industrial
                </span>
              </div>
              <div className="p-8 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-fmrg-serif text-2xl text-gray-900 mb-3 group-hover:text-slate-900 transition-colors">
                    Work Wear & Corporate
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed mb-6">
                    Tailored slim-fit formal trousers, premium combed mercerized pique polos, and corporate blazers that present an undeniable aura of professionalism for frontline and executive staff.
                  </p>
                </div>
                <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
                  <span className="text-xs font-mono text-gray-400">Enterprises & Frontline</span>
                  <Link href="/work-wear" className="text-xs font-bold uppercase tracking-wider text-slate-900 group-hover:underline">
                    View Catalog →
                  </Link>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          3. CRAFTSMANSHIP TIMELINE / 4-STAGE PRECISION PROCESS
      ───────────────────────────────────────────────────────────────── */}
      <section className="process-section py-28 md:py-36 px-8 md:px-12 max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="fmrg-nav-link text-[var(--color-fmrg-accent)] block mb-3 font-semibold tracking-widest text-xs">
            THE 5TH AVENUE PROTOCOL
          </span>
          <h2 className="font-fmrg-serif text-4xl sm:text-5xl md:text-6xl text-gray-900 tracking-tight mb-6">
            The Anatomy of Precision.
          </h2>
          <p className="font-fmrg-sans text-gray-600 text-base md:text-lg leading-relaxed">
            From initial fiber selection to classroom and ward distribution, every batch passes through a rigorous four-stage quality gate.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          
          <div className="process-step p-8 rounded-2xl bg-white border border-gray-200/80 shadow-sm relative group hover:border-[var(--color-fmrg-accent)] transition-all duration-300">
            <span className="font-fmrg-serif text-4xl text-[var(--color-fmrg-accent)] block mb-6">01</span>
            <h4 className="font-fmrg-serif text-xl text-gray-900 mb-3">Colorimetric Mapping</h4>
            <p className="text-gray-600 text-sm leading-relaxed">
              We spectrophotometrically map your official institutional shades. We test dye fastness against perspiration, sunlight, and clinical detergent.
            </p>
          </div>

          <div className="process-step p-8 rounded-2xl bg-white border border-gray-200/80 shadow-sm relative group hover:border-[var(--color-fmrg-accent)] transition-all duration-300">
            <span className="font-fmrg-serif text-4xl text-[var(--color-fmrg-accent)] block mb-6">02</span>
            <h4 className="font-fmrg-serif text-xl text-gray-900 mb-3">Ergonomic Drafting</h4>
            <p className="text-gray-600 text-sm leading-relaxed">
              Patterns designed around real physical motion. Gusseted shoulder seams for nurses, stretch panels for pupils, and contoured waistbands for office wear.
            </p>
          </div>

          <div className="process-step p-8 rounded-2xl bg-white border border-gray-200/80 shadow-sm relative group hover:border-[var(--color-fmrg-accent)] transition-all duration-300">
            <span className="font-fmrg-serif text-4xl text-[var(--color-fmrg-accent)] block mb-6">03</span>
            <h4 className="font-fmrg-serif text-xl text-gray-900 mb-3">Automated Production</h4>
            <p className="text-gray-600 text-sm leading-relaxed">
              Computer-controlled multi-ply fabric cutters guarantee millimeter repeatability. Japanese Tajima heads render your crest in razor-sharp micro embroidery.
            </p>
          </div>

          <div className="process-step p-8 rounded-2xl bg-white border border-gray-200/80 shadow-sm relative group hover:border-[var(--color-fmrg-accent)] transition-all duration-300">
            <span className="font-fmrg-serif text-4xl text-[var(--color-fmrg-accent)] block mb-6">04</span>
            <h4 className="font-fmrg-serif text-xl text-gray-900 mb-3">Numbered Dispatch</h4>
            <p className="text-gray-600 text-sm leading-relaxed">
              No sorting chaos. Every shipment arrives individually sorted, student-named or department-bagged, with complete size tags and zero defect assurance.
            </p>
          </div>

        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          4. "OUR LEGACY" - GRAND DARK ATELIER SHOWCASE
      ───────────────────────────────────────────────────────────────── */}
      <section className="legacy-section relative min-h-screen py-24 md:py-36 px-8 md:px-12 bg-[#0B0F17] text-white flex items-center justify-center overflow-hidden">
        
        {/* Subtle Ambient Background Light */}
        <div className="absolute top-1/4 -left-32 w-96 h-96 rounded-full bg-blue-900/20 blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-1/4 -right-32 w-96 h-96 rounded-full bg-amber-500/10 blur-3xl pointer-events-none"></div>

        <div className="max-w-[100rem] w-full grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center relative z-10">
          
          {/* Atelier & Craft Media */}
          <div className="legacy-image w-full h-[45vh] md:h-[60vh] min-h-[320px] rounded-2xl overflow-hidden bg-black/60 border border-gray-800 shadow-2xl relative group">
            <img 
              src="/images/media_1789212503069.webp" 
              alt="5th Avenue Precision Tailoring & Manufacturing Facility" 
              className="w-full h-full object-cover opacity-75 transition-transform duration-700 ease-out group-hover:scale-105" 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent pointer-events-none"></div>
            
            <div className="absolute top-6 left-6 z-10">
              <span className="px-3 py-1 rounded-full text-[10px] tracking-wider uppercase font-semibold text-amber-300 bg-black/70 backdrop-blur-md border border-amber-400/30">
                Coimbatore Manufacturing Facility
              </span>
            </div>

            <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between text-xs tracking-widest uppercase text-gray-400">
              <span className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-fmrg-highlight)]"></span>
                Industrial Grade Quality
              </span>
              <span>5th Avenue Atelier</span>
            </div>
          </div>

          {/* Legacy & Metric Storytelling */}
          <div className="flex flex-col gap-10">
            <div>
              <span className="legacy-text fmrg-nav-link text-[var(--color-fmrg-highlight)] block mb-3 font-semibold tracking-widest text-xs">
                HERITAGE & CAPABILITY
              </span>
              <h2 className="legacy-text font-fmrg-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl mb-6 leading-tight">
                Our Legacy.
              </h2>
              <p className="legacy-text font-fmrg-sans text-lg md:text-xl text-gray-300 max-w-xl leading-relaxed">
                Decades of precise craftsmanship. We map your brand colors exactly. We source fabrics that breathe in the summer, insulate in the winter, and maintain their crisp silhouette season after season.
              </p>
            </div>

            {/* 4 Quantitative Key Metrics */}
            <div className="legacy-text border-t border-gray-800 pt-8 grid grid-cols-2 gap-8">
              <div>
                <span className="font-fmrg-serif text-4xl md:text-5xl text-[var(--color-fmrg-highlight)] block mb-1">500k+</span>
                <span className="fmrg-nav-link text-gray-400 text-xs">Uniforms Delivered</span>
              </div>
              <div>
                <span className="font-fmrg-serif text-4xl md:text-5xl text-[var(--color-fmrg-highlight)] block mb-1">100%</span>
                <span className="fmrg-nav-link text-gray-400 text-xs">Custom Fit & Color Match</span>
              </div>
              <div>
                <span className="font-fmrg-serif text-4xl md:text-5xl text-[var(--color-fmrg-highlight)] block mb-1">150+</span>
                <span className="fmrg-nav-link text-gray-400 text-xs">Institutional Partners</span>
              </div>
              <div>
                <span className="font-fmrg-serif text-4xl md:text-5xl text-[var(--color-fmrg-highlight)] block mb-1">14 Days</span>
                <span className="fmrg-nav-link text-gray-400 text-xs">Batch Turnaround Speed</span>
              </div>
            </div>

            {/* Direct CTA Buttons */}
            <div className="legacy-text pt-2 flex flex-wrap gap-4 items-center">
              <Link 
                href="/contact" 
                className="px-8 py-4 rounded-full bg-[var(--color-fmrg-accent)] hover:bg-[var(--color-fmrg-highlight)] text-white text-xs uppercase tracking-widest font-semibold transition-all shadow-lg hover:shadow-amber-500/20"
              >
                Inquire For Your Team
              </Link>
              <Link 
                href="/work-wear" 
                className="px-8 py-4 rounded-full border border-white/20 hover:border-white/50 text-white/90 hover:text-white text-xs uppercase tracking-widest transition-all"
              >
                Explore Work Wear →
              </Link>
            </div>
          </div>

        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          5. THE INSTITUTIONAL CREED / BRAND PHILOSOPHY BANNER
      ───────────────────────────────────────────────────────────────── */}
      <section className="quote-section py-28 md:py-36 px-8 md:px-12 bg-white text-center">
        <div className="max-w-4xl mx-auto quote-reveal">
          <span className="font-fmrg-serif text-6xl md:text-8xl text-[var(--color-fmrg-accent)] opacity-40 leading-none block select-none">
            &ldquo;
          </span>
          <blockquote className="font-fmrg-serif text-2xl sm:text-3xl md:text-4xl text-gray-900 leading-snug -mt-6 mb-8 italic font-normal">
            A uniform is not merely what a student, nurse, or professional wears. It is the tangible daily embodiment of shared discipline, belonging, and institutional pride.
          </blockquote>
          <p className="fmrg-nav-link text-xs uppercase tracking-[0.25em] text-gray-400 font-semibold">
            5TH AVENUE ATELIER PHILOSOPHY • COIMBATORE
          </p>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          6. INSTITUTIONAL CONSULTATION BANNER
      ───────────────────────────────────────────────────────────────── */}
      <section className="py-20 md:py-24 px-8 md:px-12 bg-slate-900 text-white border-t border-slate-800">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <span className="text-[var(--color-fmrg-highlight)] text-xs uppercase font-mono tracking-widest block mb-2">
              Ready to Upgrade Your Uniform Standard?
            </span>
            <h3 className="font-fmrg-serif text-3xl sm:text-4xl md:text-5xl text-white">
              Request Fabric Samples & Consultation
            </h3>
            <p className="text-gray-400 text-sm sm:text-base mt-2 max-w-xl">
              We send physical swatch cards, digital mockups with your branding, and custom pricing within 24 hours.
            </p>
          </div>
          
          <div className="flex flex-wrap gap-4 shrink-0">
            <Link
              href="/contact"
              className="px-8 py-4 rounded-full bg-[var(--color-fmrg-highlight)] hover:bg-amber-400 text-[#0F172A] font-bold text-xs uppercase tracking-widest transition-all shadow-lg"
            >
              Get Free Consultation
            </Link>
            <a
              href="tel:+919790003637"
              className="px-8 py-4 rounded-full border border-white/20 hover:border-white/50 text-white text-xs uppercase tracking-widest transition-all flex items-center gap-2"
            >
              <span>+91 97900 03637</span>
            </a>
          </div>
        </div>
      </section>

    </main>
  );
}
