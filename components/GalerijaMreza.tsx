"use client";

import Image from "next/image";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { fotke, filteri, type Fotka } from "@/data/galerija";
import { StrelicaKrug } from "@/components/whp";

/*
  /galerija: filteri po lokalima + mreža u kolonama (masonry) + pregled preko celog ekrana.
  - Filter se pamti u adresi (?lokal=basta), pa strane lokala mogu da linkuju pravo na svoje fotke.
  - Traka filtera je lepljiva ispod nava; na telefonu se skroluje vodoravno.
  - Pregled: strelice (okrugle, WHP izuzetak), ←/→/Esc, prevlačenje prstom, brojač, naziv lokala.
*/

const SVE = "sve";
const nazivLokala = Object.fromEntries(filteri.map((f) => [f.kljuc, f.naziv]));
const broj = (n: number) => String(n).padStart(2, "0");

export default function GalerijaMreza() {
  // da li je traka filtera zalepljena ispod nava (straža iznad nje izašla iz ekrana)
  const straza = useRef<HTMLDivElement>(null);
  const [zalepljen, setZalepljen] = useState(false);
  useEffect(() => {
    const el = straza.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setZalepljen(!e.isIntersecting && e.boundingClientRect.top < 120), {
      rootMargin: "-91px 0px 0px 0px",
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const [filter, setFilter] = useState(SVE);
  const [otvorena, setOtvorena] = useState<number | null>(null);
  const okidac = useRef<HTMLElement | null>(null);
  const zatvori = useRef<HTMLButtonElement>(null);
  const dodir = useRef<number | null>(null);

  // početni filter iz adrese (bez useSearchParams, da strana ostane statička)
  useEffect(() => {
    const l = new URLSearchParams(window.location.search).get("lokal");
    if (l && filteri.some((f) => f.kljuc === l)) setFilter(l);
  }, []);

  const izaberi = (k: string) => {
    setFilter(k);
    const url = new URL(window.location.href);
    if (k === SVE) url.searchParams.delete("lokal");
    else url.searchParams.set("lokal", k);
    window.history.replaceState(null, "", url);
  };

  const prikaz: Fotka[] = useMemo(() => (filter === SVE ? fotke : fotke.filter((f) => f.lokal === filter)), [filter]);

  const pomeri = useCallback(
    (d: number) => setOtvorena((i) => (i === null ? i : (i + d + prikaz.length) % prikaz.length)),
    [prikaz.length],
  );

  const zatvoriPregled = useCallback(() => {
    setOtvorena(null);
    okidac.current?.focus();
  }, []);

  // tastatura + zaključan skrol dok je pregled otvoren
  useEffect(() => {
    if (otvorena === null) return;
    const html = document.documentElement;
    const pre = html.style.overflow;
    html.style.overflow = "hidden";
    zatvori.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") zatvoriPregled();
      else if (e.key === "ArrowRight") pomeri(1);
      else if (e.key === "ArrowLeft") pomeri(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      html.style.overflow = pre;
      window.removeEventListener("keydown", onKey);
    };
  }, [otvorena === null, pomeri, zatvoriPregled]); // eslint-disable-line react-hooks/exhaustive-deps

  const trenutna = otvorena !== null ? prikaz[otvorena] : null;

  return (
    <>
      {/* Filteri = WHP .event-jump-nav (calendar, 13.12.2026): lepi se ispod nava, traka sa kosim šrafurama
          i zrnom, zaobljeni tamni dugmići (0.9em, visina 40), okruglo dugme „na vrh" na početku.
          Kad se zalepi, traka posvetli (rgba 216,229,229 → 0.4), kao na WHP-u. */}
      <div ref={straza} aria-hidden="true" className="h-px" />
      <div className="sticky top-[70px] z-30 md:top-[90px]">
        <div className={`relative transition-colors duration-[900ms] ${zalepljen ? "bg-[rgba(216,229,229,0.28)]" : "bg-transparent"}`}>
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-0 z-[1] transition-opacity duration-[900ms] [background-image:repeating-linear-gradient(115deg,rgba(216,229,229,0.16)_0_2px,transparent_2px_9px)] ${
              zalepljen ? "opacity-60" : "opacity-100"
            }`}
          />
          <div
            role="toolbar"
            aria-label="Filter po lokalima"
            className="no-scrollbar relative z-[2] mx-auto flex max-w-[1600px] items-center overflow-x-auto py-2.5 pl-[calc(12.5%-17px)] md:py-5 md:pl-[30px] lg:flex-wrap lg:gap-y-2.5 lg:overflow-visible lg:pr-[30px]"
          >
            <a
              href="#top"
              aria-label="Nazad na vrh"
              className="mr-2.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[rgba(10,11,11,0.8)] text-bone transition-colors duration-300 hover:bg-[rgba(10,11,11,0.95)] hover:text-accent md:mr-5 md:h-10 md:w-10"
            >
              <svg viewBox="0 0 20 20" className="h-5 w-5" aria-hidden="true">
                <path d="M10 17V4M5 9l5-5 5 5" fill="none" stroke="currentColor" strokeWidth="1.5" />
              </svg>
            </a>
            {[{ kljuc: SVE, naziv: "Sve" }, ...filteri].map((f) => {
              const on = filter === f.kljuc;
              const n = f.kljuc === SVE ? fotke.length : fotke.filter((x) => x.lokal === f.kljuc).length;
              return (
                <button
                  key={f.kljuc}
                  type="button"
                  aria-pressed={on}
                  onClick={() => izaberi(f.kljuc)}
                  className={`mr-[5px] inline-flex shrink-0 items-center gap-2 rounded-[40px] px-[15px] text-[0.8rem] font-extrabold uppercase leading-9 transition-colors duration-300 md:mr-2.5 md:px-5 md:text-[0.9rem] md:leading-10 ${
                    on ? "bg-accent text-ink" : "bg-[rgba(10,11,11,0.8)] text-[#D8E5E5] hover:bg-[rgba(10,11,11,0.95)] hover:text-accent"
                  }`}
                >
                  {f.naziv}
                  <span className={`font-mono text-[10px] font-normal ${on ? "text-ink/70" : "text-smoke"}`}>{broj(n)}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Mreža — ključ na filteru ponovo pokreće ulaznu animaciju */}
      <div key={filter} className="mx-auto max-w-[1600px] px-5 pb-10 pt-6 md:px-[30px] md:pt-8">
        <p className="mb-5 font-mono text-xs uppercase tracking-widest text-smoke" aria-live="polite">
          {filter === SVE ? "Sve fotografije" : nazivLokala[filter]} · {broj(prikaz.length)}
        </p>
        <ul className="columns-1 gap-2.5 sm:columns-2 lg:columns-3 2xl:columns-4">
          {prikaz.map((f, i) => (
            <li key={f.src} className="gal-in mb-2.5 break-inside-avoid" style={{ animationDelay: `${Math.min(i, 10) * 45}ms` }}>
              <button
                type="button"
                onClick={(e) => {
                  okidac.current = e.currentTarget;
                  setOtvorena(i);
                }}
                className="group relative block w-full overflow-hidden bg-panel"
                style={{ aspectRatio: `${f.w} / ${f.h}` }}
                aria-label={`Otvori fotografiju: ${f.alt}`}
              >
                <Image
                  src={f.src}
                  alt={f.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1536px) 33vw, 25vw"
                  className="object-cover transition-[scale,filter] duration-700 group-hover:scale-[1.03]"
                />
                {/* WHP .caption: tamna traka sa nazivom lokala */}
                <span className="absolute bottom-0 left-0 translate-y-full bg-ink/80 px-5 py-2 text-left font-mono text-[10px] uppercase tracking-widest text-bone transition-transform duration-300 group-hover:translate-y-0 group-focus-visible:translate-y-0">
                  {nazivLokala[f.lokal]}
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* Pregled preko celog ekrana — portal u body, da ga nav (z-50) i slojevi strane ne prekriju */}
      {trenutna && otvorena !== null && createPortal(
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Fotografija ${otvorena + 1} od ${prikaz.length}`}
          className="fixed inset-0 z-[200] flex flex-col bg-ink/95 backdrop-blur-sm"
          onTouchStart={(e) => (dodir.current = e.touches[0].clientX)}
          onTouchEnd={(e) => {
            if (dodir.current === null) return;
            const dx = e.changedTouches[0].clientX - dodir.current;
            if (Math.abs(dx) > 50) pomeri(dx < 0 ? 1 : -1);
            dodir.current = null;
          }}
        >
          <div className="flex items-center justify-between border-b border-line px-5 py-3 md:px-[30px]">
            <p className="font-mono text-xs uppercase tracking-widest text-smoke">
              <span className="text-accent">{broj(otvorena + 1)}</span> / {broj(prikaz.length)} · {nazivLokala[trenutna.lokal]}
            </p>
            <button
              ref={zatvori}
              type="button"
              onClick={zatvoriPregled}
              className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-bone transition-colors hover:text-accent"
            >
              Zatvori
              <span aria-hidden="true" className="text-lg leading-none">×</span>
            </button>
          </div>

          <div className="relative flex-1" onClick={(e) => e.target === e.currentTarget && zatvoriPregled()}>
            <Image
              key={trenutna.src}
              src={trenutna.src}
              alt={trenutna.alt}
              fill
              sizes="100vw"
              className="gal-in pointer-events-none object-contain p-3 md:p-8"
            />
            {prikaz.length > 1 && (
              <>
                <StrelicaPregleda smer={-1} onClick={() => pomeri(-1)} />
                <StrelicaPregleda smer={1} onClick={() => pomeri(1)} />
              </>
            )}
          </div>

          <p className="border-t border-line px-5 py-3 text-sm font-medium text-bone/80 md:px-[30px]">{trenutna.alt}</p>
        </div>,
        document.body,
      )}
    </>
  );
}

function StrelicaPregleda({ smer, onClick }: { smer: 1 | -1; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={smer === 1 ? "Sledeća fotografija" : "Prethodna fotografija"}
      className={`absolute top-1/2 block h-12 w-12 -translate-y-1/2 rounded-full bg-ink/60 text-accent transition-colors duration-300 hover:bg-accent hover:text-ink max-sm:top-auto max-sm:bottom-4 max-sm:translate-y-0 ${
        smer === 1 ? "right-4 md:right-8" : "left-4 md:left-8"
      }`}
    >
      <StrelicaKrug nazad={smer === -1} className="h-full w-full" />
    </button>
  );
}
