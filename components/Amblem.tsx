"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

/*
  Amblem heroja po WHP #Main-Emblem (thewarehouseproject.com, početna, 13.12.2026).
  Geometrija prepisana iz njihovog SVG-a (viewBox 880):
  - spoljni prsten r≈394, debljina 7.15, prekid gore i dole; preko prekida stubići 7.15×44.23
  - unutrašnji prsten r≈272, debljina 7.15, četiri luka (prekidi na 87–93°, 129–151°, 267–274°, 309–328°);
    levo i desno stubići 31.22×7.15
  - spoljni tekst: bold sans po krugu (osnova r≈312, visina slova ≈35), kreće sa ≈247° i ide celim obimom
  - rimski datumi u unutrašnjem prstenu gore desno (≈5°–70°, osnova r≈208)
  - Step-01: nišan u centru (krug r16 + četiri crtice 6×17) koji se pojavi pa razleti
  Ulaz = njihov gsap timeline (main.js) prepisan 1:1, skraćen na 3.5 s kao kod njih (l.duration(3.5)).
  PAŽNJA: WHP piše ease velikim slovom ("expo.In", "power4.In", "power3.Out", "power4.Out"). GSAP ta imena
  ne prepoznaje (gsap.parseEase vraća undefined) pa kod njih zapravo radi podrazumevani power1.out — zato je
  ovde power1.out. Sa pravim expo.in amblem ostaje nevidljiv skoro do kraja (Pavle: „mnogo se sporo pojavljuje“).
  Naš sadržaj: logo 20/44 u centru, naš tekst i godine (2009 osnivanje → 2026).
*/

const C = 440;
// tačka na krugu: ugao u stepenima, 0 = gore, raste u smeru kazaljke
function p(r: number, deg: number) {
  const a = (deg * Math.PI) / 180;
  return `${(C + r * Math.sin(a)).toFixed(2)} ${(C - r * Math.cos(a)).toFixed(2)}`;
}
function luk(r: number, od: number, doo: number) {
  const raspon = (((doo - od) % 360) + 360) % 360;
  return `M ${p(r, od)} A ${r} ${r} 0 ${raspon > 180 ? 1 : 0} 1 ${p(r, doo)}`;
}
function krug(r: number, od: number) {
  return `M ${p(r, od)} A ${r} ${r} 0 1 1 ${p(r, od + 180)} A ${r} ${r} 0 1 1 ${p(r, od)}`;
}

const TEKST = "20/44 UNDERGROUND • SAVAMALA, BEOGRAD • MUZIKA JE UVEK ISPRED SVEGA • ";
const DATUMI = "MMIX — MMXXVI";

export default function Amblem({
  className = "",
  dugme,
}: {
  className?: string;
  dugme?: React.ReactNode;
}) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const q = gsap.utils.selector(el);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      gsap.set([q("svg"), q("[data-dugme]")], { opacity: 1 });
      gsap.set(q("[data-step]"), { opacity: 0 });
      return;
    }
    const ctx = gsap.context(() => {
      const o = { transformOrigin: "center center" };
      const l = gsap.timeline();
      l.from(q("[data-rt=c]"), { ...o, duration: 0.5, scale: 1.1, opacity: 0, ease: "power3.inOut" }, 0)
        .from(q("[data-rt=b]"), { ...o, duration: 0.5, y: 30, opacity: 0, ease: "power3.inOut" }, 0.25)
        .from(q("[data-rt=t]"), { ...o, duration: 0.5, y: -30, opacity: 0, ease: "power3.inOut" }, 0.25)
        .from(q("[data-rt=l]"), { ...o, duration: 0.5, x: -30, opacity: 0, ease: "power3.inOut" }, 0.25)
        .from(q("[data-rt=r]"), { ...o, duration: 0.5, x: 30, opacity: 0, ease: "power3.inOut" }, 0.25)
        .from(q("[data-step]"), { ...o, duration: 1, scale: 1.2, rotate: 90, ease: "power3.inOut" }, 0.5)
        .to(q("[data-rt=c]"), { ...o, duration: 0.5, scale: 1.8, opacity: 0, ease: "power3.inOut" }, 1)
        .to(q("[data-rt=b]"), { ...o, duration: 0.5, y: 300, opacity: 0, ease: "power3.inOut" }, 1)
        .to(q("[data-rt=t]"), { ...o, duration: 0.5, y: -300, opacity: 0, ease: "power3.inOut" }, 1)
        .to(q("[data-rt=l]"), { ...o, duration: 0.5, x: -300, opacity: 0, ease: "power3.inOut" }, 1)
        .to(q("[data-rt=r]"), { ...o, duration: 0.5, x: 300, opacity: 0, ease: "power3.inOut" }, 1)
        .from(q("[data-g=tekst]"), { ...o, duration: 2.5, rotate: 45, scale: 0.99, opacity: 0, ease: "power1.out" }, 1.5)
        .from(q("[data-g=datumi]"), { ...o, duration: 1.75, rotate: -5, opacity: 0, ease: "power1.out" }, 2.5)
        .from(q("[data-g=logo]"), { duration: 1.5, x: 5, opacity: 0, ease: "power1.out" }, 2.5)
        .to(q("svg"), { ...o, duration: 4.5, scale: 0.95, opacity: 1, ease: "power1.out" }, 0)
        .from(q("[data-g=ubar]"), { ...o, duration: 1.75, rotate: 90, opacity: 0, ease: "power1.out" }, 1.25)
        .from(q("[data-g=sbar]"), { ...o, duration: 1.5, rotate: -180, opacity: 0, ease: "power1.out" }, 1.5)
        .from(q("[data-g=uprsten]"), { ...o, duration: 1.5, rotate: -90, opacity: 0, ease: "power1.out" }, 1.5)
        .from(q("[data-g=sprsten]"), { ...o, duration: 1.75, scale: 1.05, opacity: 0, ease: "power1.out" }, 1.25)
        .to(q("svg"), { duration: 0.05, opacity: 0 }, 4.55)
        .to(q("svg"), { duration: 0.05, opacity: 1 }, 4.6)
        .to(q("svg"), { duration: 0.05, opacity: 0 }, 4.65)
        .to(q("svg"), { duration: 0.05, opacity: 1, scale: 0.96 }, 4.7)
        .to(q("[data-dugme]"), { duration: 1, opacity: 1, y: -10, ease: "power1.out" }, 4.5);
      l.duration(3.5);
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={root} className={`flex w-full flex-col items-center ${className}`}>
      {/* .logo-container: max-width 460, 1:1 */}
      <div className="aspect-square w-full max-w-[460px]">
        <svg
          viewBox="0 0 880 880"
          className="block h-auto w-full fill-bone text-bone opacity-0"
          role="img"
          aria-label="Amblem 20/44"
        >
          <defs>
            <path id="amblem-tekst" d={krug(312, 247)} />
            <path id="amblem-datumi" d={luk(208, 5, 88)} />
          </defs>

          <g data-g="sprsten" fill="none" stroke="currentColor" strokeWidth="7.15">
            <path d={luk(394, 2.3, 177.7)} />
            <path d={luk(394, 182.3, 357.7)} />
          </g>
          <g data-g="sbar">
            <rect x="436.42" y="22.63" width="7.15" height="44.23" />
            <rect x="436.42" y="811.47" width="7.15" height="44.23" />
          </g>

          <g data-g="datumi">
            <text fontSize="29" fontWeight="800" letterSpacing="1" style={{ fontFamily: "var(--font-archivo)" }}>
              <textPath href="#amblem-datumi">{DATUMI}</textPath>
            </text>
          </g>

          <g data-g="uprsten" fill="none" stroke="currentColor" strokeWidth="7.15">
            <path d={luk(272.2, 327.8, 86.5)} />
            <path d={luk(272.2, 93.2, 129)} />
            <path d={luk(272.2, 150.8, 266.5)} />
            <path d={luk(272.2, 273.5, 308.5)} />
          </g>
          <g data-g="ubar">
            <rect x="696.53" y="436.43" width="31.22" height="7.15" />
            <rect x="151.73" y="436.43" width="31.22" height="7.15" />
          </g>

          <g data-g="tekst">
            <text
              fontSize="46"
              fontWeight="800"
              style={{ fontFamily: "var(--font-archivo)" }}
            >
              <textPath href="#amblem-tekst" textLength={(2 * Math.PI * 312 - 8).toFixed(0)} lengthAdjust="spacing">
                {TEKST}
              </textPath>
            </text>
          </g>

          {/* centar: naš logo umesto WHP glava */}
          <g data-g="logo">
            <image href="/images/logo.png" x="250" y="250" width="380" height="380" />
          </g>

          {/* Step-01: nišan koji se razleti (kod njih #Step-01, fill #fff) */}
          <g data-step>
            <g data-rt="c">
              <path d="M440,456c-8.82,0-16-7.18-16-16s7.18-16,16-16,16,7.18,16,16-7.18,16-16,16ZM440,429c-6.62,0-11,4.38-11,11s4.38,11,11,11,11-4.38,11-11-4.38-11-11-11Z" />
            </g>
            <rect data-rt="l" x="400" y="437" width="17" height="6" />
            <rect data-rt="t" x="437" y="400" width="6" height="17" />
            <rect data-rt="r" x="463" y="437" width="17" height="6" />
            <rect data-rt="b" x="437" y="463" width="6" height="17" />
          </g>
        </svg>
      </div>
      {/* .stage-wrap .button-links: margin-top 10, dugme margin 5, ulazi poslednje (opacity 0 → 1, y −10) */}
      {dugme && (
        <div data-dugme className="mt-2.5 flex justify-center opacity-0 [&>*]:m-[5px]">
          {dugme}
        </div>
      )}
    </div>
  );
}
