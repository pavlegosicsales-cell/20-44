"use client";

import { useState } from "react";
import { ArrowUpRight } from "@/components/icons";
import { SectionalTitle } from "@/components/whp";
import type { Pitanje } from "@/data/pitanja";

/*
  Česta pitanja po WHP /information „Most frequently asked“ (Pavle 08.12.2026: „faq ovako da izgleda“):
  - red: veliko pitanje verzalom, isprekidana linija ispod, krug sa „+“ desno
  - hover: pitanje, krug i linija žuti (linija puna, 1px)
  - otvoreno: žuto pitanje, pun žuti krug sa „−“, debela žuta linija (4px), odgovor ispod sa tačkama
  Otvaranje je CSS grid 0fr → 1fr (glatko, bez merenja visine). Krug je izuzetak od „sharp“ kao
  strelice karusela i krugovi mreža.
*/
export default function CestaPitanja({ pitanja }: { pitanja: Pitanje[] }) {
  const [otvoreno, setOtvoreno] = useState<number | null>(null);

  return (
    <section aria-labelledby="cesta-pitanja" className="relative z-10 mx-auto max-w-[1600px] px-5 pb-24 md:px-[30px] md:pb-32 lg:pl-[12.5%]">
      <div id="cesta-pitanja" data-reveal="whp" className="mb-10 md:mb-14">
        <SectionalTitle jak="Najčešća" slab="pitanja" />
      </div>

      <ul className="lg:ml-[12.5%]">
        {pitanja.map((p, i) => {
          const open = otvoreno === i;
          const id = `pitanje-${i}`;
          return (
            <li key={p.pitanje}>
              <h3>
                <button
                  type="button"
                  id={`${id}-dugme`}
                  aria-expanded={open}
                  aria-controls={`${id}-odgovor`}
                  onClick={() => setOtvoreno(open ? null : i)}
                  className={`group relative flex w-full items-center justify-between gap-6 py-6 text-left md:py-7 md:pl-[30px] ${
                    open ? "text-accent" : "text-bone hover:text-accent"
                  }`}
                >
                  <span
                    className="font-medium uppercase leading-[1.05] tracking-tighter transition-colors duration-300"
                    style={{ fontSize: "clamp(1.25rem, 2.2vw, 2rem)" }}
                  >
                    {p.pitanje}
                  </span>
                  <span
                    aria-hidden="true"
                    className={`relative h-[34px] w-[34px] shrink-0 rounded-full border-2 transition-colors duration-300 ${
                      open ? "border-accent bg-accent text-ink" : "border-current"
                    }`}
                  >
                    <span className="absolute left-1/2 top-1/2 h-0.5 w-3.5 -translate-x-1/2 -translate-y-1/2 bg-current" />
                    <span
                      className={`absolute left-1/2 top-1/2 h-3.5 w-0.5 -translate-x-1/2 -translate-y-1/2 bg-current transition-transform duration-300 ${
                        open ? "scale-y-0" : ""
                      }`}
                    />
                  </span>
                  {/* Linija: isprekidana → puna žuta na hover → debela žuta kad je otvoreno */}
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-px opacity-40"
                    style={{ backgroundImage: "repeating-linear-gradient(to right, var(--color-bone) 0 5px, transparent 5px 9px)" }}
                  />
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 bottom-0 bg-accent transition-[height,opacity] duration-300 ${
                      open ? "h-1 opacity-100" : "h-px opacity-0 group-hover:opacity-100"
                    }`}
                  />
                </button>
              </h3>
              <div
                id={`${id}-odgovor`}
                role="region"
                aria-labelledby={`${id}-dugme`}
                className={`grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.33,1,0.68,1)] ${
                  open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                }`}
              >
                <div className="overflow-hidden" inert={!open}>
                  <div className="max-w-3xl space-y-4 py-8 font-bold leading-snug md:py-10 md:pl-[30px]">
                    {p.tekst?.map((t) => <p key={t}>{t}</p>)}
                    {p.lista && (
                      <ul className="space-y-2.5 pl-5">
                        {p.lista.map((s) => (
                          <li key={s} className="relative pl-6">
                            <span aria-hidden="true" className="absolute left-0 top-[0.5em] h-1.5 w-1.5 rounded-full bg-bone" />
                            {s}
                          </li>
                        ))}
                      </ul>
                    )}
                    {p.posle?.map((t) => <p key={t}>{t}</p>)}
                    {p.link && (
                      <a
                        href={p.link.href}
                        {...(p.link.spolja ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                        className="inline-flex items-center gap-2 border-b border-accent pb-1 font-mono text-xs uppercase tracking-widest text-accent transition-opacity hover:opacity-70"
                      >
                        {p.link.naziv}
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
