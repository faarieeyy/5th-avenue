"use client";

import { useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SplitText from "@/components/SplitText";
import Link from "next/link";
import PageScribbles from "@/components/PageScribbles";
import { useLenis } from "@studio-freight/react-lenis";

gsap.registerPlugin(ScrollTrigger);

export default function WorkWear() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeGalleryTab, setActiveGalleryTab] = useState<string>("all");
  const [selectedImageModal, setSelectedImageModal] = useState<{
    id: number;
    title: string;
    categoryName: string;
    role: string;
    img: string;
    desc: string;
    specs: string[];
  } | null>(null);
  const lenis = useLenis();

  useGSAP(() => {
    // 1. Hero text animation
    gsap.fromTo(".reveal-text .split-char", 
      { y: 100, opacity: 0 },
      { y: 0, opacity: 1, duration: 1.5, stagger: 0.04, ease: "power4.out", delay: 0.2 }
    );

    // 2. Hero Parallax Scrub
    const heroTl = gsap.timeline({
      scrollTrigger: {
        trigger: ".workwear-hero",
        start: "top top",
        end: "+=120%",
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

    // 3. Gallery cards stagger reveal
    gsap.fromTo(".gallery-item",
      { y: 40, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.06,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".workwear-gallery-section",
          start: "top 80%",
        }
      }
    );

    // 4. Detailed Product Sections reveal
    const sections = gsap.utils.toArray(".product-section");
    sections.forEach((section: any) => {
      const titleChars = section.querySelectorAll(".product-title .split-char");
      const textElements = section.querySelectorAll(".product-reveal");
      const image = section.querySelector(".product-image");
      
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top 75%",
          toggleActions: "play none none reverse",
        }
      });
      
      if (titleChars.length) {
        tl.to(titleChars, { y: "0%", opacity: 1, duration: 0.8, stagger: 0.015, ease: "power4.out" }, 0);
      }
      
      if (textElements.length) {
        tl.fromTo(textElements, 
          { y: 30, opacity: 0 }, 
          { y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: "power3.out" }, 
          0.2
        );
      }

      if (image) {
        tl.fromTo(image,
          { clipPath: "polygon(0 0, 100% 0, 100% 0, 0 0)", scale: 1.08 },
          { clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)", scale: 1, duration: 1.2, ease: "power3.inOut" },
          0
        );
      }
    });
  }, { scope: containerRef });

  // 10 Authentic Photoshoot Images from public/images/work
  const galleryItems = [
    {
      id: 1,
      title: "Sky-Blue Striped Corporate Formal Shirts",
      category: "formals",
      categoryName: "Corporate Formals",
      role: "Corporate Banking & Client Advisory Teams",
      img: "/images/work/work_01.jpeg",
      desc: "Coordinated sky-blue pinstripe button-down shirts in men's full-sleeve and women's 3/4-sleeve cuts, paired with tailored navy formal trousers and pencil skirts.",
      specs: ["Yarn-Dyed Cotton Rich Pinstripe", "Men's Full & Women's 3/4 Sleeve", "Navy Trousers & Pencil Skirt"]
    },
    {
      id: 2,
      title: "Classic White Pinstripe Formal Shirts",
      category: "formals",
      categoryName: "Corporate Formals",
      role: "Corporate Finance & Enterprise Accounts",
      img: "/images/work/work_02.jpeg",
      desc: "Crisp white-ground pinstripe dress shirts paired with a solid black tie for men and tailored jet-black flat-front formal trousers for men and women.",
      specs: ["Crisp White Pinstripe Weave", "Wrinkle-Resistant Finish", "Tailored Black Formal Trousers"]
    },
    {
      id: 3,
      title: "Slate Grey Micro-Check & Stripe Office Shirts",
      category: "casuals",
      categoryName: "Corporate Officewear",
      role: "Operations, Strategy & Project Teams",
      img: "/images/work/work_03.jpeg",
      desc: "Breathable slate-grey micro-check and fine-stripe long-sleeve office shirts paired with charcoal trousers for collaborative corporate workplaces.",
      specs: ["Breathable Cotton-Poly Blend", "Micro-Check & Fine-Stripe Options", "Charcoal Formal Trousers"]
    },
    {
      id: 4,
      title: "High-Visibility Orange & Navy Safety Workwear",
      category: "operations",
      categoryName: "Industrial & Safety",
      role: "Site Engineers, Logistics & Plant Supervisors",
      img: "/images/work/work_04.jpeg",
      desc: "Two-tone high-visibility orange and navy button-up work shirts with 360° silver reflective tape, dual flap chest pockets, and matching navy cargo trousers with leg reflective bands.",
      specs: ["360° High-Vis Reflective Tape", "Two-Tone Orange & Navy Twill", "Reflective Cargo Work Trousers"]
    },
    {
      id: 5,
      title: "Navy Utility Work Shirt & Trousers (Built For Work)",
      category: "operations",
      categoryName: "Industrial & Safety",
      role: "Construction, Engineering & Field Supervisors",
      img: "/images/work/work_05.jpeg",
      desc: "Durable navy short-sleeve utility work shirt featuring a classic collar, dual button-flap chest pockets, reinforced stitching, and comfort-fit navy work trousers.",
      specs: ["Classic Collar & Dual Flap Pockets", "Heavy-Duty Reinforced Stitching", "Comfort-Fit Navy Work Trousers"]
    },
    {
      id: 6,
      title: "Black 4-Button Hospitality Waistcoat Ensemble",
      category: "hospitality",
      categoryName: "Hospitality & Frontline",
      role: "Luxury Hotel Concierge & Reception Ambassador",
      img: "/images/work/work_06.jpeg",
      desc: "Tailored black four-button waistcoat layered over a crisp white spread-collar dress shirt and matching slim-fit black formal trousers for five-star lobbies and front desks.",
      specs: ["Tailored 4-Button Waistcoat", "Crisp White Spread-Collar Shirt", "Slim-Fit Black Formal Trousers"]
    },
    {
      id: 7,
      title: "Royal Blue Security Uniform with Epaulettes",
      category: "operations",
      categoryName: "Security & Protocol",
      role: "Corporate Security & Access Control Officer",
      img: "/images/work/work_07.jpeg",
      desc: "Official royal blue full-sleeve security uniform shirt featuring classic collar, two button-flap chest pockets, striped shoulder epaulettes with braided lanyard cord, button cuffs, and black formal trousers.",
      specs: ["Shoulder Epaulettes & Braided Cord", "Dual Button-Flap Chest Pockets", "Full Sleeve with Button Cuffs"]
    },
    {
      id: 8,
      title: "Checkered Housekeeping Tunic & Trouser Set",
      category: "hospitality",
      categoryName: "Housekeeping & Facility",
      role: "Hospitality & Healthcare Housekeeping Staff",
      img: "/images/work/work_08.jpeg",
      desc: "Multi-tone checkered short-sleeve housekeeping shirts and tunics with contrast dark-green or navy notched collars, sleeve cuffs, and pocket trim, paired with matching solid trousers.",
      specs: ["Contrast Notched Collar & Trim", "Multiple Checkered Fabric Swatches", "Matching Dark Green & Navy Trousers"]
    },
    {
      id: 9,
      title: "Striped Kurti & Solid Navy Housekeeping Set",
      category: "hospitality",
      categoryName: "Housekeeping & Facility",
      role: "Facility Care & Institutional Housekeeping",
      img: "/images/work/work_09.jpeg",
      desc: "Yellow-and-navy striped 3/4-sleeve housekeeping kurti with contrast navy hem and neckline placket paired with navy trousers, alongside a solid navy short-sleeve utility shirt and trouser set.",
      specs: ["3/4-Sleeve Striped Kurti Option", "Solid Navy Short-Sleeve Set", "Available in 4 Stripe Colorways"]
    },
    {
      id: 10,
      title: "Navy Executive Hospitality & Corporate Suite",
      category: "formals",
      categoryName: "Corporate Formals",
      role: "Executive Leadership & VIP Front-of-House Team",
      img: "/images/work/work_10.jpeg",
      desc: "Coordinated four-piece navy and cornflower-blue corporate collection featuring a tailored 4-button waistcoat, mandarin-notch tunic, structured single-breasted women's blazer, and men's two-button executive suit.",
      specs: ["Coordinated 4-Style Team Suite", "Navy Blazers, Waistcoat & Tunic", "Cornflower-Blue Dress Shirts"]
    }
  ];

  const filteredGallery = activeGalleryTab === "all"
    ? galleryItems
    : galleryItems.filter(item => item.category === activeGalleryTab);

  // Detailed Product Spotlights
  const products = [
    { 
      title: "Sky-Blue Striped Corporate Formal Shirts", 
      role: "Corporate Banking & Advisory Teams",
      headline: "Crisp yarn-dyed pinstripe tailoring for unified office presentation.",
      desc: "Coordinated sky-blue pinstripe shirts in men's full-sleeve and women's 3/4-sleeve cuts, paired with tailored navy trousers and pencil skirts.",
      quote: "Sharp pinstripe coordination engineered for cohesive corporate teams.",
      specs: [
        "Yarn-Dyed Cotton-Rich Pinstripe",
        "Tailored Navy Trousers & Pencil Skirt"
      ],
      img: "/images/work/work_01.jpeg" 
    },
    { 
      title: "Black 4-Button Hospitality Waistcoat", 
      role: "Hotel Concierge & Reception",
      headline: "Refined front-of-house tailoring crafted for five-star hospitality.",
      desc: "Tailored black four-button waistcoat layered over a crisp white spread-collar shirt and matching slim-fit black formal trousers.",
      quote: "A timeless visual first impression for front-desk ambassadors.",
      specs: [
        "Tailored 4-Button Black Waistcoat",
        "Stain-Release & Crease-Resistant"
      ],
      img: "/images/work/work_06.jpeg" 
    },
    { 
      title: "High-Vis Orange & Navy Safety Workwear", 
      role: "Site Engineers & Logistics",
      headline: "360-degree visibility and rugged utility for active industrial sites.",
      desc: "Two-tone orange and navy button-up work shirts with wide silver reflective strips, paired with reflective navy cargo trousers.",
      quote: "High-visibility compliance without sacrificing all-day comfort.",
      specs: [
        "360° Silver Reflective Safety Tape",
        "Reflective Navy Cargo Trousers"
      ],
      img: "/images/work/work_04.jpeg" 
    },
    { 
      title: "Royal Blue Security Uniform", 
      role: "Corporate Security & Protocol",
      headline: "Commanding security uniform built with classic functional detailing.",
      desc: "Official royal blue full-sleeve security shirt with dual button-flap pockets, striped shoulder epaulettes, braided cord, and black formal trousers.",
      quote: "Authoritative presence and all-shift comfort for security personnel.",
      specs: [
        "Shoulder Epaulettes & Braided Cord",
        "Dual Button-Flap Chest Pockets"
      ],
      img: "/images/work/work_07.jpeg" 
    },
    { 
      title: "Checkered & Striped Housekeeping Sets", 
      role: "Hospitality & Facility Care",
      headline: "Practical, color-coded housekeeping sets with contrast trim.",
      desc: "Checkered shirts and tunics with contrast notched collars alongside striped 3/4-sleeve kurtis and solid navy utility sets.",
      quote: "Clean, approachable, and durable uniforms for every facility team.",
      specs: [
        "Contrast Notched Collars & Trim",
        "Wash-Durable Cotton-Poly Blend"
      ],
      img: "/images/work/work_08.jpeg" 
    },
    { 
      title: "Navy Executive & Corporate Team Suite", 
      role: "Leadership & Front-of-House",
      headline: "Four coordinated navy silhouettes for unified enterprise teams.",
      desc: "Coordinated navy suiting, women's blazer, 4-button waistcoat, and mandarin tunic layered over cornflower-blue shirts.",
      quote: "One unified navy palette tailored across every corporate role.",
      specs: [
        "Suit, Blazer, Waistcoat & Tunic",
        "Wrinkle-Resistant Navy Poly-Viscose"
      ],
      img: "/images/work/work_10.jpeg" 
    }
  ];

  return (
    <main ref={containerRef} className="bg-[#F8FAFC] text-[#0F172A] relative min-h-screen">
      <PageScribbles theme="workwear" className="top-[100vh] inset-x-0 bottom-0 h-auto" />
      
      {/* ─────────────────────────────────────────────────────────────
          1. DYNAMIC PARALLAX HERO - Transparent Editorial Mix-Blend Look
      ───────────────────────────────────────────────────────────────── */}
      <section className="workwear-hero relative h-screen w-full overflow-hidden flex items-center justify-center bg-fmrg-bg">
        
        {/* Floating Parallax Editorial Images (Sharp architectural cutter frames) */}
        <div className="absolute inset-0 w-full h-full pointer-events-none">
          <div className="parallax-img absolute top-[14%] left-[2%] md:left-[5%] w-44 md:w-72 aspect-[3/4] opacity-90 shadow-2xl rounded-none [clip-path:polygon(0_0,calc(100%-24px)_0,100%_24px,100%_100%,24px_100%,0_calc(100%-24px))] overflow-hidden" data-speed="1.2">
            <img 
              src="/images/work/work_01.jpeg" 
              className="w-full h-full object-cover object-top contrast-[1.04]" 
              alt="Sky-Blue Striped Corporate Formal Shirts"
            />
          </div>
          <div className="parallax-img absolute top-[40%] right-[2%] md:right-[5%] w-52 md:w-88 aspect-[3/4] opacity-90 shadow-2xl rounded-none [clip-path:polygon(0_0,calc(100%-24px)_0,100%_24px,100%_100%,24px_100%,0_calc(100%-24px))] overflow-hidden" data-speed="0.8">
            <img 
              src="/images/work/work_06.jpeg" 
              className="w-full h-full object-cover object-top contrast-[1.04]" 
              alt="Black 4-Button Hospitality Waistcoat Ensemble"
            />
          </div>
          <div className="parallax-img absolute top-[70%] left-[15%] md:left-[25%] w-56 md:w-96 aspect-[3/4] opacity-90 shadow-2xl rounded-none [clip-path:polygon(0_0,calc(100%-24px)_0,100%_24px,100%_100%,24px_100%,0_calc(100%-24px))] overflow-hidden" data-speed="1.5">
            <img 
              src="/images/work/work_10.jpeg" 
              className="w-full h-full object-cover object-top contrast-[1.04]" 
              alt="Navy Executive Hospitality & Corporate Suite"
            />
          </div>
        </div>

        {/* Hero Headline */}
        <div className="relative w-full px-4 text-center">
          <div className="relative z-10 mix-blend-difference text-white">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/40 mb-6">
              <span className="w-2 h-2 rounded-full bg-white animate-pulse"></span>
              <span className="text-xs uppercase tracking-[0.25em] text-white font-semibold font-mono">
                Corporate & Enterprise Collection
              </span>
            </div>

            <h1 className="reveal-text font-fmrg-serif flex flex-col items-center justify-center text-white">
               <span className="text-[16vw] md:text-[14vw] leading-[0.85] tracking-tighter uppercase block overflow-hidden">
                 <SplitText text="WORK WEAR" />
               </span>
               <span className="text-[5vw] md:text-[4vw] italic lowercase font-light block mt-4 tracking-wide overflow-hidden opacity-90 font-fmrg-serif">
                 <SplitText text="dress to build." />
               </span>
            </h1>

            <p className="mt-8 max-w-xl mx-auto text-white/85 font-fmrg-sans text-sm md:text-base leading-relaxed">
              Architectural tailoring, wrinkle-proof breathable blends, and custom brand identity uniforms engineered for executive suites, tech firms, and frontline hospitality teams.
            </p>
          </div>

          <div className="relative z-20 mt-8 flex justify-center gap-4">
            <a
              href="#gallery"
              className="px-6 py-3 rounded-full bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs uppercase tracking-widest transition-all shadow-lg"
            >
              View Work Wear Gallery ({galleryItems.length}) ↓
            </a>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 text-white mix-blend-difference pointer-events-none">
          <span className="text-[10px] uppercase tracking-[0.25em] font-mono opacity-80">Scroll to Explore</span>
          <span className="w-px h-8 bg-white/60 animate-pulse"></span>
        </div>
      </section>


      {/* ─────────────────────────────────────────────────────────────
          2. CORPORATE AUDIENCE SPECTRUM
      ───────────────────────────────────────────────────────────────── */}
      <section className="max-w-[100rem] mx-auto pt-24 pb-16 px-8 md:px-12 text-center border-b border-slate-200">
        <div className="flex items-center justify-center gap-2 mb-3">
          <span className="w-2 h-2 rounded-full bg-sky-600"></span>
          <p className="font-fmrg-sans text-xs tracking-[0.25em] uppercase text-sky-700 font-bold">
            Corporate Client Spectrum
          </p>
        </div>
        <h2 className="font-fmrg-serif text-3xl md:text-5xl text-slate-900 mb-8">
          Trusted Across India's Premier Enterprises
        </h2>
        <div className="flex flex-wrap justify-center gap-3 md:gap-4 max-w-5xl mx-auto">
          {[
            "Corporate & IT Professionals", 
            "Front Desk & Client-Facing Teams", 
            "Executive Leadership & Directors",
            "Business Development Teams", 
            "Administrative & Facilities Staff", 
            "Software Companies & Tech Parks", 
            "Banks & Financial Institutions", 
            "Five-Star Luxury Hospitality", 
            "Aviation & Ground Staff"
          ].map((audience, i) => (
             <span key={i} className="px-5 py-2.5 border border-slate-300 rounded-full font-fmrg-sans text-xs md:text-sm bg-white text-slate-800 shadow-sm hover:border-sky-500 hover:text-sky-700 transition-colors">
                {audience}
             </span>
          ))}
        </div>
      </section>


      {/* ─────────────────────────────────────────────────────────────
          3. DETAILED PRODUCT ARTICLES - In-Depth Flagship Spotlights
      ───────────────────────────────────────────────────────────────── */}
      <div className="max-w-[100rem] mx-auto pt-20 pb-32 px-8 md:px-14 border-b border-slate-200">
        
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-sky-700 text-xs font-mono uppercase tracking-[0.25em] font-bold block mb-2">
            DETAILED GARMENT SPECIFICATIONS
          </span>
          <h2 className="font-fmrg-serif text-3xl md:text-5xl text-slate-900">
            Engineered for Executive Presence
          </h2>
          <p className="font-fmrg-sans text-slate-600 mt-3 text-base leading-relaxed">
            Every garment in our corporate line features reinforced structural draping, wrinkle-proof fabrics, and bespoke institutional branding.
          </p>
        </div>

        <div className="flex flex-col gap-32 md:gap-40">
          {products.map((p, i) => {
            const isEven = i % 2 === 0;
            return (
              <div 
                key={i} 
                className={`product-section flex flex-col ${isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-12 lg:gap-24 items-center`}
              >
                {/* Text Content */}
                <div className="flex-1 w-full flex flex-col justify-center">
                  
                  {/* Category & Wearer Tag */}
                  <div className="product-reveal flex flex-wrap items-center gap-3 mb-4">
                    <span className="px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-slate-900 text-sky-300">
                      Spotlight #{String(i + 1).padStart(2, '0')}
                    </span>
                    <span className="text-xs font-mono text-slate-600 tracking-wide font-medium">
                      {p.role}
                    </span>
                  </div>

                  {/* Product Title */}
                  <h2 className="product-title font-fmrg-serif text-3xl md:text-5xl text-slate-900 mb-4 leading-tight">
                    <SplitText text={p.title} />
                  </h2>

                  {/* Headline Quote */}
                  <div className="product-reveal mb-5 pl-5 border-l-2 border-sky-600 bg-sky-50/60 py-2.5 pr-4 rounded-r-lg">
                    <p className="font-fmrg-serif text-lg md:text-2xl text-slate-800 italic leading-snug">
                      "{p.quote}"
                    </p>
                  </div>
                  
                  {/* Photo-accurate Description */}
                  <p className="product-reveal font-fmrg-sans text-base md:text-lg text-slate-600 leading-relaxed mb-6">
                    {p.desc}
                  </p>

                  {/* Technical Specs Tags */}
                  <div className="product-reveal grid grid-cols-2 gap-2 mb-8 max-w-xl">
                    {p.specs.map((spec, sIdx) => (
                      <div key={sIdx} className="flex items-center gap-2 text-xs font-medium text-slate-700 bg-white border border-slate-200 px-3 py-2 rounded-md shadow-xs">
                        <span className="w-1.5 h-1.5 rounded-full bg-sky-500 shrink-0"></span>
                        <span>{spec}</span>
                      </div>
                    ))}
                  </div>

                  {/* Procurement CTA Button */}
                  <div className="product-reveal flex items-center gap-4">
                    <Link 
                      href="/contact" 
                      className="px-6 py-3 rounded-full bg-slate-900 hover:bg-sky-600 text-white font-fmrg-sans text-sm font-semibold tracking-wider transition-all duration-300 shadow-md hover:shadow-lg inline-flex items-center gap-2"
                    >
                      <span>Inquire Corporate Fitting</span>
                      <span>→</span>
                    </Link>
                    <span className="text-xs font-mono text-slate-500">
                      Bespoke sizing & brand embroidery available
                    </span>
                  </div>
                </div>

                {/* Image Content (Sharp architectural cutter frame) */}
                <div className="w-full lg:w-5/12 aspect-[3/4] md:aspect-[4/5] relative overflow-hidden bg-white shadow-2xl rounded-none [clip-path:polygon(0_0,calc(100%-28px)_0,100%_28px,100%_100%,28px_100%,0_calc(100%-28px))] border border-slate-300 group">
                  <img 
                    src={p.img} 
                    alt={p.title} 
                    className="product-image w-full h-full object-cover object-top contrast-[1.04] transition-transform duration-700 group-hover:scale-105" 
                  />
                  <div className="absolute bottom-4 left-4 bg-slate-900/80 backdrop-blur-md px-3 py-1 rounded-full text-white text-[11px] font-mono tracking-wider border border-white/20">
                    {p.role.split("·")[0]}
                  </div>
                </div>
                
              </div>
            );
          })}
        </div>
      </div>


      {/* ─────────────────────────────────────────────────────────────
          4. DEDICATED WORK WEAR LOOKBOOK GALLERY (All 10 Pictures)
      ───────────────────────────────────────────────────────────────── */}
      <section id="gallery" className="workwear-gallery-section py-24 md:py-32 px-8 md:px-14 max-w-[100rem] mx-auto">
        
        {/* Gallery Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2.5 mb-3">
              <span className="w-2 h-2 rounded-full bg-sky-600"></span>
              <span className="text-sky-700 text-xs tracking-[0.25em] font-bold uppercase font-mono">
                Work Wear Lookbook Gallery
              </span>
            </div>
            <h2 className="font-fmrg-serif text-3xl md:text-5xl text-slate-900 tracking-tight">
              The Enterprise Atelier Gallery
            </h2>
            <p className="font-fmrg-sans text-base text-slate-600 mt-3 leading-relaxed">
              Explore our complete collection of corporate suiting, frontline hospitality waistcoats, and smart casual uniforms photographed on location.
            </p>
          </div>

          {/* Gallery Category Filter Tabs */}
          <div className="flex flex-wrap items-center gap-2">
            {[
              { id: "all", label: `All Looks (${galleryItems.length})` },
              { id: "formals", label: "Corporate Formals" },
              { id: "hospitality", label: "Hospitality & Housekeeping" },
              { id: "casuals", label: "Officewear" },
              { id: "operations", label: "Safety, Utility & Security" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveGalleryTab(tab.id)}
                className={`px-4 py-2 rounded-full text-xs uppercase tracking-wider font-semibold transition-all ${
                  activeGalleryTab === tab.id
                    ? "bg-slate-900 text-white shadow-md"
                    : "bg-white text-slate-600 hover:bg-slate-100 hover:text-slate-900 border border-slate-200"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* 10-Item Picture-Only Gallery Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-5">
          {filteredGallery.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedImageModal(item)}
              aria-label={`View ${item.title}`}
              className="gallery-item group relative cursor-pointer aspect-[3/4] w-full overflow-hidden bg-white shadow-sm hover:shadow-2xl transition-all duration-500 [clip-path:polygon(0_0,calc(100%-18px)_0,100%_18px,100%_100%,18px_100%,0_calc(100%-18px))]"
            >
              <img
                src={item.img}
                alt={item.title}
                className="w-full h-full object-cover object-top contrast-[1.04] transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-slate-950/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center pointer-events-none">
                <span className="px-3.5 py-1.5 rounded-full bg-white text-slate-900 text-[11px] font-semibold uppercase tracking-wider shadow-lg">
                  View Details ⤢
                </span>
              </div>
            </button>
          ))}
        </div>

      </section>


      {/* ─────────────────────────────────────────────────────────────
          5. IMAGE DETAIL MODAL (Picture + Details on click)
      ───────────────────────────────────────────────────────────────── */}
      {selectedImageModal && (
        <div
          onClick={() => setSelectedImageModal(null)}
          className="fixed inset-0 z-[9999] bg-black/80 backdrop-blur-md flex items-center justify-center p-4 cursor-pointer"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-4xl w-full bg-white rounded-3xl overflow-hidden shadow-2xl border border-slate-200 grid grid-cols-1 md:grid-cols-2 cursor-default"
          >
            <div className="bg-slate-100 aspect-[3/4] md:aspect-auto md:max-h-[82vh] flex items-center justify-center p-4">
              <img
                src={selectedImageModal.img}
                alt={selectedImageModal.title}
                className="max-h-[75vh] w-full object-contain rounded-xl"
              />
            </div>

            <div className="p-7 md:p-10 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-4 mb-4">
                  <span className="px-3 py-1 rounded-full text-[11px] font-mono uppercase tracking-wider bg-slate-900 text-sky-300">
                    {selectedImageModal.categoryName}
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelectedImageModal(null)}
                    aria-label="Close modal"
                    className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-800 flex items-center justify-center text-sm cursor-pointer"
                  >
                    ✕
                  </button>
                </div>

                <h3 className="font-fmrg-serif text-2xl md:text-3xl text-slate-900 mb-2 leading-tight">
                  {selectedImageModal.title}
                </h3>
                <p className="text-xs font-mono text-slate-500 mb-5">
                  {selectedImageModal.role}
                </p>
                <p className="font-fmrg-sans text-sm md:text-base text-slate-600 leading-relaxed mb-6">
                  {selectedImageModal.desc}
                </p>

                <div className="flex flex-wrap gap-2 mb-8">
                  {selectedImageModal.specs.map((spec, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1.5 rounded-full text-xs bg-slate-100 text-slate-700 border border-slate-200"
                    >
                      {spec}
                    </span>
                  ))}
                </div>
              </div>

              <Link
                href="/contact"
                className="w-full py-3 rounded-full bg-slate-900 hover:bg-sky-600 text-white text-center text-xs font-mono uppercase tracking-widest font-semibold transition-colors"
              >
                Inquire Corporate Fitting →
              </Link>
            </div>
          </div>
        </div>
      )}


      {/* ─────────────────────────────────────────────────────────────
          6. INSTITUTIONAL CORPORATE PROCUREMENT BANNER
      ───────────────────────────────────────────────────────────────── */}
      <section className="bg-[#0B0F17] text-white py-24 px-8 md:px-14 border-t border-slate-800">
        <div className="max-w-5xl mx-auto text-center flex flex-col items-center">
          <span className="text-sky-400 text-xs font-mono tracking-[0.25em] uppercase font-semibold mb-4 px-4 py-1.5 rounded-full bg-sky-950/60 border border-sky-800/60">
            Enterprise Uniform Programs
          </span>
          <h2 className="font-fmrg-serif text-3xl md:text-5xl text-slate-100 mb-6 leading-tight">
            Dress Your Entire Organization with Cohesive Authority
          </h2>
          <p className="font-fmrg-sans text-slate-300 text-base md:text-lg max-w-2xl leading-relaxed mb-10">
            From pan-India multi-office deployments to tailored trial fittings and automated replenishment portals, 5th Avenue partners with leading companies to deliver flawless corporate uniforms.
          </p>
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <Link 
              href="/contact" 
              className="px-8 py-4 rounded-full bg-sky-500 hover:bg-sky-400 text-slate-950 font-fmrg-sans font-bold text-sm tracking-wider uppercase transition-all duration-300 shadow-xl"
            >
              Request Corporate Catalog & Swatches
            </Link>
            <Link 
              href="/about" 
              className="px-8 py-4 rounded-full border border-slate-700 hover:border-slate-500 text-slate-200 font-fmrg-sans text-sm tracking-wider transition-all duration-300"
            >
              Our Manufacturing Standards
            </Link>
          </div>
        </div>
      </section>

    </main>
  );
}
