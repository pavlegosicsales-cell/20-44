"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { site } from "@/data/site";
import { stranaLinkovi } from "@/data/lokali";
import { InstagramIcon, FacebookIcon } from "@/components/icons";

/*
  Nav po WHP-u: logo levo, obrubljeno dugme + "Meni" sa ikonicom od tačkica desno.
  Meni je žuti panel zdesna (500px, na telefonu ceo ekran minus 75px) preko zatamnjenja;
  stavke ulaze redom (375ms + 50ms po stavci), hatch linija raste ispod liste.
  Animacije su u globals.css (.menu-open ...).
*/

/* WHP menu-animatics: 8 tačaka oko centra nestaje redom, centar izraste u "+", pa se okrene u "X". */
function MenuDots({ open }: { open: boolean }) {
  const ring = [
    [17, 17], [28, 17], [39, 17],
    [17, 28], [39, 28],
    [17, 39], [28, 39], [39, 39],
  ];
  const t = "transition-transform duration-200 ease-[cubic-bezier(0.72,0,0.19,1)] [transform-box:fill-box] [transform-origin:center]";
  return (
    <svg viewBox="0 0 60 60" className="block h-full w-full" aria-hidden="true">
      {ring.map(([x, y], i) => (
        <rect
          key={i}
          x={x}
          y={y}
          width="4"
          height="4"
          fill="currentColor"
          className={`${t} transition-[transform,opacity]`}
          style={{
            transform: open ? "scale(0.25)" : "none",
            opacity: open ? 0 : 1,
            transitionDelay: `${(open ? i : 7 - i) * 25}ms`,
          }}
        />
      ))}
      <g
        className="transition-transform duration-200 [transform-origin:30px_30px]"
        style={{ transform: open ? "rotate(45deg)" : "none", transitionDelay: open ? "380ms" : "0ms" }}
      >
        <rect x="28" y="28" width="4" height="4" fill="currentColor" className={t}
          style={{ transform: open ? "scaleX(6.5)" : "none", transitionDelay: open ? "200ms" : "150ms" }} />
        <rect x="28" y="28" width="4" height="4" fill="currentColor" className={t}
          style={{ transform: open ? "scaleY(6.5)" : "none", transitionDelay: open ? "200ms" : "150ms" }} />
      </g>
    </svg>
  );
}

// Strane lokala su podstavke ispod „Lokali" (Pavle 02.12.: ravna lista od 8 stavki je delovala nabudženo)
const menuStavke = site.nav.map((n) => ({ ...n, pod: n.naziv === "Lokali" ? stranaLinkovi : [] }));
// redni broj za kašnjenje animacije: glavne stavke i podstavke jedna za drugom
const redosled = menuStavke.flatMap((n) => [n.href, ...n.pod.map((p) => p.href)]);

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Nav dobija pozadinu/blur kad se skroluje sa vrha (WHP body.off-top, prag 30px).
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Zaključaj skrol dok je meni otvoren; Esc zatvara.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div className={open ? "menu-open" : ""}>
      {/* WHP header (izmereno 13.12.2026): bar 90px (telefon 70), logo 65px od leve ivice 20 (telefon 45/10),
          „head-link" = bordered-link 2px u akcent boji, 16px bold sans, padding 15/20 (telefon 12.8px, 12/15),
          „Meni" bold sans 16px + tačkice 60×60 uz desnu ivicu. Na skrol (>30px) bar dobija tamnu pozadinu 0.95. */}
      {/* dok je meni otvoren header ide iznad panela (z-70), da se vidi „Zatvori ×" */}
      <header className={`fixed inset-x-0 top-0 ${open ? "z-[80]" : "z-50"}`}>
        <div
          aria-hidden="true"
          className={`tex-noise pointer-events-none absolute inset-0 bg-ink transition-opacity duration-700 ${
            scrolled && !open ? "opacity-95" : "opacity-0"
          }`}
        />
        <nav className="relative flex h-[70px] items-center justify-end pr-[105px] md:h-[90px] md:pr-[140px]">
          <a
            href="/#top"
            className="absolute left-2.5 top-0 flex h-[70px] w-[45px] select-none items-center md:left-5 md:h-[90px] md:w-[65px]"
            aria-label="20/44 — početna"
          >
            <Image src="/images/logo.png" alt="20/44" width={160} height={160} priority className="h-auto w-full" />
          </a>

          <a
            href="/#lokali"
            className={`relative z-[1] inline-block border-2 border-accent px-[15px] py-3 text-[0.8rem] font-extrabold uppercase leading-none text-accent transition-[background-color,color,opacity] duration-300 hover:bg-accent hover:text-ink md:px-5 md:py-[15px] md:text-base ${
              open ? "pointer-events-none opacity-0" : ""
            }`}
          >
            Prostor
          </a>

          {/* Dugme ostaje iznad panela; na žutom postaje tamno */}
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            className={`absolute right-0 top-[5px] z-[80] flex h-[60px] items-center pl-2.5 pr-[52px] text-[0.72rem] font-extrabold uppercase leading-none transition-colors duration-300 md:right-2.5 md:top-[15px] md:pr-[55px] md:text-base ${
              open ? "text-ink" : "text-bone hover:text-accent"
            }`}
            aria-expanded={open}
            aria-controls="menu-panel"
            aria-label={open ? "Zatvori meni" : "Otvori meni"}
          >
            {open ? "Zatvori" : "Meni"}
            <span className="absolute right-0 top-0 h-[60px] w-[60px]">
              <MenuDots open={open} />
            </span>
          </button>
        </nav>
        {/* tanka linija ispod nava (WHP) */}
        <div className={`relative h-px w-full bg-line transition-opacity duration-300 ${open ? "opacity-0" : ""}`} />
      </header>

      {/* Zatamnjenje ispod panela — klik zatvara */}
      <div
        onClick={() => setOpen(false)}
        aria-hidden="true"
        className={`fixed inset-0 z-[60] bg-ink/80 transition-opacity duration-500 ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />

      {/* Panel zdesna */}
      <div
        id="menu-panel"
        inert={!open}
        className={`menu-panel tex-noise fixed right-0 top-0 z-[70] flex h-dvh w-[calc(100%-75px)] flex-col bg-accent px-[30px] pb-6 pt-36 text-ink md:px-10 md:pt-[200px] transition-transform duration-500 ease-[cubic-bezier(0.72,0,0.19,1)] sm:w-[500px] ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* WHP gornji detalji menija (Pavle 13.12.2026): isprekidana linija u visini dna nava, nišan ispod
            „Zatvori ×" i vertikala koja iz njega silazi; iza svega ogromna bleda slova kao na WHP panelu. */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -right-6 top-24 select-none font-black uppercase leading-[0.8] tracking-tighter text-ink/[0.06]" style={{ fontSize: "18rem" }}>
            20<br />44
          </div>
        </div>
        <div aria-hidden="true" className="pointer-events-none absolute left-[18px] right-[30px] top-[70px] md:left-[25px] md:right-[40px] md:top-[90px]">
          <span className="menu-hatch absolute inset-x-0 top-0 h-px [background-image:repeating-linear-gradient(to_right,var(--color-ink)_0_6px,transparent_6px_9px)]" />
          <span className="absolute -right-[9px] -top-[9px] h-[19px] w-[19px] rounded-full border-[1.5px] border-ink" />
          <span className="absolute -right-[13px] top-0 h-px w-[27px] bg-ink" />
          <span className="absolute -top-[13px] right-0 h-[73px] w-px bg-ink" />
        </div>

        <nav aria-label="Glavni meni" className="relative">
          <ul className="space-y-2.5">
            {menuStavke.map((item, i) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="menu-item group inline-flex items-baseline gap-3 font-black uppercase leading-[1.05] tracking-tighter decoration-ink decoration-dotted decoration-1 underline-offset-4 transition-transform duration-300 hover:translate-x-[5px] hover:underline"
                  style={{ fontSize: "clamp(1.9rem, 3.4vw, 2.5rem)", animationDelay: `${375 + redosled.indexOf(item.href) * 50}ms` }}
                >
                  <span className="font-mono text-xs font-normal tracking-widest opacity-50">0{i + 1}</span>
                  {item.naziv}
                </a>
                {item.pod.length > 0 && (
                  <ul className="ml-[1.85rem] mt-1.5 space-y-1 border-l-2 border-ink/25 pl-4">
                    {item.pod.map((p) => (
                      <li key={p.href} className="menu-item" style={{ animationDelay: `${375 + redosled.indexOf(p.href) * 50}ms` }}>
                        <a
                          href={p.href}
                          onClick={() => setOpen(false)}
                          className="inline-block text-[1.05rem] font-bold uppercase leading-tight tracking-tight decoration-ink decoration-dotted decoration-1 underline-offset-4 transition-transform duration-300 hover:translate-x-[5px] hover:underline md:text-[1.2rem]"
                        >
                          {p.naziv}
                        </a>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
          <div className="menu-hatch hatch-ink mt-7 h-5" aria-hidden="true" />
        </nav>

        <ul className="mt-8 flex gap-2">
          {site.socials.map((s, i) => (
            <li key={s.naziv} className="menu-item" style={{ animationDelay: `${700 + i * 50}ms` }}>
              <a
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.naziv}
                className="flex h-[38px] w-[38px] items-center justify-center rounded-full border-2 border-ink font-mono text-[10px] font-bold transition-transform duration-300 hover:-translate-y-[5px]"
              >
                {s.naziv === "Instagram" ? (
                  <InstagramIcon className="h-4 w-4" />
                ) : s.naziv === "Facebook" ? (
                  <FacebookIcon className="h-4 w-4" />
                ) : (
                  s.naziv
                )}
              </a>
            </li>
          ))}
        </ul>

        <p className="mt-auto font-mono text-xs uppercase tracking-widest">
          {site.adresa.ulica} · {site.adresa.deo}
        </p>
      </div>
    </div>
  );
}
