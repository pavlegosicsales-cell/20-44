import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import BgLetters from "@/components/BgLetters";
import PageHero from "@/components/PageHero";
import KontaktForma from "@/components/KontaktForma";
import CestaPitanja from "@/components/CestaPitanja";
import { pitanja } from "@/data/pitanja";
import { ArrowUpRight, InstagramIcon, FacebookIcon } from "@/components/icons";
import { site } from "@/data/site";
import { opservatorijum } from "@/data/opservatorijum";

export const metadata: Metadata = {
  title: "Kontakt — 20/44 | Karađorđeva 44, Savamala",
  description: "Rezervacije, proslave, booking i press. Piši nam ili pozovi: 20/44, Karađorđeva 44, Beograd.",
  openGraph: {
    title: "Kontakt — 20/44",
    description: "Rezervacije, proslave, booking i press.",
    type: "website",
    images: ["/images/galerija/kuca-tabla-ponton.jpg"],
  },
};

const blok = "border-t border-line pt-5";
const oznaka = "mb-3 font-mono text-xs uppercase tracking-widest text-smoke";

export default function KontaktPage() {
  return (
    <>
      <Nav />
      <main id="top" className="relative overflow-x-clip">
        <BgLetters>
          {[0, 1, 2, 3].map((i) => (
            <span key={i} className="text-[24vw] font-black uppercase leading-[0.8] tracking-tighter">
              Kontakt
            </span>
          ))}
        </BgLetters>

        <PageHero prefix="Kontakt" naslov="Vidimo se u Savamali." dekor="Piši nam" />

        <div className="relative z-10 mx-auto grid max-w-[1600px] gap-16 px-5 pb-24 pt-6 md:px-[30px] md:pb-32 lg:grid-cols-[minmax(0,1fr)_minmax(0,22rem)] lg:gap-20 lg:pl-[12.5%]">
          <KontaktForma />

          <aside className="space-y-10 lg:pt-1" aria-label="Kontakt podaci">
            <div className={blok}>
              <p className={oznaka}>Telefon</p>
              <a href={site.telefon.href} className="text-2xl font-black tracking-tight transition-colors hover:text-accent">
                {site.telefon.prikaz}
              </a>
            </div>

            <div className={blok}>
              <p className={oznaka}>Lokacija</p>
              <p className="text-xl font-bold uppercase leading-tight tracking-tight">
                {site.adresa.ulica}
                <br />
                {site.adresa.deo}, {site.adresa.grad}
              </p>
              <p className="mt-2 font-mono text-xs uppercase tracking-widest text-ash">{site.adresa.koordinate}</p>
              <a
                href={site.mapaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-2 border-b border-accent pb-1 font-mono text-xs uppercase tracking-widest text-accent transition-opacity hover:opacity-70"
              >
                Otvori mapu
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>

            <div className={blok}>
              <p className={oznaka}>Radno vreme</p>
              <ul className="space-y-2.5">
                {site.radnoVreme.map((r) => (
                  <li key={r.dan} className="flex items-baseline justify-between gap-4 border-b border-line pb-2.5">
                    <span className="font-medium uppercase tracking-tight">{r.dan}</span>
                    <span className="font-mono text-xs uppercase tracking-widest text-ash">{r.vreme}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className={blok}>
              <p className={oznaka}>Institut Opservatorijum</p>
              <p className="text-[0.9rem] font-medium leading-snug text-bone/85">Saradnje i najam prostora na 1. spratu, direktno:</p>
              <a
                href={`mailto:${opservatorijum.email}`}
                className="mt-2 inline-block break-all font-bold underline decoration-dotted underline-offset-4 transition-colors hover:text-accent"
              >
                {opservatorijum.email}
              </a>
            </div>

            <div className={blok}>
              <p className={oznaka}>Prati program</p>
              <div className="flex gap-2.5">
                {site.socials.map((s) => (
                  <a
                    key={s.naziv}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.naziv}
                    className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-bone/60 transition-[color,border-color,transform] duration-300 hover:-translate-y-[5px] hover:border-accent hover:text-accent"
                  >
                    {s.naziv === "Instagram" ? (
                      <InstagramIcon className="h-5 w-5" />
                    ) : s.naziv === "Facebook" ? (
                      <FacebookIcon className="h-5 w-5" />
                    ) : (
                      <span className="font-mono text-[10px] font-bold">{s.naziv}</span>
                    )}
                  </a>
                ))}
              </div>
            </div>
          </aside>
        </div>

        <CestaPitanja pitanja={pitanja} />
      </main>
      <Footer />
    </>
  );
}
