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

interface SportsGalleryItem {
  id: number;
  title: string;
  category: "house" | "field" | "court" | "soccer" | "pe";
  categoryName: string;
  tag: string;
  img: string;
  desc: string;
  specs: string[];
}

export default function SportsWear() {
  const containerRef = useRef<HTMLDivElement>(null);
  const lenis = useLenis();

  const [activeGalleryTab, setActiveGalleryTab] = useState<string>("all");
  const [selectedSportsModal, setSelectedSportsModal] = useState<SportsGalleryItem | null>(null);

  useGSAP(() => {
    // Hero text animation
    gsap.fromTo(".reveal-text .split-char",
      { y: 100, opacity: 0 },
      { y: 0, opacity: 1, duration: 1.5, stagger: 0.04, ease: "power4.out", delay: 0.2 }
    );

    // Hero Parallax Scrub
    const heroTl = gsap.timeline({
      scrollTrigger: {
        trigger: ".sports-hero",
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
  }, { scope: containerRef });

  const sportsGalleryItems: SportsGalleryItem[] = [
    {
      id: 1,
      title: "Girls Field Sports Performance Raglan & Track Pants",
      category: "field",
      categoryName: "Field Hockey & Athletics",
      tag: "Girls Field Sports",
      img: "/images/sports/sport_01.jpeg",
      desc: "High-visibility canary yellow body with navy raglan sleeves and athletic track pants. Engineered for field hockey, athletics sprints, and inter-school championship meets.",
      specs: ["Moisture-Wicking Poly-Mesh", "4-Way Ergonomic Knee Flex", "Sublimated High-Vis Raglan"]
    },
    {
      id: 2,
      title: "Quad-House Chevron Sublimated Dry-Fit Kits",
      category: "house",
      categoryName: "Inter-House Chevrons",
      tag: "Inter-House Quad",
      img: "/images/sports/sport_02.jpeg",
      desc: "All 4 house colors: Courage Red, Harmony Blue, Excellence Yellow, and Discipline Green. Features vibrant sublimated chest chevrons and moisture-wicking micro-mesh.",
      specs: ["All 4 House Colorways", "Fade-Proof Sublimation", "CoolDry Anti-Odor Yarn"]
    },
    {
      id: 3,
      title: "Varsity Court Agility Polo & Running Shorts",
      category: "court",
      categoryName: "Basketball & Court Agility",
      tag: "Court Agility",
      img: "/images/sports/sport_03.jpeg",
      desc: "Engineered for basketball, badminton, and rapid indoor court agility. Tailored with a flexible 2-button athletic placket and breathable side ventilation inserts.",
      specs: ["Breathable Side Mesh Panels", "Anti-Chafe Flatlock Seams", "Elastic Drawcord Waistband"]
    },
    {
      id: 4,
      title: "Primary School Four-House Color Pique Polos",
      category: "house",
      categoryName: "Inter-House Chevrons",
      tag: "Junior House Quad",
      img: "/images/sports/sport_04.jpeg",
      desc: "Four-color junior house pique polos for Class 1 to 5. Features soft-touch combed cotton-poly blend with non-curling collars and reinforced buttons for active recess play.",
      specs: ["Combed Cotton-Poly Blend", "Non-Curling Athletic Rib Collar", "Reinforced Recess Seams"]
    },
    {
      id: 5,
      title: "Turf Soccer Aerocool Contrast V-Neck Performance Set",
      category: "soccer",
      categoryName: "Turf Soccer & Sprints",
      tag: "Turf Soccer",
      img: "/images/sports/sport_05.jpeg",
      desc: "Dynamic electric lime body with contrast white raglan shoulders and coordinated charcoal flex track pants. Built to withstand competitive slide tackles and turf sprints.",
      specs: ["Aerocool Microfiber Weave", "Contrast Shoulder Accents", "Turf-Resistant Knee Panels"]
    },
    {
      id: 6,
      title: "Championship Inter-House Sublimated Pique Jersey",
      category: "house",
      categoryName: "Inter-House Chevrons",
      tag: "House Championships",
      img: "/images/products/sports_house_quad_chevron.jpeg",
      desc: "Breathable dry-fit poly-mesh sports jersey featuring sublimated color-coded chevrons and ribbed athletic collars for annual sports days and inter-house leagues.",
      specs: ["Sublimated Chest Chevron", "School House Crest Seal", "Ultra-Lightweight 160 GSM"]
    },
    {
      id: 7,
      title: "Secondary Athletic Training Polo & Tracksuit",
      category: "field",
      categoryName: "Field Hockey & Athletics",
      tag: "Varsity Athletics",
      img: "/images/products/secondary_athletic_polo_trackpants.jpeg",
      desc: "Breathable athletic polo with contrast collar and durable poly-tricot track pants designed for middle and high school physical education and track & field.",
      specs: ["Poly-Tricot Track Pants", "Contrast Sports Piping", "Zippered Ankle Openings"]
    },
    {
      id: 8,
      title: "Primary Physical Education Kit & Athletic Skort",
      category: "pe",
      categoryName: "Junior PE & Tracksuits",
      tag: "Primary PE Kit",
      img: "/images/products/primary_sports_pe_uniform.jpeg",
      desc: "Play-tested PE kit featuring lightweight moisture-absorbing t-shirt and elasticated shorts/skort designed for junior agility training and field games.",
      specs: ["Super-Soft Poly-Cotton", "Comfort Elastic Drawcord", "Quick-Drying Fabric"]
    },
    {
      id: 9,
      title: "Senior House Raglan Quad Performance Kit",
      category: "house",
      categoryName: "Inter-House Chevrons",
      tag: "Senior House",
      img: "/images/products/senior_house_raglan_quad.jpeg",
      desc: "Full-coverage color-coded house uniforms in Red, Yellow, Blue, and Green with athletic contrast collars, engineered for varsity sports meets and house tournaments.",
      specs: ["Varsity Raglan Cut", "House Motto Back Print", "100% Colorfast Reactive Dyes"]
    },
    {
      id: 10,
      title: "Heavy-Duty 4-Way Mechanical Flex Track Pants",
      category: "pe",
      categoryName: "Junior PE & Tracksuits",
      tag: "Athletic Tracksuit",
      img: "/images/products/school_sports_trackpants_1789839789307.webp",
      desc: "Engineered poly-spandex athletic track pants with articulated knees, deep zip pockets, and elasticated cuffs that withstand daily athletic field use.",
      specs: ["Articulated Knee Seams", "Dual Zippered Hip Pockets", "Heavy-Duty 240 GSM Fabric"]
    }
  ];

  const filteredGallery = activeGalleryTab === "all"
    ? sportsGalleryItems
    : sportsGalleryItems.filter(item => item.category === activeGalleryTab);

  const scrollToGallery = () => {
    if (lenis) {
      lenis.scrollTo("#sports-gallery", { offset: -90, duration: 1.2 });
    } else {
      document.querySelector("#sports-gallery")?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <main ref={containerRef} className="bg-[#F8FAFC] text-[#0F172A] relative min-h-screen">
      <PageScribbles theme="sports" className="top-[100vh] inset-x-0 bottom-0 h-auto" />

      {/* 1. DYNAMIC PARALLAX HERO */}
      <section className="sports-hero relative h-screen w-full overflow-hidden flex items-center justify-center bg-gradient-to-br from-[#0F172A] via-[#1E293B] to-[#1E3A8A] text-white">

        <div className="absolute inset-0 bg-radial-gradient from-blue-500/15 via-transparent to-transparent pointer-events-none" />

        {/* Floating Parallax Editorial Images (100% full picture edge-to-edge, no empty card borders) */}
        <div className="absolute inset-0 w-full h-full pointer-events-none">
          <div className="parallax-img absolute top-[14%] left-[4%] md:left-[6%] w-44 md:w-72 aspect-[3/4] shadow-2xl rounded-2xl md:rounded-3xl border border-white/20 overflow-hidden" data-speed="1.2">
            <img
              src="/images/sports/sport_01.jpeg"
              className="w-full h-full object-cover"
              alt="Girls Field Sports Performance Raglan"
            />
          </div>
          <div className="parallax-img absolute top-[40%] right-[4%] md:right-[6%] w-52 md:w-84 aspect-[3/4] shadow-2xl rounded-2xl md:rounded-3xl border border-white/20 overflow-hidden" data-speed="0.8">
            <img
              src="/images/sports/sport_02.jpeg"
              className="w-full h-full object-cover"
              alt="Quad-House Chevron Kits"
            />
          </div>
          <div className="parallax-img absolute top-[68%] left-[20%] md:left-[26%] w-56 md:w-96 aspect-[3/4] shadow-2xl rounded-2xl md:rounded-3xl border border-white/20 overflow-hidden" data-speed="1.4">
            <img
              src="/images/sports/sport_05.jpeg"
              className="w-full h-full object-cover"
              alt="Turf Soccer Aerocool Set"
            />
          </div>
        </div>

        {/* Hero Headline */}
        <div className="relative z-10 text-center w-full px-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-900/60 border border-blue-400/40 mb-6 backdrop-blur-md shadow-sm">
            <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse"></span>
            <span className="text-xs uppercase tracking-[0.25em] text-blue-200 font-semibold font-mono">
              Athletic & Sports Performance Atelier
            </span>
          </div>

          <h1 className="reveal-text font-fmrg-serif flex flex-col items-center justify-center">
            <span className="text-[14vw] md:text-[12vw] leading-[0.85] tracking-tighter uppercase block overflow-hidden text-white drop-shadow-md">
              <SplitText text="SPORTS WEAR" />
            </span>
            <span className="text-[4.5vw] md:text-[3.2vw] italic lowercase font-light block mt-4 tracking-wide overflow-hidden text-amber-300 font-serif drop-shadow-sm">
              <SplitText text="play. compete. triumph." />
            </span>
          </h1>

          <p className="mt-8 max-w-xl mx-auto text-blue-100 font-fmrg-sans text-sm md:text-base leading-relaxed">
            Ultra-breathable CoolDry pique mesh, 4-way mechanical stretch flex, and vibrant sublimated house chevrons engineered for school houses, campus tournaments, and varsity champions.
          </p>

          <div className="mt-8 flex items-center justify-center gap-4">
            <button
              onClick={scrollToGallery}
              className="px-6 py-3 rounded-full bg-amber-400 hover:bg-amber-300 text-slate-950 font-fmrg-sans text-xs uppercase tracking-wider font-bold shadow-lg transition-all flex items-center gap-2"
            >
              <span>Explore Sports Lookbook ({sportsGalleryItems.length})</span>
              <span>↓</span>
            </button>
            <Link
              href="/school-uniforms"
              className="px-6 py-3 rounded-full bg-white/10 hover:bg-white/20 border border-white/25 text-white font-fmrg-sans text-xs uppercase tracking-wider font-semibold transition-all backdrop-blur-md"
            >
              View School Uniforms
            </Link>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 text-white/90 pointer-events-none">
          <span className="text-[10px] uppercase tracking-[0.25em] font-mono">Scroll to Explore</span>
          <span className="w-px h-8 bg-gradient-to-b from-white to-transparent animate-pulse"></span>
        </div>
      </section>

      {/* 2. ATHLETIC PERFORMANCE FABRIC STANDARDS BAR */}
      <section className="py-16 md:py-20 px-8 md:px-14 border-b border-slate-200 bg-white text-center">
        <span className="text-blue-700 text-xs font-mono uppercase tracking-[0.25em] font-bold block mb-3">
          INSTITUTIONAL PERFORMANCE SPECIFICATIONS
        </span>
        <h2 className="font-fmrg-serif text-3xl md:text-4xl text-slate-900 mb-6">
          Engineered for Championship Durability
        </h2>
        <div className="flex flex-wrap justify-center gap-2.5 md:gap-3.5 max-w-5xl mx-auto">
          {[
            "160 GSM CoolDry Pique Mesh",
            "Fade-Proof Sublimated Chevrons",
            "4-Way Mechanical Knee Flex",
            "Anti-Odor Silver-Ion Treatment",
            "Anti-Chafe Flatlock Seams",
            "Articulated Ankle Zipper Gussets",
            "Inter-House Quad Colorways",
            "100+ Wash Cycle Colorfastness"
          ].map((item, i) => (
            <span key={i} className="px-4 py-2 border border-blue-200 rounded-full font-fmrg-sans text-xs md:text-sm bg-blue-50/50 text-blue-900 shadow-xs hover:border-blue-400 hover:bg-blue-100/60 transition-colors">
              {item}
            </span>
          ))}
        </div>
      </section>

      {/* 3. DEDICATED SPORTS WEAR LOOKBOOK GALLERY */}
      <section id="sports-gallery" className="py-24 md:py-32 px-8 md:px-14 max-w-[100rem] mx-auto border-b border-slate-200">

        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2.5 mb-3">
              <span className="w-2.5 h-2.5 rounded-full bg-blue-600 animate-pulse"></span>
              <span className="text-blue-700 text-xs tracking-[0.25em] font-bold uppercase font-mono">
                Sports Wear Lookbook Gallery
              </span>
            </div>
            <h2 className="font-fmrg-serif text-3xl md:text-5xl text-slate-900 tracking-tight">
              The Athletics & Teamwear Gallery
            </h2>
            <p className="font-fmrg-sans text-base text-slate-600 mt-3 leading-relaxed">
              Explore our complete collection of color-coded house uniforms, tracksuits, athletic raglan polos, court kits, and soccer teamwear photographed on location.
            </p>
          </div>

          {/* Category Filter Tabs */}
          <div className="flex flex-wrap items-center gap-2">
            {[
              { id: "all", label: `All Looks (${sportsGalleryItems.length})` },
              { id: "house", label: "Inter-House Chevrons" },
              { id: "field", label: "Field & Athletics" },
              { id: "court", label: "Court & Basketball" },
              { id: "soccer", label: "Turf Soccer" },
              { id: "pe", label: "PE & Tracksuits" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveGalleryTab(tab.id)}
                className={`px-4 py-2 rounded-full text-xs uppercase tracking-wider font-semibold transition-all ${activeGalleryTab === tab.id
                  ? "bg-[#0F172A] text-amber-300 shadow-md"
                  : "bg-white text-slate-700 hover:bg-slate-100 border border-slate-200"
                  }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* 10-Item Responsive Visual Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {filteredGallery.map((item) => (
            <div
              key={item.id}
              onClick={() => setSelectedSportsModal(item)}
              className="gallery-item group relative cursor-pointer rounded-2xl overflow-hidden bg-white border border-slate-200 shadow-sm hover:border-blue-500 hover:shadow-2xl transition-all duration-500 flex flex-col p-3.5"
            >
              <div className="aspect-[3/4] w-full overflow-hidden relative rounded-xl bg-slate-50">
                <img
                  src={item.img}
                  alt={item.title}
                  className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                />

                <span className="absolute top-2.5 left-2.5 px-2.5 py-1 rounded-full text-[10px] uppercase font-mono tracking-wider font-semibold bg-[#0F172A]/85 backdrop-blur-md text-amber-300 border border-white/20">
                  Look #{String(item.id).padStart(2, '0')}
                </span>

                <div className="absolute inset-0 bg-[#0F172A]/25 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center pointer-events-none">
                  <span className="px-3.5 py-1.5 rounded-full bg-white text-slate-900 text-[11px] font-semibold uppercase tracking-wider shadow-lg">
                    Enlarge Look ⤢
                  </span>
                </div>
              </div>

              <div className="pt-3.5 pb-1 flex flex-col flex-1 justify-between">
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-widest text-blue-700 font-bold block mb-1">
                    {item.categoryName}
                  </span>
                  <h4 className="font-fmrg-serif text-base text-slate-900 group-hover:text-blue-700 transition-colors leading-snug line-clamp-2">
                    {item.title}
                  </h4>
                  <p className="text-xs text-slate-500 mt-1.5 line-clamp-2">
                    {item.desc}
                  </p>
                </div>

                <div className="pt-3 mt-3 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-[10px] text-slate-400 font-mono">160 GSM CoolDry</span>
                  <span className="text-[11px] font-semibold text-blue-600 group-hover:translate-x-1 transition-transform">
                    View Details →
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

      </section>

      {/* 4. FOOTER PROCUREMENT CALLOUT */}
      <div className="max-w-[100rem] mx-auto px-8 md:px-14 pb-32">
        <div className="p-12 md:p-16 rounded-2xl bg-[#0F172A] border border-blue-900/60 text-white flex flex-col md:flex-row items-center justify-between gap-8 shadow-2xl">
          <div>
            <span className="text-xs uppercase tracking-[0.2em] text-amber-400 font-semibold block mb-2 font-mono">
              Institutional Sports Day & Tournament Orders
            </span>
            <h3 className="font-fmrg-serif text-3xl md:text-5xl text-white">
              Outfit Your School Champions with 5th Avenue.
            </h3>
            <p className="text-slate-300 mt-2 max-w-xl text-base leading-relaxed">
              Custom house chevrons, school crest sublimation, and moisture-wicking teamwear across all junior and varsity divisions.
            </p>
          </div>
          <Link
            href="/contact"
            className="px-8 py-4 bg-amber-400 hover:bg-amber-300 text-slate-950 rounded-full font-fmrg-sans text-xs uppercase tracking-widest font-bold transition-all shrink-0 shadow-xl"
          >
            Request Sports Catalog →
          </Link>
        </div>
      </div>

      {/* 5. INTERACTIVE LIGHTBOX MODAL */}
      {selectedSportsModal && (
        <div
          className="fixed inset-0 z-50 bg-[#0F172A]/85 backdrop-blur-md flex items-center justify-center p-4 md:p-8 animate-fadeIn"
          onClick={() => setSelectedSportsModal(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-white rounded-3xl overflow-hidden shadow-2xl border border-slate-200 flex flex-col md:flex-row max-h-[92vh]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedSportsModal(null)}
              className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-slate-900/70 text-white flex items-center justify-center hover:bg-slate-900 transition-colors"
              aria-label="Close modal"
            >
              ✕
            </button>

            <div className="w-full md:w-1/2 bg-slate-100/60 p-6 flex items-center justify-center">
              <img
                src={selectedSportsModal.img}
                alt={selectedSportsModal.title}
                className="max-h-[60vh] md:max-h-[75vh] w-full object-contain filter drop-shadow-xl"
              />
            </div>

            <div className="w-full md:w-1/2 p-6 md:p-8 flex flex-col justify-between overflow-y-auto">
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-[10px] uppercase font-mono tracking-widest font-bold px-2.5 py-1 rounded-full bg-blue-100 text-blue-800 border border-blue-200">
                    {selectedSportsModal.categoryName}
                  </span>
                  <span className="text-xs text-blue-700 font-mono font-bold">
                    Look #{String(selectedSportsModal.id).padStart(2, '0')}
                  </span>
                </div>

                <h3 className="font-fmrg-serif text-2xl md:text-3xl text-slate-950 mb-2 leading-tight">
                  {selectedSportsModal.title}
                </h3>

                <p className="text-xs font-mono text-amber-600 font-bold mb-4">
                  ✦ {selectedSportsModal.tag}
                </p>

                <p className="font-fmrg-sans text-sm text-slate-700 leading-relaxed mb-6">
                  {selectedSportsModal.desc}
                </p>

                <div className="mb-6">
                  <span className="text-[11px] font-mono uppercase tracking-wider text-slate-800 font-bold block mb-2">
                    Athletic & Material Specifications
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {selectedSportsModal.specs.map((spec, sIdx) => (
                      <span key={sIdx} className="px-3 py-1 rounded-md text-xs bg-slate-100 border border-slate-200 text-slate-800 font-medium">
                        ✓ {spec}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center gap-3">
                <Link
                  href="/contact"
                  className="flex-1 text-center py-3 rounded-full bg-blue-700 hover:bg-blue-800 text-white font-fmrg-sans text-xs uppercase tracking-wider font-bold transition-all shadow-md"
                >
                  Request Athletic Samples →
                </Link>
                <button
                  onClick={() => setSelectedSportsModal(null)}
                  className="px-5 py-3 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-900 font-fmrg-sans text-xs uppercase tracking-wider font-semibold transition-all border border-slate-200"
                >
                  Back
                </button>
              </div>
            </div>

          </div>
        </div>
      )}

    </main>
  );
}
