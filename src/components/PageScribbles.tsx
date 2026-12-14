"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

export type ScribbleTheme =
  | "home"
  | "dressHero"
  | "school"
  | "healthcare"
  | "workwear"
  | "sports"
  | "about"
  | "contact";

function SchoolDoodles() {
  // Pink & Yellow children/toy monoline scribbles
  const pink = "#EC4899";
  const yellow = "#EAB308";
  const softPink = "#F472B6";

  return (
    <>
      {/* 1. Teddy Bear (Upper Left) */}
      <svg viewBox="0 0 160 170" className="absolute top-[5%] left-3 md:left-10 w-28 md:w-36 opacity-40 -rotate-6" fill="none">
        {/* Ears */}
        <circle cx="48" cy="42" r="14" stroke={pink} strokeWidth="2.4" />
        <circle cx="112" cy="42" r="14" stroke={pink} strokeWidth="2.4" />
        {/* Head */}
        <circle cx="80" cy="64" r="28" stroke={pink} strokeWidth="2.4" />
        {/* Eyes & Snout */}
        <circle cx="70" cy="58" r="2.2" fill={pink} />
        <circle cx="90" cy="58" r="2.2" fill={pink} />
        <ellipse cx="80" cy="70" rx="10" ry="7.5" stroke={pink} strokeWidth="2" />
        <path d="M76 68 Q80 72 84 68" stroke={pink} strokeWidth="2" strokeLinecap="round" />
        {/* Body & Arms */}
        <ellipse cx="80" cy="118" rx="30" ry="32" stroke={pink} strokeWidth="2.4" />
        <path d="M52 104 C32 98, 28 118, 46 124" stroke={pink} strokeWidth="2.4" strokeLinecap="round" />
        <path d="M108 104 C128 98, 132 118, 114 124" stroke={pink} strokeWidth="2.4" strokeLinecap="round" />
        {/* Feet */}
        <ellipse cx="62" cy="148" rx="11" ry="8" stroke={yellow} strokeWidth="2.2" />
        <ellipse cx="98" cy="148" rx="11" ry="8" stroke={yellow} strokeWidth="2.2" />
        {/* Looped accent */}
        <path d="M122 24 C138 20, 146 38, 134 44 C124 48, 122 34, 138 30" stroke={yellow} strokeWidth="2" strokeLinecap="round" />
      </svg>

      {/* 2. Paper Airplane & Loop Trail (Upper Right) */}
      <svg viewBox="0 0 180 140" className="absolute top-[16%] right-3 md:right-12 w-32 md:w-44 opacity-45 rotate-6" fill="none">
        <path d="M106 38 L162 22 L128 74 L116 54 Z" stroke={yellow} strokeWidth="2.4" strokeLinejoin="round" />
        <path d="M162 22 L116 54" stroke={yellow} strokeWidth="2" strokeLinecap="round" />
        <path d="M18 98 C46 108, 62 72, 46 66 C30 60, 26 88, 58 92 C82 95, 96 76, 108 62" stroke={softPink} strokeWidth="2.2" strokeLinecap="round" strokeDasharray="4 5" />
      </svg>

      {/* 3. Toy Building Blocks (Mid Left) */}
      <svg viewBox="0 0 160 150" className="absolute top-[36%] left-3 md:left-10 w-28 md:w-36 opacity-40 rotate-3" fill="none">
        <rect x="26" y="78" width="44" height="44" rx="4" stroke={yellow} strokeWidth="2.4" />
        <rect x="82" y="78" width="44" height="44" rx="4" stroke={pink} strokeWidth="2.4" />
        <rect x="54" y="34" width="44" height="44" rx="4" stroke={softPink} strokeWidth="2.4" />
        <text x="41" y="106" fill={yellow} fontSize="18" fontFamily="serif" fontStyle="italic">A</text>
        <text x="97" y="106" fill={pink} fontSize="18" fontFamily="serif" fontStyle="italic">B</text>
        <text x="69" y="62" fill={softPink} fontSize="18" fontFamily="serif" fontStyle="italic">C</text>
        <path d="M116 26 L120 34 L128 35 L122 41 L123 49 L116 45 L109 49 L110 41 L104 35 L112 34 Z" stroke={yellow} strokeWidth="2" strokeLinejoin="round" />
      </svg>

      {/* 4. Playful Kite & String (Mid Right) */}
      <svg viewBox="0 0 160 170" className="absolute top-[54%] right-4 md:right-12 w-28 md:w-36 opacity-40 -rotate-12" fill="none">
        <path d="M84 18 L124 58 L84 110 L44 58 Z" stroke={pink} strokeWidth="2.4" strokeLinejoin="round" />
        <path d="M84 18 L84 110 M44 58 L124 58" stroke={yellow} strokeWidth="1.8" strokeLinecap="round" />
        <path d="M84 110 C84 132, 62 128, 66 144 C70 158, 96 150, 92 164" stroke={pink} strokeWidth="2" strokeLinecap="round" />
        <circle cx="65" cy="134" r="3" stroke={yellow} strokeWidth="2" />
        <circle cx="88" cy="152" r="3" stroke={yellow} strokeWidth="2" />
      </svg>

      {/* 5. Looped Arrow & Pencil (Lower Left) */}
      <svg viewBox="0 0 170 140" className="absolute top-[74%] left-4 md:left-12 w-32 md:w-40 opacity-40 rotate-6" fill="none">
        <path d="M26 36 C56 26, 74 56, 56 64 C42 70, 38 48, 64 46 C96 44, 118 66, 134 92" stroke={pink} strokeWidth="2.4" strokeLinecap="round" />
        <path d="M122 88 L135 94 L138 80" stroke={pink} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M36 108 L92 108 L104 116 L92 124 L36 124 Z" stroke={yellow} strokeWidth="2.2" strokeLinejoin="round" />
        <path d="M46 108 L46 124" stroke={yellow} strokeWidth="2" />
      </svg>
    </>
  );
}

function HealthcareDoodles() {
  // Blue & Green hospital / ambulance monoline scribbles
  const green = "#10B981";
  const blue = "#0284C7";
  const teal = "#0D9488";

  return (
    <>
      {/* 1. Ambulance Scribble (Upper Left) */}
      <svg viewBox="0 0 180 130" className="absolute top-[6%] left-3 md:left-10 w-32 md:w-44 opacity-40 -rotate-3" fill="none">
        {/* Body */}
        <path d="M22 86 L22 44 C22 38, 26 34, 32 34 L108 34 L108 86 Z" stroke={teal} strokeWidth="2.4" strokeLinejoin="round" />
        <path d="M108 46 L138 46 L154 66 L154 86 L108 86" stroke={teal} strokeWidth="2.4" strokeLinejoin="round" />
        {/* Window & Siren */}
        <path d="M114 52 L134 52 L144 65 L114 65 Z" stroke={blue} strokeWidth="2" strokeLinejoin="round" />
        <rect x="86" y="24" width="14" height="10" rx="3" stroke={blue} strokeWidth="2.2" />
        {/* Medical Cross */}
        <path d="M58 50 V70 M48 60 H68" stroke={green} strokeWidth="3" strokeLinecap="round" />
        {/* Wheels */}
        <circle cx="52" cy="90" r="11" stroke={blue} strokeWidth="2.4" />
        <circle cx="128" cy="90" r="11" stroke={blue} strokeWidth="2.4" />
        {/* Speed lines */}
        <path d="M8 52 H16 M4 64 H15" stroke={green} strokeWidth="2" strokeLinecap="round" />
      </svg>

      {/* 2. Stethoscope & Looped Line (Upper Right) */}
      <svg viewBox="0 0 160 160" className="absolute top-[18%] right-4 md:right-12 w-28 md:w-36 opacity-40 rotate-6" fill="none">
        <path d="M44 28 C44 64, 96 64, 96 28" stroke={blue} strokeWidth="2.4" strokeLinecap="round" />
        <circle cx="44" cy="26" r="3" fill={blue} />
        <circle cx="96" cy="26" r="3" fill={blue} />
        <path d="M70 55 V92 C70 118, 122 118, 122 88" stroke={teal} strokeWidth="2.4" strokeLinecap="round" />
        <circle cx="122" cy="80" r="10" stroke={green} strokeWidth="2.4" />
        <circle cx="122" cy="80" r="4" stroke={green} strokeWidth="1.8" />
        <path d="M36 124 H48 M42 118 V130" stroke={green} strokeWidth="2.2" strokeLinecap="round" />
      </svg>

      {/* 3. Heartbeat Pulse & Looped Pointer (Mid Left) */}
      <svg viewBox="0 0 180 130" className="absolute top-[40%] left-3 md:left-10 w-32 md:w-44 opacity-40" fill="none">
        <path d="M16 62 H48 L60 32 L76 92 L92 44 L104 62 H148" stroke={green} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="152" cy="62" r="4" stroke={blue} strokeWidth="2.2" />
        <path d="M34 102 C58 84, 78 112, 66 118 C54 124, 52 100, 86 98" stroke={blue} strokeWidth="2" strokeLinecap="round" />
      </svg>

      {/* 4. Hospital Building & Cross (Mid Right) */}
      <svg viewBox="0 0 160 160" className="absolute top-[58%] right-4 md:right-12 w-28 md:w-36 opacity-40 -rotate-3" fill="none">
        <rect x="36" y="42" width="88" height="92" rx="4" stroke={blue} strokeWidth="2.4" />
        <path d="M80 56 V76 M70 66 H90" stroke={green} strokeWidth="3" strokeLinecap="round" />
        <rect x="52" y="92" width="16" height="16" rx="2" stroke={teal} strokeWidth="2" />
        <rect x="92" y="92" width="16" height="16" rx="2" stroke={teal} strokeWidth="2" />
        <path d="M68 134 V116 H92 V134" stroke={blue} strokeWidth="2.2" strokeLinejoin="round" />
        <path d="M22 134 H138" stroke={green} strokeWidth="2" strokeLinecap="round" />
      </svg>

      {/* 5. Medical Capsule & Looped Arrow (Lower Left) */}
      <svg viewBox="0 0 170 130" className="absolute top-[78%] left-4 md:left-12 w-32 md:w-40 opacity-40 rotate-6" fill="none">
        <rect x="34" y="44" width="64" height="28" rx="14" stroke={teal} strokeWidth="2.4" transform="rotate(-20 66 58)" />
        <path d="M60 44 L70 72" stroke={blue} strokeWidth="2.2" />
        <path d="M104 92 C118 76, 140 84, 132 96 C124 108, 114 94, 138 78 L150 70" stroke={green} strokeWidth="2.2" strokeLinecap="round" />
        <path d="M140 68 L152 69 L148 80" stroke={green} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </>
  );
}

function WorkwearDoodles() {
  // Orange & Amber industrial/tool monoline scribbles
  const orange = "#F97316";
  const amber = "#D97706";
  const warmOrange = "#EA580C";

  return (
    <>
      {/* 1. Spanner / Wrench (Upper Left) */}
      <svg viewBox="0 0 170 150" className="absolute top-[6%] left-3 md:left-10 w-32 md:w-40 opacity-40 -rotate-12" fill="none">
        <path d="M46 42 C34 48, 30 62, 38 74 C44 82, 56 84, 66 80 L118 132 C124 138, 134 138, 140 132 C146 126, 146 116, 140 110 L88 58 C92 48, 90 36, 82 30 C70 22, 56 26, 50 38 L66 48 L56 58 Z" stroke={orange} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M122 34 C138 30, 148 48, 136 54 C124 60, 122 44, 140 42" stroke={amber} strokeWidth="2" strokeLinecap="round" />
      </svg>

      {/* 2. Screwdriver & Gear (Upper Right) */}
      <svg viewBox="0 0 170 150" className="absolute top-[18%] right-4 md:right-12 w-32 md:w-40 opacity-40 rotate-12" fill="none">
        {/* Screwdriver */}
        <rect x="32" y="92" width="44" height="18" rx="6" stroke={orange} strokeWidth="2.4" transform="rotate(-35 54 101)" />
        <path d="M72 86 L124 50 L132 42 L136 48 L128 54" stroke={warmOrange} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        {/* Gear */}
        <circle cx="128" cy="112" r="14" stroke={amber} strokeWidth="2.4" />
        <circle cx="128" cy="112" r="5" stroke={amber} strokeWidth="2" />
        <path d="M128 92 V98 M128 126 V132 M108 112 H114 M142 112 H148" stroke={amber} strokeWidth="2.4" strokeLinecap="round" />
      </svg>

      {/* 3. Safety Hard Hat (Mid Left) */}
      <svg viewBox="0 0 170 140" className="absolute top-[38%] left-3 md:left-10 w-32 md:w-40 opacity-40 rotate-3" fill="none">
        <path d="M36 86 C36 52, 58 34, 86 34 C114 34, 136 52, 136 86" stroke={orange} strokeWidth="2.4" strokeLinecap="round" />
        <path d="M24 86 H148 C148 94, 140 98, 130 98 H42 C32 98, 24 94, 24 86 Z" stroke={orange} strokeWidth="2.4" strokeLinejoin="round" />
        <path d="M74 35 V66 M98 35 V66" stroke={amber} strokeWidth="2" strokeLinecap="round" />
        <path d="M38 118 C64 108, 82 126, 70 130 C58 134, 60 114, 96 114" stroke={warmOrange} strokeWidth="2" strokeLinecap="round" />
      </svg>

      {/* 4. Measuring Ruler / T-Square (Mid Right) */}
      <svg viewBox="0 0 160 160" className="absolute top-[56%] right-4 md:right-12 w-28 md:w-36 opacity-40 -rotate-6" fill="none">
        <rect x="44" y="28" width="28" height="104" rx="3" stroke={amber} strokeWidth="2.4" />
        <path d="M44 48 H56 M44 64 H52 M44 80 H56 M44 96 H52 M44 112 H56" stroke={orange} strokeWidth="2" strokeLinecap="round" />
        <path d="M92 52 L134 94 L92 136 Z" stroke={orange} strokeWidth="2.2" strokeLinejoin="round" />
        <path d="M102 82 L116 96 L102 110 Z" stroke={amber} strokeWidth="1.8" strokeLinejoin="round" />
      </svg>

      {/* 5. Looped Arrow & Bolt (Lower Left) */}
      <svg viewBox="0 0 170 130" className="absolute top-[78%] left-4 md:left-12 w-32 md:w-40 opacity-40" fill="none">
        <path d="M24 38 C52 24, 72 56, 54 64 C38 70, 36 44, 68 46 C96 48, 120 70, 134 96" stroke={orange} strokeWidth="2.4" strokeLinecap="round" />
        <path d="M122 92 L135 98 L138 84" stroke={orange} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        <polygon points="84,84 98,92 98,108 84,116 70,108 70,92" stroke={amber} strokeWidth="2.2" strokeLinejoin="round" />
        <circle cx="84" cy="100" r="5" stroke={amber} strokeWidth="2" />
      </svg>
    </>
  );
}

function SportsDoodles() {
  const blue = "#2563EB";
  const gold = "#D97706";

  return (
    <>
      <svg viewBox="0 0 160 150" className="absolute top-[8%] left-4 md:left-10 w-28 md:w-36 opacity-40 -rotate-6" fill="none">
        <path d="M52 34 H108 V68 C108 88, 94 100, 80 100 C66 100, 52 88, 52 68 Z" stroke={gold} strokeWidth="2.4" strokeLinejoin="round" />
        <path d="M52 44 C36 44, 36 68, 52 68 M108 44 C124 44, 124 68, 108 68" stroke={gold} strokeWidth="2.2" strokeLinecap="round" />
        <path d="M80 100 V122 M60 122 H100" stroke={blue} strokeWidth="2.4" strokeLinecap="round" />
      </svg>
      <svg viewBox="0 0 160 150" className="absolute top-[36%] right-4 md:right-10 w-28 md:w-36 opacity-40 rotate-6" fill="none">
        <circle cx="80" cy="80" r="34" stroke={blue} strokeWidth="2.4" />
        <polygon points="80,62 94,72 88,88 72,88 66,72" stroke={gold} strokeWidth="2" strokeLinejoin="round" />
        <path d="M80 46 V62 M94 72 L110 64 M88 88 L98 106 M72 88 L62 106 M66 72 L50 64" stroke={blue} strokeWidth="1.8" />
      </svg>
      <svg viewBox="0 0 170 130" className="absolute top-[68%] left-4 md:left-12 w-32 md:w-40 opacity-40" fill="none">
        <circle cx="84" cy="76" r="28" stroke={gold} strokeWidth="2.4" />
        <path d="M76 42 H92 M84 42 V48 M84 76 L98 62" stroke={blue} strokeWidth="2.4" strokeLinecap="round" />
      </svg>
    </>
  );
}

function DressHeroDoodles() {
  // Playful children-style dress & garment sketching scribbles
  const coral = "#F43F5E";
  const yellow = "#EAB308";
  const blue = "#3B82F6";
  const teal = "#10B981";

  return (
    <>
      {/* 0. Top-Center Measuring Tape & Bowtie Scribble */}
      <svg viewBox="0 0 240 110" className="scribble-svg absolute top-[3%] left-1/2 -translate-x-1/2 w-56 md:w-72 opacity-40" fill="none">
        <path d="M22 64 Q70 28 120 56 T218 46" stroke={yellow} strokeWidth="2.6" strokeLinecap="round" />
        <path d="M44 48 V56 M66 42 V50 M88 44 V52 M148 52 V60 M170 48 V56 M192 44 V52" stroke={coral} strokeWidth="2" strokeLinecap="round" />
        {/* Cute Bow / Tie */}
        <path d="M104 44 L120 56 L104 68 Z M136 44 L120 56 L136 68 Z" stroke={blue} strokeWidth="2.4" strokeLinejoin="round" />
        <circle cx="120" cy="56" r="4" stroke={coral} strokeWidth="2.2" />
      </svg>

      {/* 1. Hand-Drawn School Frock / Dress Sketch (Top Left) */}
      <svg viewBox="0 0 160 170" className="scribble-svg absolute top-[6%] left-[8%] w-36 md:w-52 opacity-40 -rotate-12" fill="none">
        <path d="M58 34 L70 28 Q80 38 90 28 L102 34 L112 58 L98 62 L116 134 Q80 144 44 134 L62 62 L48 58 Z" stroke={coral} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M62 74 H98 M72 96 V132 M88 96 V132" stroke={yellow} strokeWidth="2.2" strokeLinecap="round" />
        <path d="M70 28 Q80 42 90 28" stroke={coral} strokeWidth="2.2" strokeLinecap="round" />
      </svg>

      {/* 2. Collared Uniform Shirt Sketch (Top Right) */}
      <svg viewBox="0 0 160 160" className="scribble-svg absolute top-[8%] right-[8%] w-36 md:w-52 opacity-40 rotate-12" fill="none">
        <path d="M56 32 L70 26 L80 38 L90 26 L104 32 L128 54 L114 72 L104 64 V130 H56 V64 L46 72 L32 54 Z" stroke={blue} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M80 38 V130" stroke={blue} strokeWidth="2" />
        <circle cx="80" cy="56" r="2.2" fill={yellow} />
        <circle cx="80" cy="76" r="2.2" fill={yellow} />
        <circle cx="80" cy="96" r="2.2" fill={yellow} />
        <rect x="88" y="64" width="12" height="14" rx="2" stroke={teal} strokeWidth="2" />
      </svg>

      {/* 3. Hanger & Looped Thread Sketch (Mid Left) */}
      <svg viewBox="0 0 180 140" className="scribble-svg absolute top-[50%] left-[12%] w-40 md:w-56 opacity-35 -rotate-6" fill="none">
        <path d="M90 36 C90 24, 104 24, 104 34 C104 42, 90 44, 90 52 L28 84 H152 L90 52" stroke={yellow} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M36 106 C58 92, 74 118, 60 124 C46 130, 44 104, 82 108 C108 110, 128 96, 148 112" stroke={coral} strokeWidth="2.2" strokeLinecap="round" />
      </svg>

      {/* 4. Pleated Skirt Sketch (Mid Right) */}
      <svg viewBox="0 0 160 150" className="scribble-svg absolute top-[48%] right-[12%] w-36 md:w-52 opacity-35 rotate-6" fill="none">
        <rect x="52" y="34" width="56" height="14" rx="2" stroke={teal} strokeWidth="2.6" />
        <path d="M52 48 L34 118 Q80 128 126 118 L108 48" stroke={teal} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M66 48 L56 120 M80 48 V122 M94 48 L104 120" stroke={blue} strokeWidth="2" strokeLinecap="round" />
      </svg>

      {/* 5. Crayon Buttons & Needle Thread (Bottom Center) */}
      <svg viewBox="0 0 200 120" className="scribble-svg absolute bottom-[12%] left-1/2 -translate-x-1/2 w-52 md:w-64 opacity-35" fill="none">
        <circle cx="44" cy="56" r="14" stroke={coral} strokeWidth="2.4" />
        <circle cx="40" cy="52" r="2" fill={coral} />
        <circle cx="48" cy="52" r="2" fill={coral} />
        <circle cx="40" cy="60" r="2" fill={coral} />
        <circle cx="48" cy="60" r="2" fill={coral} />
        <path d="M76 58 Q104 34 128 58 T174 54" stroke={yellow} strokeWidth="2.4" strokeLinecap="round" />
        <circle cx="158" cy="84" r="10" stroke={blue} strokeWidth="2.4" />
      </svg>
    </>
  );
}

function AtelierDoodles() {
  // Tailoring & Uniform Atelier monoline scribbles (for Home, About, Contact)
  const navy = "#1E3A8A";
  const terracotta = "#CC5A3A";
  const gold = "#B48C36";

  return (
    <>
      {/* Tailor Scissors & Thread Loop */}
      <svg viewBox="0 0 170 150" className="absolute top-[10%] left-3 md:left-10 w-28 md:w-36 opacity-35 -rotate-12" fill="none">
        <circle cx="48" cy="108" r="13" stroke={terracotta} strokeWidth="2.2" />
        <circle cx="82" cy="116" r="13" stroke={terracotta} strokeWidth="2.2" />
        <path d="M56 96 L112 34 M72 104 L128 48" stroke={navy} strokeWidth="2.4" strokeLinecap="round" />
        <path d="M126 30 C142 22, 152 40, 140 46 C128 52, 126 36, 144 34" stroke={gold} strokeWidth="2" strokeLinecap="round" />
      </svg>

      {/* Spool & Looped Arrow */}
      <svg viewBox="0 0 170 140" className="absolute top-[48%] right-3 md:right-10 w-28 md:w-36 opacity-35 rotate-6" fill="none">
        <rect x="58" y="34" width="44" height="58" rx="3" stroke={navy} strokeWidth="2.2" />
        <path d="M52 34 H108 M52 92 H108 M58 48 H102 M58 62 H102 M58 76 H102" stroke={gold} strokeWidth="2" strokeLinecap="round" />
        <path d="M102 76 C128 76, 138 104, 118 112 C102 118, 98 96, 124 98 L148 112" stroke={terracotta} strokeWidth="2" strokeLinecap="round" />
      </svg>
    </>
  );
}

export default function PageScribbles({
  theme,
  className = "inset-0",
}: {
  theme: ScribbleTheme;
  className?: string;
}) {
  const scribbleRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const container = scribbleRef.current;
      if (!container) return;

      const svgs = container.querySelectorAll("svg");
      svgs.forEach((svg, sIdx) => {
        // Gentle continuous floating motion
        gsap.to(svg, {
          y: sIdx % 2 === 0 ? -10 : 10,
          rotation: sIdx % 2 === 0 ? "+=2.5" : "-=2.5",
          duration: 3.4 + (sIdx % 3) * 0.6,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });

        // Movie-like self-drawing stroke animation
        const strokes = svg.querySelectorAll<SVGGeometryElement>(
          "path, circle, rect, ellipse, polygon"
        );
        strokes.forEach((el, pIdx) => {
          if (typeof el.getTotalLength !== "function") return;
          const length = el.getTotalLength();
          if (!length || length < 10) return;

          gsap.set(el, {
            strokeDasharray: length,
            strokeDashoffset: length,
          });

          gsap.to(el, {
            strokeDashoffset: 0,
            duration: 2.0,
            delay: sIdx * 0.25 + pIdx * 0.12,
            ease: "power2.inOut",
            repeat: -1,
            yoyo: true,
            repeatDelay: 3.5,
          });
        });
      });
    },
    { scope: scribbleRef, dependencies: [theme] }
  );

  return (
    <div
      ref={scribbleRef}
      aria-hidden="true"
      className={`pointer-events-none absolute w-full h-full overflow-hidden z-[5] ${className}`}
    >
      {theme === "school" && <SchoolDoodles />}
      {theme === "healthcare" && <HealthcareDoodles />}
      {theme === "workwear" && <WorkwearDoodles />}
      {theme === "sports" && <SportsDoodles />}
      {theme === "dressHero" && <DressHeroDoodles />}
      {(theme === "home" || theme === "about" || theme === "contact") && <AtelierDoodles />}
    </div>
  );
}
