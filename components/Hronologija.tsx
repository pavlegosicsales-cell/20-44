"use client";

import { useEffect, useRef, useState } from "react";
import { Crosshair } from "@/components/whp";

/*
  Hronologija sa linijom koja se puni na skrol (Pavle 08.12.2026: „kao u B-Steelu / Kimmiy hotelu,
  samo u našem fazonu“). Princip iz Kimmiy hotela (.ch-line-fill): scaleY(--lf), gde je --lf
  udeo liste iznad oznake na 60 % visine ekrana. Naš fazon: isprekidana staza (.dash-v), žuta
  linija sa oštrim kvadratnim vrhom, WHP nišani kao čvorovi; stavka koju linija još nije
  stigla je ugašena, kad je stigne nišan požuti a godina dobije punu boju.
*/
export default function Hronologija({ stavke }: { stavke: readonly { kad: string; sta: string }[] }) {
  const list = useRef<HTMLOListElement>(null);
  const fill = useRef<HTMLSpanElement>(null);
  const [upaljeno, setUpaljeno] = useState(0);

  useEffect(() => {
    const ol = list.current;
    if (!ol) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const mark = window.innerHeight * 0.6;
      const r = ol.getBoundingClientRect();
      const lf = Math.max(0, Math.min(1, (mark - r.top) / r.height));
      fill.current?.style.setProperty("--lf", lf.toFixed(4));
      // Čvor je upaljen kad linija pređe njegov nišan (24px ispod vrha stavke).
      const items = Array.from(ol.children) as HTMLElement[];
      setUpaljeno(items.filter((li) => li.getBoundingClientRect().top + 24 < mark).length);
    };
    const on = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
    };
  }, []);

  return (
    <div className="relative mt-8 px-5 md:px-[30px]">
      {/* Staza i punjenje: od prvog nišana do dna liste */}
      <span aria-hidden="true" className="dash-v absolute bottom-0 left-5 top-6 w-px md:left-[30px]" />
      <span aria-hidden="true" className="absolute bottom-0 left-5 top-6 w-px md:left-[30px]">
        <span
          ref={fill}
          className="absolute inset-0 origin-top bg-accent [transform:scaleY(var(--lf,0))]"
        />
      </span>

      <ol ref={list} className="relative">
        {stavke.map((h, i) => {
          const on = i < upaljeno;
          const poslednja = i === stavke.length - 1;
          return (
            <li key={h.kad} className="relative border-t border-line py-6 pl-8 md:pl-10">
              <Crosshair
                className={`absolute -left-2.5 top-[14px] transition-colors duration-500 ${on ? "!text-accent" : ""}`}
              />
              <div className={`transition-opacity duration-500 ${on ? "opacity-100" : "opacity-35"}`}>
                <p className="font-mono text-xs uppercase tracking-widest text-smoke">{String(i + 1).padStart(2, "0")}</p>
                <div className="mt-2">
                  <p
                    className={`font-black uppercase leading-none tracking-tighter ${poslednja ? "text-accent" : "text-tex"}`}
                    style={{ fontSize: "clamp(2.2rem, 4.2vw, 3.9rem)" }}
                  >
                    {h.kad}
                  </p>
                </div>
                <p className="mt-2 max-w-md font-bold uppercase leading-snug">{h.sta}</p>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
