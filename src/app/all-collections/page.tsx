"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import Link from "next/link";
import PageScribbles from "@/components/PageScribbles";

interface CollectionProduct {
  cat: "School" | "Healthcare" | "Work Wear" | "Sports";
  title: string;
  desc: string;
  fabric: string;
  domain: string;
  finish: string;
  img: string;
  href: string;
  overlay: string;
}

const ALL_PRODUCTS: CollectionProduct[] = [
  // SCHOOL UNIFORMS
  {
    cat: "School",
    title: "KINDERGARTEN PINAFORE & FROCK",
    desc: "Hypoallergenic combed cotton frocks and Peter Pan collar shirts tailored for pre-primary comfort.",
    fabric: "100% Combed Cotton",
    domain: "Pre-Primary (Ages 3–5)",
    finish: "Skin-Friendly Soft Wash",
    img: "/images/products/kindergarten_girl_pinafore.jpeg",
    href: "/school-uniforms",
    overlay: "from-blue-900/40 via-sky-500/10 to-indigo-200/20",
  },
  {
    cat: "School",
    title: "KINDERGARTEN ACTIVITY WEAR",
    desc: "Breathable cotton-rich tees paired with soft pull-on skirts and play shorts for active discovery.",
    fabric: "4-Way Stretch Cotton",
    domain: "Pre-Primary Playwear",
    finish: "Non-Fade Reactive Dyes",
    img: "/images/products/kindergarten_activity_wear.jpeg",
    href: "/school-uniforms",
    overlay: "from-blue-900/40 via-sky-500/10 to-indigo-200/20",
  },
  {
    cat: "School",
    title: "KINDERGARTEN PLAID SHORTS SET",
    desc: "Crisp white shirts paired with yarn-dyed tartan plaid shorts and gentle elasticated waists.",
    fabric: "Yarn-Dyed Plaid Weave",
    domain: "Pre-Primary Scholars",
    finish: "Spill-Resistant",
    img: "/images/products/kindergarten_boy_shorts.jpeg",
    href: "/school-uniforms",
    overlay: "from-blue-900/40 via-sky-500/10 to-indigo-200/20",
  },
  {
    cat: "School",
    title: "PETER-PAN COLLARED FROCK",
    desc: "Traditional classroom frocks featuring soft Peter Pan collars and contrast button plackets.",
    fabric: "Hypoallergenic Twill",
    domain: "Toddler & Nursery",
    finish: "Stain-Release Weave",
    img: "/images/products/school_frock_1789884830546.webp",
    href: "/school-uniforms",
    overlay: "from-blue-900/40 via-sky-500/10 to-indigo-200/20",
  },
  {
    cat: "School",
    title: "PRIMARY FLARED SKIRT & SHIRT",
    desc: "Breathable short-sleeve white shirt paired with a box-pleated flared navy skirt.",
    fabric: "Wrinkle-Resistant Poly-Cotton",
    domain: "Primary (1st–5th Std)",
    finish: "Contrast Hem Trim",
    img: "/images/products/primary_girl_skirt_uniform.jpeg",
    href: "/school-uniforms",
    overlay: "from-blue-900/40 via-sky-500/10 to-indigo-200/20",
  },
  {
    cat: "School",
    title: "PRIMARY PLAID SHORTS & SHIRT",
    desc: "Short-sleeve collared shirts paired with charcoal plaid shorts and reinforced playground seams.",
    fabric: "Dual-Stitched Twill",
    domain: "Primary Boys (1st–5th)",
    finish: "Stain-Release Weave",
    img: "/images/products/primary_boy_plaid_shorts.jpeg",
    href: "/school-uniforms",
    overlay: "from-blue-900/40 via-sky-500/10 to-indigo-200/20",
  },
  {
    cat: "School",
    title: "JUNIOR OXFORD SHIRT & SHORTS",
    desc: "Structured oxford-weave shirts with contrast piping and deep navy tailored shorts.",
    fabric: "High-Tensile Poly-Viscose",
    domain: "Primary Boys Rigor",
    finish: "Permanent Press",
    img: "/images/products/boys_school_uniform_1789839759243.webp",
    href: "/school-uniforms",
    overlay: "from-blue-900/40 via-sky-500/10 to-indigo-200/20",
  },
  {
    cat: "School",
    title: "JUNIOR BOX-PLEAT PINAFORE",
    desc: "Deep navy and royal blue school pinafores crafted with permanent box pleats.",
    fabric: "Soil-Release Twill",
    domain: "Primary Girls",
    finish: "Crease-Retention",
    img: "/images/products/girls_school_pinafore_1789839775913.webp",
    href: "/school-uniforms",
    overlay: "from-blue-900/40 via-sky-500/10 to-indigo-200/20",
  },
  {
    cat: "School",
    title: "SECONDARY TARTAN TROUSERS",
    desc: "Precision-tailored tartan plaid trousers with permanent creases and hidden waist adjusters.",
    fabric: "Yarn-Dyed Poly-Viscose",
    domain: "Secondary (6th–10th)",
    finish: "Permanent Crease",
    img: "/images/products/secondary_boys_plaid_trousers.jpeg",
    href: "/school-uniforms",
    overlay: "from-blue-900/40 via-sky-500/10 to-indigo-200/20",
  },
  {
    cat: "School",
    title: "SECONDARY EARTHY PINAFORE",
    desc: "V-neck checked pinafores with front button closures and sharp knife pleats.",
    fabric: "Crease-Resistant Plaid",
    domain: "Secondary Girls",
    finish: "Anti-Static Finish",
    img: "/images/products/secondary_earthy_plaid_pinafore.jpeg",
    href: "/school-uniforms",
    overlay: "from-blue-900/40 via-sky-500/10 to-indigo-200/20",
  },
  {
    cat: "School",
    title: "SECONDARY NAVY TROUSERS",
    desc: "Slim-fit navy school trousers with reinforced gussets and heavy-duty zippers.",
    fabric: "Heavyweight Poly-Viscose",
    domain: "Secondary Boys",
    finish: "Hidden Waist Expanders",
    img: "/images/products/school_pant_1789884859416.webp",
    href: "/school-uniforms",
    overlay: "from-blue-900/40 via-sky-500/10 to-indigo-200/20",
  },
  {
    cat: "School",
    title: "BOX-PLEATED NAVY SKIRT",
    desc: "High-density box-pleated skirts in collegiate navy with contoured comfort waistbands.",
    fabric: "Anti-Wrinkle Twill",
    domain: "Secondary Girls",
    finish: "100% Colorfast",
    img: "/images/products/school_skirt_1789884846197.webp",
    href: "/school-uniforms",
    overlay: "from-blue-900/40 via-sky-500/10 to-indigo-200/20",
  },
  {
    cat: "School",
    title: "SENIOR BEIGE WAISTCOAT SET",
    desc: "Tailored earthy beige waistcoats with custom embroidery and matching knife-pleated skirts.",
    fabric: "Soil-Release Suiting",
    domain: "Higher Secondary (11th–12th)",
    finish: "Embroidered Monogram",
    img: "/images/products/senior_earthy_waistcoat_skirt.jpeg",
    href: "/school-uniforms",
    overlay: "from-blue-900/40 via-sky-500/10 to-indigo-200/20",
  },
  {
    cat: "School",
    title: "SENIOR WINTER KNIT WAISTCOAT",
    desc: "Fine-gauge V-neck knit waistcoat with contrast tipping and institutional crest embroidery.",
    fabric: "Anti-Pill Merino Blend",
    domain: "Higher Secondary Winter",
    finish: "Non-Fray Armholes",
    img: "/images/products/school_winter_waistcoat_1789840245029.webp",
    href: "/school-uniforms",
    overlay: "from-blue-900/40 via-sky-500/10 to-indigo-200/20",
  },
  {
    cat: "School",
    title: "ERGONOMIC SCHOOL BACKPACK",
    desc: "Water-resistant spinal-support school bags built to protect books and tech in all conditions.",
    fabric: "Water-Repellent Nylon",
    domain: "School Accessories",
    finish: "Padded Tech Sleeve",
    img: "/images/products/school_bag_1789884884376.webp",
    href: "/school-uniforms",
    overlay: "from-blue-900/40 via-sky-500/10 to-indigo-200/20",
  },

  // HEALTHCARE UNIFORMS
  {
    cat: "Healthcare",
    title: "CONSULTANT LAB COAT",
    desc: "Fluid-repellent poly-viscose lab coat with crisp notched lapels and stethoscope pockets.",
    fabric: "Fluid-Barrier Twill",
    domain: "Senior Physicians",
    finish: "Stain-Release",
    img: "/images/products/medical_doctor_full_coat_male.jpeg",
    href: "/healthcare-uniforms",
    overlay: "from-teal-900/40 via-emerald-500/10 to-teal-200/20",
  },
  {
    cat: "Healthcare",
    title: "NURSE LILAC TUNIC SET",
    desc: "Pastel lilac tunic with crisp white contrast piping and ergonomic flex trousers.",
    fabric: "Antimicrobial Soft Weave",
    domain: "Nursing & Clinical Care",
    finish: "12-Hour Mobility Fit",
    img: "/images/products/medical_nurse_lavender_tunic.jpeg",
    href: "/healthcare-uniforms",
    overlay: "from-teal-900/40 via-emerald-500/10 to-teal-200/20",
  },
  {
    cat: "Healthcare",
    title: "COBALT V-NECK SCRUBS",
    desc: "Lightweight 4-way stretch micro-fiber scrubs with white V-neck piping and drawstring trousers.",
    fabric: "Aerocool Micro-Fiber",
    domain: "Emergency & Surgical",
    finish: "Antimicrobial",
    img: "/images/products/medical_royal_blue_scrub_set.jpeg",
    href: "/healthcare-uniforms",
    overlay: "from-teal-900/40 via-emerald-500/10 to-teal-200/20",
  },
  {
    cat: "Healthcare",
    title: "WOMEN'S SHORT-SLEEVE COAT",
    desc: "Tailored short-sleeve consultation coat for unrestricted patient examinations.",
    fabric: "Fluid-Repellent Twill",
    domain: "Outpatient & Resident",
    finish: "Stain-Resistant",
    img: "/images/products/medical_female_doctor_coat.jpeg",
    href: "/healthcare-uniforms",
    overlay: "from-teal-900/40 via-emerald-500/10 to-teal-200/20",
  },
  {
    cat: "Healthcare",
    title: "COAT OVER NAVY SCRUBS",
    desc: "Mid-length white consultation coat layered over deep navy V-neck surgical scrubs.",
    fabric: "Dual-System Layering",
    domain: "Department Chiefs",
    finish: "Autoclave Colorfast",
    img: "/images/products/medical_physician_navy_scrubs.jpeg",
    href: "/healthcare-uniforms",
    overlay: "from-teal-900/40 via-emerald-500/10 to-teal-200/20",
  },

  // WORK WEAR
  {
    cat: "Work Wear",
    title: "SKY-BLUE FORMAL SHIRT",
    desc: "Yarn-dyed pinstripe button-down paired with tailored navy trousers and pencil skirts.",
    fabric: "Cotton-Rich Poplin",
    domain: "Corporate & Banking",
    finish: "Easy-Iron Crisp Press",
    img: "/images/work/work_01.jpeg",
    href: "/work-wear",
    overlay: "from-orange-900/40 via-orange-500/10 to-amber-200/20",
  },
  {
    cat: "Work Wear",
    title: "WHITE PINSTRIPE FORMALS",
    desc: "Crisp white-ground pinstripe dress shirts paired with tailored black formal trousers.",
    fabric: "Wrinkle-Resistant Weave",
    domain: "Finance & Enterprise",
    finish: "Permanent Front Crease",
    img: "/images/work/work_02.jpeg",
    href: "/work-wear",
    overlay: "from-orange-900/40 via-orange-500/10 to-amber-200/20",
  },
  {
    cat: "Work Wear",
    title: "SLATE GREY OFFICE SHIRTS",
    desc: "Breathable micro-check and fine-stripe long-sleeve shirts with charcoal trousers.",
    fabric: "Cotton-Poly Blend",
    domain: "Operations & Strategy",
    finish: "All-Day Breathability",
    img: "/images/work/work_03.jpeg",
    href: "/work-wear",
    overlay: "from-orange-900/40 via-orange-500/10 to-amber-200/20",
  },
  {
    cat: "Work Wear",
    title: "HIGH-VIS SAFETY WORKWEAR",
    desc: "Two-tone orange and navy shirts with 360° silver reflective tape and cargo trousers.",
    fabric: "Heavy-Duty Twill",
    domain: "Industrial & Site Safety",
    finish: "360° Reflective Tape",
    img: "/images/work/work_04.jpeg",
    href: "/work-wear",
    overlay: "from-orange-900/40 via-orange-500/10 to-amber-200/20",
  },
  {
    cat: "Work Wear",
    title: "NAVY UTILITY WORK SHIRT",
    desc: "Durable navy short-sleeve utility shirt with dual flap chest pockets and reinforced stitching.",
    fabric: "Industrial Poly-Twill",
    domain: "Engineering & Field",
    finish: "Reinforced Bar-Tack",
    img: "/images/work/work_05.jpeg",
    href: "/work-wear",
    overlay: "from-orange-900/40 via-orange-500/10 to-amber-200/20",
  },
  {
    cat: "Work Wear",
    title: "BLACK HOSPITALITY WAISTCOAT",
    desc: "Tailored 4-button black waistcoat layered over a crisp spread-collar dress shirt.",
    fabric: "Poly-Viscose Suiting",
    domain: "Luxury Front-Desk",
    finish: "Stain-Release",
    img: "/images/work/work_06.jpeg",
    href: "/work-wear",
    overlay: "from-orange-900/40 via-orange-500/10 to-amber-200/20",
  },
  {
    cat: "Work Wear",
    title: "ROYAL BLUE SECURITY UNIFORM",
    desc: "Full-sleeve security shirt with dual flap pockets, striped epaulettes, and braided lanyard cord.",
    fabric: "Breathable Twill",
    domain: "Security & Protocol",
    finish: "Epaulettes & Cuffs",
    img: "/images/work/work_07.jpeg",
    href: "/work-wear",
    overlay: "from-orange-900/40 via-orange-500/10 to-amber-200/20",
  },
  {
    cat: "Work Wear",
    title: "CHECKERED HOUSEKEEPING SET",
    desc: "Multi-tone checkered tunics and shirts with contrast dark-green or navy notched collars.",
    fabric: "Colorfast Poly-Cotton",
    domain: "Hospitality Housekeeping",
    finish: "Contrast Collar Trim",
    img: "/images/work/work_08.jpeg",
    href: "/work-wear",
    overlay: "from-orange-900/40 via-orange-500/10 to-amber-200/20",
  },
  {
    cat: "Work Wear",
    title: "STRIPED KURTI HOUSEKEEPING",
    desc: "Yellow-and-navy striped 3/4-sleeve kurti paired with solid navy utility sets.",
    fabric: "Wash-Durable Blend",
    domain: "Facility Care Teams",
    finish: "4 Stripe Colorways",
    img: "/images/work/work_09.jpeg",
    href: "/work-wear",
    overlay: "from-orange-900/40 via-orange-500/10 to-amber-200/20",
  },
  {
    cat: "Work Wear",
    title: "NAVY EXECUTIVE TEAM SUITE",
    desc: "Coordinated 4-style navy collection with suiting, blazer, waistcoat, and mandarin tunic.",
    fabric: "Wrinkle-Resistant Wool-Touch",
    domain: "Leadership & Front-Desk",
    finish: "Unified Team Palette",
    img: "/images/work/work_10.jpeg",
    href: "/work-wear",
    overlay: "from-orange-900/40 via-orange-500/10 to-amber-200/20",
  },

  // SPORTS WEAR
  {
    cat: "Sports",
    title: "QUAD-HOUSE CHEVRON JERSEY",
    desc: "Sublimated dry-fit house jerseys engineered for inter-school sports championships.",
    fabric: "160 GSM Dry-Fit Mesh",
    domain: "Inter-House Athletics",
    finish: "Colorfast Reactive",
    img: "/images/products/sports_house_quad_chevron.jpeg",
    href: "/sports-wear",
    overlay: "from-indigo-900/40 via-violet-500/10 to-pink-200/20",
  },
  {
    cat: "Sports",
    title: "GIRLS FIELD HOCKEY KIT",
    desc: "High-agility chevron jersey and athletic skort engineered for competitive field sports.",
    fabric: "Aerocool Poly-Mesh",
    domain: "Field Sports & Hockey",
    finish: "Moisture-Wicking",
    img: "/images/products/sports_hockey_chevron_girls.jpeg",
    href: "/sports-wear",
    overlay: "from-indigo-900/40 via-violet-500/10 to-pink-200/20",
  },
  {
    cat: "Sports",
    title: "VARSITY COURT POLO & SHORTS",
    desc: "2-button athletic polo with side ventilation inserts for basketball and badminton.",
    fabric: "Side Mesh Ventilation",
    domain: "Court Agility",
    finish: "Anti-Chafe Flatlock",
    img: "/images/sports/sport_03.jpeg",
    href: "/sports-wear",
    overlay: "from-indigo-900/40 via-violet-500/10 to-pink-200/20",
  },
  {
    cat: "Sports",
    title: "TURF SOCCER AEROCOOL SET",
    desc: "Electric lime raglan jersey paired with charcoal flex track pants for turf sprints.",
    fabric: "Aerocool Microfiber",
    domain: "Turf Soccer & Track",
    finish: "Turf-Resistant Knees",
    img: "/images/sports/sport_05.jpeg",
    href: "/sports-wear",
    overlay: "from-indigo-900/40 via-violet-500/10 to-pink-200/20",
  },
  {
    cat: "Sports",
    title: "SENIOR HOUSE RAGLAN KIT",
    desc: "Four-house raglan performance kits engineered for varsity meets and house tournaments.",
    fabric: "Varsity Raglan Mesh",
    domain: "Senior House Sports",
    finish: "100% Colorfast",
    img: "/images/products/senior_house_raglan_quad.jpeg",
    href: "/sports-wear",
    overlay: "from-indigo-900/40 via-violet-500/10 to-pink-200/20",
  },
];

export default function AllCollections() {
  const containerRef = useRef<HTMLElement>(null);
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [activeIdx, setActiveIdx] = useState<number>(0);

  const visibleProducts =
    activeCategory === "All"
      ? ALL_PRODUCTS
      : ALL_PRODUCTS.filter((p) => p.cat === activeCategory);

  const safeIdx = activeIdx % visibleProducts.length;
  const activeItem = visibleProducts[safeIdx];

  const handleCategoryChange = (cat: string) => {
    setActiveCategory(cat);
    setActiveIdx(0);
  };

  useGSAP(
    () => {
      gsap.fromTo(
        ".collection-reveal",
        { y: 28, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.85, stagger: 0.1, ease: "power3.out" }
      );

      gsap.to(".moving-comments-track", {
        xPercent: -50,
        ease: "none",
        repeat: -1,
        duration: 28,
      });
    },
    { scope: containerRef }
  );

  return (
    <main
      ref={containerRef}
      className="relative min-h-screen overflow-hidden bg-gradient-to-br from-[#FBF7F1] via-[#F4ECE3] to-[#EBE6F5] text-[#111111] pt-28 md:pt-36 pb-20"
    >
      <PageScribbles theme="home" />

      {/* Header & Category Filter */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 md:px-14 mb-10">
        <div className="collection-reveal flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-[0.25em] text-neutral-500 block mb-2">
              Complete Catalog · {visibleProducts.length} Products
            </span>
            <h1 className="font-fmrg-serif text-4xl sm:text-5xl md:text-6xl tracking-tight text-[#111111]">
              All Collections
            </h1>
          </div>

          <div className="flex flex-wrap gap-2">
            {["All", "School", "Healthcare", "Work Wear", "Sports"].map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => handleCategoryChange(cat)}
                className={`px-4 py-1.5 rounded-full text-[11px] font-mono uppercase tracking-[0.18em] transition-all cursor-pointer border ${
                  activeCategory === cat
                    ? "bg-[#111111] text-white border-[#111111] shadow-md"
                    : "bg-white/75 text-neutral-700 border-black/15 hover:border-black"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Main 3D Perspective Receding Stack + Spec Panel */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 md:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left: 3D Perspective Receding Stack (shows 6 cards deep at a time) */}
          <div className="collection-reveal lg:col-span-7 relative h-[430px] sm:h-[520px] md:h-[560px] select-none">
            {visibleProducts.map((item, idx) => {
              const pos = (idx - safeIdx + visibleProducts.length) % visibleProducts.length;
              if (pos > 5) return null;
              const isFront = pos === 0;
              return (
                <button
                  key={`${item.cat}-${item.title}-${idx}`}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  aria-label={`Select ${item.title}`}
                  style={{
                    left: `${4 + pos * 11.5}%`,
                    top: `${4 + pos * 4.5}%`,
                    transform: `scale(${1 - pos * 0.13})`,
                    transformOrigin: "top left",
                    zIndex: 40 - pos * 5,
                    opacity: Math.max(0.5, 1 - pos * 0.1),
                  }}
                  className={`absolute w-[56%] sm:w-[46%] md:w-[44%] aspect-[3/4] rounded-[2rem] border-4 border-white/95 overflow-hidden transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] cursor-pointer text-left group ${
                    isFront
                      ? "shadow-[0_30px_60px_rgba(15,23,42,0.22)]"
                      : "shadow-[0_18px_36px_rgba(15,23,42,0.14)] hover:brightness-105"
                  }`}
                >
                  <img
                    src={item.img}
                    alt={item.title}
                    className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  />
                  <div
                    className={`pointer-events-none absolute inset-0 bg-gradient-to-t ${item.overlay} transition-opacity duration-500 ${
                      isFront ? "opacity-55 group-hover:opacity-30" : "opacity-85"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Right: Editorial Spec Panel */}
          <div className="collection-reveal lg:col-span-5 flex flex-col justify-center pl-0 lg:pl-8">
            <span className="text-[11px] font-mono uppercase tracking-[0.25em] text-neutral-500 mb-3">
              {String(safeIdx + 1).padStart(2, "0")} / {activeItem.cat}
            </span>

            <h2 className="font-fmrg-serif text-3xl sm:text-4xl md:text-5xl text-[#111111] tracking-tight leading-[1.05] uppercase mb-5">
              {activeItem.title}
            </h2>

            <p className="font-fmrg-sans text-sm md:text-base text-neutral-600 leading-relaxed mb-8 max-w-md">
              {activeItem.desc}
            </p>

            {/* Clean Spec Rows */}
            <div className="border-t border-black/15 divide-y divide-black/10 text-xs mb-8 max-w-md">
              <div className="py-3 flex items-center justify-between">
                <span className="font-mono uppercase tracking-widest text-neutral-400">Fabric</span>
                <span className="font-medium text-[#111111]">{activeItem.fabric}</span>
              </div>
              <div className="py-3 flex items-center justify-between">
                <span className="font-mono uppercase tracking-widest text-neutral-400">Domain</span>
                <span className="font-medium text-[#111111]">{activeItem.domain}</span>
              </div>
              <div className="py-3 flex items-center justify-between">
                <span className="font-mono uppercase tracking-widest text-neutral-400">Finish</span>
                <span className="font-medium text-[#111111]">{activeItem.finish}</span>
              </div>
            </div>

            {/* Action + Stack Controls */}
            <div className="flex items-center justify-between max-w-md">
              <Link
                href={activeItem.href}
                className="px-6 py-2.5 rounded-full bg-[#111111] hover:bg-neutral-800 text-white text-[11px] font-mono uppercase tracking-[0.2em] transition-colors"
              >
                Explore {activeItem.cat} →
              </Link>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setActiveIdx((prev) => (prev - 1 + visibleProducts.length) % visibleProducts.length)
                  }
                  aria-label="Previous product"
                  className="w-9 h-9 rounded-full border border-black/20 hover:bg-[#111111] hover:text-white flex items-center justify-center text-sm transition-colors cursor-pointer"
                >
                  ←
                </button>
                <span className="text-[11px] font-mono text-neutral-500 px-1">
                  {String(safeIdx + 1).padStart(2, "0")} / {String(visibleProducts.length).padStart(2, "0")}
                </span>
                <button
                  type="button"
                  onClick={() => setActiveIdx((prev) => (prev + 1) % visibleProducts.length)}
                  aria-label="Next product"
                  className="w-9 h-9 rounded-full border border-black/20 hover:bg-[#111111] hover:text-white flex items-center justify-center text-sm transition-colors cursor-pointer"
                >
                  →
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Clickable All-Products Quick Selector Strip */}
        <div className="mt-14 pt-8 border-t border-black/10">
          <div className="flex items-center justify-between mb-4">
            <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-neutral-500">
              Jump to Any Product ({visibleProducts.length})
            </span>
            <Link
              href="/contact"
              className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#111111] hover:underline"
            >
              Request Custom Quote →
            </Link>
          </div>
          <div className="flex gap-3 overflow-x-auto pb-3">
            {visibleProducts.map((item, idx) => {
              const isSelected = idx === safeIdx;
              return (
                <button
                  key={`thumb-${item.cat}-${item.title}-${idx}`}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  className={`shrink-0 w-24 sm:w-28 rounded-2xl overflow-hidden border-2 transition-all cursor-pointer text-left bg-white ${
                    isSelected
                      ? "border-[#111111] shadow-lg scale-[1.03]"
                      : "border-white/80 opacity-75 hover:opacity-100"
                  }`}
                >
                  <div className="aspect-[3/4] w-full overflow-hidden">
                    <img
                      src={item.img}
                      alt={item.title}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <div className="px-2 py-1.5">
                    <span className="block text-[9px] font-mono uppercase tracking-wider text-neutral-400">
                      {String(idx + 1).padStart(2, "0")} · {item.cat}
                    </span>
                    <span className="block text-[10px] font-medium text-[#111111] truncate">
                      {item.title}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Moving Comments Marquee */}
      <section className="relative z-10 mt-14 pt-8 border-t border-black/10 overflow-hidden">
        <div className="moving-comments-track flex w-max gap-6">
          {[
            { quote: "Stitches hold crisp through 200+ school washes.", author: "St. Xavier's Academy" },
            { quote: "Our 14-hour ICU shifts feel noticeably lighter.", author: "Metro Care Hospital" },
            { quote: "Sharpest front-desk tailoring across our hotels.", author: "Grand Regency Suites" },
            { quote: "Exact brand color matching and zero shrinkage.", author: "Apex Tech Park" },
            { quote: "Stitches hold crisp through 200+ school washes.", author: "St. Xavier's Academy" },
            { quote: "Our 14-hour ICU shifts feel noticeably lighter.", author: "Metro Care Hospital" },
            { quote: "Sharpest front-desk tailoring across our hotels.", author: "Grand Regency Suites" },
            { quote: "Exact brand color matching and zero shrinkage.", author: "Apex Tech Park" },
          ].map((comment, idx) => (
            <div
              key={idx}
              className="shrink-0 flex items-center gap-3 px-5 py-3 rounded-full bg-white/80 backdrop-blur-md border border-black/10 shadow-xs"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
              <span className="font-fmrg-serif italic text-sm text-slate-800">
                "{comment.quote}"
              </span>
              <span className="text-[11px] font-mono uppercase tracking-wider text-slate-500">
                — {comment.author}
              </span>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
