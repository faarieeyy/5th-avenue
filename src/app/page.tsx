"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Link from "next/link";
import { useLenis } from "@studio-freight/react-lenis";
import PageScribbles from "@/components/PageScribbles";

gsap.registerPlugin(ScrollTrigger);

export default function Home() {
  const container = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const orbitStageRef = useRef<HTMLDivElement>(null);
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [activeArrivalIdx, setActiveArrivalIdx] = useState<number>(0);
  const [selectedHeroPhoto, setSelectedHeroPhoto] = useState<{ title: string; img: string; cat: string } | null>(null);
  const lenis = useLenis();

  const handleSkipHero = () => {
    const target = document.getElementById("studio-hero");
    if (lenis && target) {
      lenis.scrollTo(target, { duration: 1.2 });
    } else if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    } else {
      window.scrollTo({ top: window.innerHeight * 15.5, behavior: "smooth" });
    }
  };

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  useGSAP(
    () => {
      // 1. Hero Video Scrubbing (886 WebP Frames)
      const setupScroll = () => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const context = canvas.getContext("2d");
        if (!context) return;

        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;

        const frameCount = 886;
        const currentFrame = (index: number) =>
          `/hero-frames/frame_${(index + 1).toString().padStart(4, "0")}.webp`;

        const images: HTMLImageElement[] = [];
        const seq = { frame: 0 };

        for (let i = 0; i < frameCount; i++) {
          const img = new Image();
          img.src = currentFrame(i);
          images.push(img);
        }

        function render() {
          if (!context || !canvas) return;
          const img = images[seq.frame];
          if (!img || !img.complete || img.width === 0) return;

          context.clearRect(0, 0, canvas.width, canvas.height);

          const hRatio = canvas.width / img.width;
          const vRatio = canvas.height / img.height;
          const ratio = Math.max(hRatio, vRatio);
          const centerShift_x = (canvas.width - img.width * ratio) / 2;
          const centerShift_y = (canvas.height - img.height * ratio) / 2;

          context.drawImage(
            img,
            0,
            0,
            img.width,
            img.height,
            centerShift_x,
            centerShift_y,
            img.width * ratio,
            img.height * ratio
          );
        }

        if (images[0].complete) {
          render();
        } else {
          images[0].onload = render;
        }

        const handleResize = () => {
          if (!canvas) return;
          canvas.width = window.innerWidth;
          canvas.height = window.innerHeight;
          render();
        };
        window.addEventListener("resize", handleResize);

        gsap.set(".hero-text", { y: 50, opacity: 0 });
        gsap.set(".hero-statement", { y: 24, opacity: 0 });
        gsap.set(".hero-bottom-blend", { opacity: 0 });

        const scrubTl = gsap.timeline({
          scrollTrigger: {
            trigger: ".hero-section",
            start: "top top",
            end: "+=1500%",
            pin: true,
            scrub: 0.5,
          },
        });

        scrubTl.to(
          seq,
          {
            frame: frameCount - 1,
            snap: "frame",
            ease: "none",
            duration: 0.88,
            onUpdate: render,
          },
          0
        );

        scrubTl.to(
          canvas,
          {
            opacity: 0.18,
            ease: "power2.inOut",
            duration: 0.1,
          },
          0.85
        );

        scrubTl.to(
          ".hero-text",
          {
            y: 0,
            opacity: 1,
            ease: "power2.out",
            duration: 0.1,
          },
          0.86
        );

        scrubTl.to(
          ".hero-statement",
          {
            y: 0,
            opacity: 0.9,
            ease: "power2.out",
            duration: 0.09,
          },
          0.91
        );

        scrubTl.to(
          ".hero-skip-btn",
          {
            opacity: 0,
            pointerEvents: "none",
            duration: 0.06,
          },
          0.84
        );

        scrubTl.to(
          ".hero-bottom-blend",
          {
            opacity: 1,
            ease: "power2.out",
            duration: 0.1,
          },
          0.88
        );
      };

      setupScroll();

      // 2. Subtle section & staggered card entrance animations
      gsap.utils.toArray(".ref-reveal").forEach((el: any) => {
        gsap.fromTo(
          el,
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: {
              trigger: el,
              start: "top 86%",
            },
          }
        );
      });

      gsap.utils.toArray(".ref-card-grid").forEach((grid: any) => {
        const items = grid.querySelectorAll(".ref-card-item");
        if (!items.length) return;
        gsap.fromTo(
          items,
          { y: 36, scale: 0.96, opacity: 0 },
          {
            y: 0,
            scale: 1,
            opacity: 1,
            duration: 0.75,
            stagger: 0.1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: grid,
              start: "top 84%",
            },
          }
        );
      });

      // 3. Continuous Diagonal 3D Cylinder Carousel
      const stage = orbitStageRef.current;
      const cards = gsap.utils.toArray<HTMLElement>(".orbit-photo-card");
      const total = cards.length;
      const orbitState = { angle: 0 };

      // Organic vertical offsets + diagonal orbital tilt
      const yOffsets = [-70, 55, -35, 80, -55, 30, -65, 65, -25, 75];

      const updateOrbit = () => {
        if (!stage || !total) return;
        const w = stage.clientWidth;
        const h = stage.clientHeight;
        const rx = Math.min(w * 0.41, 560);
        const ryDiagonal = Math.min(h * 0.16, 110);

        cards.forEach((card, idx) => {
          const a = orbitState.angle + (idx / total) * Math.PI * 2;
          const x = Math.sin(a) * rx;
          const z = Math.cos(a); // -1 = back, +1 = front
          // Diagonal 3D ring tilt: sweeps diagonally across the stage
          const y = yOffsets[idx % yOffsets.length] - Math.sin(a) * ryDiagonal;

          const isFront = z >= 0;
          const scale = isFront ? 0.88 + z * 0.18 : 0.68 + (z + 1) * 0.2;
          const opacity = isFront ? 0.88 + z * 0.12 : 0.4 + (z + 1) * 0.4;
          const blurPx = isFront ? 0 : Math.abs(z) * 3.2;

          gsap.set(card, {
            x,
            y,
            scale,
            opacity,
            zIndex: isFront ? 20 : 5,
            filter: `blur(${blurPx.toFixed(1)}px)`,
          });
        });
      };

      updateOrbit();
      gsap.to(orbitState, {
        angle: Math.PI * 2,
        duration: 28,
        repeat: -1,
        ease: "none",
        onUpdate: updateOrbit,
      });
    },
    { scope: container }
  );

  return (
    <main ref={container} className="bg-white text-[#111111] overflow-hidden">
      {/* 1. HERO SCROLL ANIMATION (886 WebP Frames -> 5TH AVENUE Reveal) */}
      <section className="hero-section relative h-screen w-full flex items-center justify-center overflow-hidden z-0 bg-[var(--color-fmrg-bg)]">
        <div className="hero-media absolute inset-0 z-0 w-full h-full overflow-hidden bg-[var(--color-fmrg-bg)]">
          <canvas ref={canvasRef} className="absolute top-0 left-0 w-full h-full"></canvas>
        </div>

        <div className="absolute inset-0 flex items-center justify-center z-10 mix-blend-difference text-white pointer-events-none">
          <h1 className="hero-text font-fmrg-serif text-[12vw] md:text-[10vw] leading-none tracking-tight">
            5TH AVENUE
          </h1>
        </div>

        <div className="absolute top-[63%] md:top-[65%] left-0 w-full flex flex-col items-center justify-center z-20 pointer-events-none">
          <div className="hero-statement text-center px-8 md:px-12 max-w-4xl opacity-0">
            <h2 className="font-fmrg-serif text-xl sm:text-2xl md:text-3xl text-[#171717] opacity-90 tracking-wide font-normal leading-relaxed italic">
              Premium uniforms designed for comfort, discipline, and everyday performance.
            </h2>
          </div>
        </div>

        {/* Soft Bottom Blend into Studio Hero (only appears after scroll animation completes) */}
        <div className="hero-bottom-blend pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-b from-transparent to-[#ECEAE6]/90 z-10 opacity-0" />

        {/* Centered Small Skip Button */}
        <button
          type="button"
          onClick={handleSkipHero}
          aria-label="Skip scroll animation"
          className="hero-skip-btn absolute bottom-6 left-1/2 -translate-x-1/2 z-30 px-4 py-1.5 rounded-full bg-black/55 hover:bg-black/80 backdrop-blur-md border border-white/25 text-white text-[10px] font-mono uppercase tracking-[0.22em] transition-colors cursor-pointer shadow-md"
        >
          Skip ↓
        </button>
      </section>

      {/* 2. ORBITING COLLAGE HERO SECTION (Reference Video Style with Available Uniform Pictures) */}
      <section
        id="studio-hero"
        className="relative bg-[#F6F5F1] overflow-hidden min-h-[92vh] flex items-center justify-center py-24 md:py-32 px-6"
      >
        {/* Playful Dress-Related Children-Style Background Scribbles */}
        <PageScribbles theme="dressHero" className="inset-0 z-0" />
        {/* Orbiting / Rotating 3D Photo Ring */}
        <div
          ref={orbitStageRef}
          className="absolute inset-0 max-w-[96rem] mx-auto flex items-center justify-center"
        >
          {[
            {
              title: "Primary Flared Skirt & Shirt",
              cat: "School Uniforms",
              img: "/images/products/primary_girl_skirt_uniform.jpeg",
            },
            {
              title: "Navy Executive Corporate Suite",
              cat: "Work Wear",
              img: "/images/work/work_10.jpeg",
            },
            {
              title: "Consultant Doctor Lab Coat",
              cat: "Healthcare",
              img: "/images/products/medical_doctor_full_coat_male.jpeg",
            },
            {
              title: "Quad-House Chevron Sports Kit",
              cat: "Sports Wear",
              img: "/images/products/sports_house_quad_chevron.jpeg",
            },
            {
              title: "Sky-Blue Striped Formals",
              cat: "Work Wear",
              img: "/images/work/work_01.jpeg",
            },
            {
              title: "Black Hospitality Waistcoat",
              cat: "Work Wear",
              img: "/images/work/work_06.jpeg",
            },
            {
              title: "Cobalt V-Neck Scrubs",
              cat: "Healthcare",
              img: "/images/products/medical_royal_blue_scrub_set.jpeg",
            },
            {
              title: "High-Vis Safety Workwear",
              cat: "Work Wear",
              img: "/images/work/work_04.jpeg",
            },
            {
              title: "Kindergarten Pinafore",
              cat: "School Uniforms",
              img: "/images/products/kindergarten_girl_pinafore.jpeg",
            },
            {
              title: "Girls Field Hockey Kit",
              cat: "Sports Wear",
              img: "/images/products/sports_hockey_chevron_girls.jpeg",
            },
          ].map((card) => (
            <button
              key={card.title}
              type="button"
              onClick={() => setSelectedHeroPhoto(card)}
              aria-label={`Preview ${card.title}`}
              className="orbit-photo-card pointer-events-auto absolute w-28 sm:w-36 md:w-44 aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl border-2 border-white/95 bg-white cursor-pointer hover:brightness-105 transition-[filter] duration-300"
            >
              <img
                src={card.img}
                alt={card.title}
                className="w-full h-full object-cover object-top"
              />
            </button>
          ))}
        </div>

        {/* Center Typography (mix-blend-difference on z-30 directly blends with #F6F5F1 bg and orbiting photos) */}
        <div className="relative text-center max-w-2xl mx-auto pointer-events-none">
          <div className="relative z-[30] mix-blend-difference text-white">
            <h2 className="font-fmrg-sans font-bold text-5xl sm:text-6xl md:text-7xl leading-[0.95] tracking-tight mb-4">
              Beyond
              <br />
              the uniform
            </h2>
            <p className="font-fmrg-sans text-xs sm:text-sm text-white/90 max-w-sm mx-auto leading-relaxed mb-6">
              Tailored precision, breathable fabrics, and cohesive identity across schools, healthcare, and corporate teams.
            </p>
          </div>
          <div className="relative z-[35] pointer-events-auto inline-flex items-center gap-3">
            <Link
              href="/all-collections"
              className="px-6 py-2.5 rounded-full bg-[#111111] hover:bg-neutral-800 text-white text-[11px] font-mono uppercase tracking-[0.2em] transition-colors shadow-md"
            >
              All Collections →
            </Link>
          </div>
        </div>

        {/* Sculptural Curved Bottom Transition into Soft Pastel */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 leading-none z-20">
          <svg
            viewBox="0 0 1440 80"
            preserveAspectRatio="none"
            className="w-full h-10 md:h-16 block"
          >
            <path
              d="M0,15 C380,85 1060,85 1440,15 L1440,80 L0,80 Z"
              fill="#EEF2F7"
            />
          </svg>
        </div>
      </section>

      {/* Enlarged Photo Lightbox Modal (When clicking any orbiting hero photo) */}
      {selectedHeroPhoto && (
        <div
          onClick={() => setSelectedHeroPhoto(null)}
          className="fixed inset-0 z-[200] bg-black/55 backdrop-blur-md flex items-center justify-center p-4 sm:p-8 cursor-pointer animate-[fadeIn_0.25s_ease-out]"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-3xl w-full bg-[#F6F5F1] rounded-3xl overflow-hidden shadow-[0_32px_80px_rgba(0,0,0,0.35)] border border-black/10 p-4 sm:p-6 cursor-default"
          >
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-mono uppercase tracking-widest text-neutral-500">
                  {selectedHeroPhoto.cat}
                </span>
                <span className="text-neutral-300">•</span>
                <h3 className="font-fmrg-serif text-base sm:text-lg text-[#111111]">
                  {selectedHeroPhoto.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedHeroPhoto(null)}
                aria-label="Close preview"
                className="w-8 h-8 rounded-full bg-white hover:bg-neutral-200 text-[#111111] flex items-center justify-center text-sm shadow-xs cursor-pointer"
              >
                ✕
              </button>
            </div>
            <div className="aspect-[4/3] sm:aspect-[16/11] w-full rounded-2xl overflow-hidden bg-white">
              <img
                src={selectedHeroPhoto.img}
                alt={selectedHeroPhoto.title}
                className="w-full h-full object-contain"
              />
            </div>
          </div>
        </div>
      )}

      {/* 3. OUR PRODUCTS (Clean Minimal 5-Arch Stepped Showcase on Soft Pastel) */}
      <section className="bg-gradient-to-b from-[#EEF2F7] via-[#F2EEF6] to-[#F3EFEA] pt-14 md:pt-20 pb-10 md:pb-14 px-4 sm:px-6 md:px-10 overflow-hidden">
        <div className="ref-reveal max-w-6xl mx-auto">
          <div className="text-center max-w-xl mx-auto mb-10 md:mb-12">
            <h2 className="font-fmrg-sans font-bold text-2xl sm:text-3xl tracking-tight uppercase text-[#111111] mb-2">
              OUR PRODUCTS
            </h2>
            <p className="text-xs md:text-sm text-neutral-500 mb-6">
              Tailored uniform systems crafted for every institutional sector
            </p>
            <Link
              href="/all-collections"
              className="inline-flex items-center gap-3 pl-5 pr-2 py-1.5 rounded-full border border-black/15 bg-white hover:bg-[#111111] text-[#111111] hover:text-white text-xs font-medium transition-colors"
            >
              <span>All Collections</span>
              <span className="w-7 h-7 rounded-full bg-[#111111] text-white flex items-center justify-center text-xs">
                →
              </span>
            </Link>
          </div>

          <div className="ref-card-grid grid grid-cols-3 md:grid-cols-5 items-end gap-3 sm:gap-4 md:gap-5">
            {[
              {
                title: "SCHOOL",
                img: "/images/products/primary_girl_skirt_uniform.jpeg",
                href: "/school-uniforms",
                heightClass: "hidden md:block h-[250px] lg:h-[280px]",
              },
              {
                title: "HEALTHCARE",
                img: "/images/products/medical_doctor_full_coat_male.jpeg",
                href: "/healthcare-uniforms",
                heightClass: "h-[240px] sm:h-[310px] md:h-[340px] lg:h-[365px]",
              },
              {
                title: "WORK WEAR",
                img: "/images/work/work_01.jpeg",
                href: "/work-wear",
                heightClass: "h-[300px] sm:h-[380px] md:h-[420px] lg:h-[455px]",
              },
              {
                title: "SPORTS",
                img: "/images/products/sports_house_quad_chevron.jpeg",
                href: "/sports-wear",
                heightClass: "h-[240px] sm:h-[310px] md:h-[340px] lg:h-[365px]",
              },
              {
                title: "CATALOG",
                img: "/images/work/work_06.jpeg",
                href: "/all-collections",
                heightClass: "hidden md:block h-[250px] lg:h-[280px]",
              },
            ].map((item) => (
              <Link
                key={item.title}
                href={item.href}
                className={`ref-card-item group relative ${item.heightClass} w-full rounded-t-full rounded-b-none overflow-hidden bg-[#E5E2DD] shadow-sm hover:shadow-xl transition-all duration-500`}
              >
                <img
                  src={item.img}
                  alt={item.title}
                  className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent" />
                <div className="absolute inset-x-2 bottom-4 text-center">
                  <span className="font-fmrg-sans font-semibold text-xs sm:text-sm tracking-wider uppercase text-white">
                    {item.title}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. NEW ARRIVALS (Expanding Flex Accordion Cards on Soft Pastel) */}
      <section className="bg-gradient-to-b from-[#F3EFEA] via-[#ECF3F0] to-[#F4F3F1] py-10 md:py-16 px-6 md:px-10">
        <div className="ref-reveal max-w-6xl mx-auto">
          <div className="text-center mb-8 md:mb-10">
            <h2 className="font-fmrg-sans font-bold text-2xl sm:text-3xl tracking-tight uppercase text-[#111111] mb-2">
              NEW ARRIVALS
            </h2>
            <p className="text-xs md:text-sm text-neutral-500">
              Timeless pieces crafted with premium fabrics
            </p>
          </div>

          <div className="flex flex-col md:flex-row gap-3 sm:gap-4 h-auto md:h-[460px] w-full">
            {[
              {
                title: "Cobalt V-Neck Scrubs",
                subtitle: "4-way stretch antimicrobial clinical wear",
                img: "/images/products/medical_royal_blue_scrub_set.jpeg",
                href: "/healthcare-uniforms",
                iconColor: "text-teal-600",
                icon: (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 4v16m8-8H4"
                  />
                ),
              },
              {
                title: "High-Vis Safety Workwear",
                subtitle: "360° reflective industrial work uniform",
                img: "/images/work/work_04.jpeg",
                href: "/work-wear",
                iconColor: "text-orange-500",
                icon: (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 10V3L4 14h7v7l9-11h-7z"
                  />
                ),
              },
              {
                title: "Kindergarten Pinafore",
                subtitle: "Hypoallergenic combed cotton comfort",
                img: "/images/products/kindergarten_girl_pinafore.jpeg",
                href: "/school-uniforms",
                iconColor: "text-pink-500",
                icon: (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 3l2.4 5.2 5.6.8-4 3.9.9 5.6L12 15.8l-4.9 2.7.9-5.6-4-3.9 5.6-.8L12 3z"
                  />
                ),
              },
              {
                title: "Turf Soccer Performance",
                subtitle: "Aerocool raglan jersey & flex track pants",
                img: "/images/sports/sport_05.jpeg",
                href: "/sports-wear",
                iconColor: "text-emerald-600",
                icon: (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"
                  />
                ),
              },
              {
                title: "Black Hospitality Waistcoat",
                subtitle: "Tailored 4-button front-desk ensemble",
                img: "/images/work/work_06.jpeg",
                href: "/work-wear",
                iconColor: "text-sky-600",
                icon: (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 13l4 4L19 7"
                  />
                ),
              },
            ].map((item, idx) => {
              const isExpanded = activeArrivalIdx === idx;
              return (
                <div
                  key={item.title}
                  onClick={() => setActiveArrivalIdx(idx)}
                  onMouseEnter={() => setActiveArrivalIdx(idx)}
                  className={`relative overflow-hidden cursor-pointer transition-all duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] bg-[#E5E2DD] ${isExpanded
                    ? "h-[360px] md:h-full md:flex-[5] rounded-[2rem] shadow-xl"
                    : "h-[72px] md:h-full md:flex-[0.65] md:min-w-[64px] rounded-full hover:brightness-95"
                    }`}
                >
                  <img
                    src={item.img}
                    alt={item.title}
                    className={`w-full h-full object-cover object-top transition-transform duration-700 ${isExpanded ? "scale-100" : "scale-110"
                      }`}
                  />

                  {/* Gradient overlay for expanded legibility */}
                  <div
                    className={`absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent transition-opacity duration-500 ${isExpanded ? "opacity-100" : "opacity-35"
                      }`}
                  />

                  {/* Bottom Bar: Circular Icon Badge + Title/Subtitle when expanded */}
                  <div
                    className={`absolute bottom-4 left-4 right-4 flex items-center gap-3.5 transition-all duration-500 ${isExpanded ? "justify-start" : "justify-center md:left-0 md:right-0"
                      }`}
                  >
                    <span
                      className={`w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-md shrink-0 ${item.iconColor}`}
                    >
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        className="w-4 h-4"
                      >
                        {item.icon}
                      </svg>
                    </span>

                    {isExpanded && (
                      <div className="flex-1 flex items-center justify-between gap-4 min-w-0 text-white">
                        <div className="min-w-0">
                          <h3 className="font-fmrg-sans font-bold text-base sm:text-lg leading-tight truncate">
                            {item.title}
                          </h3>
                          <p className="text-xs text-white/80 truncate mt-0.5">
                            {item.subtitle}
                          </p>
                        </div>
                        <Link
                          href={item.href}
                          onClick={(e) => e.stopPropagation()}
                          className="shrink-0 px-4 py-1.5 rounded-full bg-white/20 hover:bg-white text-white hover:text-[#111111] backdrop-blur-md border border-white/30 text-[10px] font-mono uppercase tracking-widest transition-colors"
                        >
                          View →
                        </Link>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. DESIGNED FOR EVERY SECTOR (Split Editorial Banner) */}
      <section className="mt-8 bg-gradient-to-r from-[#F4F3F1] via-[#FAF9F7] to-[#EAE8E4] overflow-hidden">
        <div className="ref-reveal max-w-6xl mx-auto px-6 md:px-10 grid grid-cols-1 md:grid-cols-12 items-center gap-8 min-h-[54vh]">
          {/* Left Copy */}
          <div className="md:col-span-6 py-14 md:py-20 flex flex-col items-start">
            <h2 className="font-fmrg-sans font-bold text-3xl sm:text-4xl md:text-5xl leading-[1.06] tracking-tight uppercase text-[#111111] mb-4">
              DESIGNED FOR
              <br />
              EVERY SECTOR
            </h2>
            <p className="font-fmrg-sans text-sm md:text-base text-neutral-600 mb-7">
              Comfort meets modern institutional aesthetic
            </p>
            <Link
              href="/all-collections"
              className="px-6 py-2.5 border border-[#111111] hover:bg-[#111111] text-[#111111] hover:text-white text-[10px] font-mono uppercase tracking-[0.2em] transition-colors"
            >
              EXPLORE COLLECTION
            </Link>
          </div>

          {/* Right Group Uniform Photo */}
          <div className="md:col-span-6 h-[42vh] md:h-[58vh] w-full overflow-hidden">
            <img
              src="/images/work/work_10.jpeg"
              alt="Designed for every sector"
              className="w-full h-full object-cover object-top"
            />
          </div>
        </div>
      </section>

      {/* 6. JOIN OUR NEWSLETTER */}
      <section className="bg-[#EBE9E5] py-14 md:py-16 px-6 md:px-10 border-t border-black/5">
        <div className="ref-reveal max-w-6xl mx-auto">
          <h3 className="font-fmrg-sans font-bold text-base md:text-lg uppercase tracking-tight text-[#111111] mb-1">
            JOIN OUR NEWSLETTER
          </h3>
          <p className="text-xs md:text-sm text-neutral-600 mb-5">
            Get updates on arrivals and institutional offers
          </p>

          <form onSubmit={handleSubscribe} className="flex max-w-md">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="flex-1 bg-transparent border border-[#111111] px-4 py-2.5 text-xs md:text-sm text-[#111111] placeholder:text-neutral-500 focus:outline-none"
            />
            <button
              type="submit"
              className="px-6 py-2.5 bg-[#111111] hover:bg-neutral-800 text-white text-[10px] font-mono uppercase tracking-[0.2em] transition-colors cursor-pointer shrink-0"
            >
              SUBSCRIBE
            </button>
          </form>

          {subscribed && (
            <p className="text-xs text-emerald-700 mt-3 font-medium">
              Thank you for subscribing. Our atelier team will keep you updated.
            </p>
          )}
        </div>
      </section>
    </main>
  );
}
