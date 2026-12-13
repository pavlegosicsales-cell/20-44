import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import BgLetters from "@/components/BgLetters";
import PageHero from "@/components/PageHero";
import GalerijaMreza from "@/components/GalerijaMreza";
import { ViewAll } from "@/components/whp";
import { fotke } from "@/data/galerija";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Galerija — 20/44 | Savamala, Beograd",
  description: "Fotografije iz svih prostora 20/44: Main klub, Bašta, GORE Lounge, Opservatorijum, Studio Štajga.",
  openGraph: {
    title: "Galerija — 20/44",
    description: "Fotografija umesto reklame. Svi prostori 20/44 na jednom mestu.",
    type: "website",
    images: ["/images/galerija/basta-koncert-3.jpg"],
  },
};

// srpska množina: 1 kadar, 2–4 kadra, 5+ kadrova (11–14 uvek „kadrova")
const kadrova = (n: number) =>
  n % 10 === 1 && n % 100 !== 11 ? "kadar" : n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 12 || n % 100 > 14) ? "kadra" : "kadrova";

const instagram = site.socials.find((s) => s.naziv === "Instagram")!.href;

export default function GalerijaPage() {
  return (
    <>
      <Nav />
      <main id="top" className="relative overflow-x-clip">
        <BgLetters>
          {[0, 1, 2, 3].map((i) => (
            <span key={i} className="text-[30vw] font-black uppercase leading-[0.8] tracking-tighter">
              Foto
            </span>
          ))}
        </BgLetters>

        {/* WHP calendar hero: nadnaslov + veliki naslov preko sive fotke */}
        <PageHero
          prefix="Fotografija umesto reklame"
          naslov="Galerija"
          dekor={`${fotke.length} ${kadrova(fotke.length)}`}
          slika="/images/galerija/klub-svetla.jpg"
        />
        {/* WHP .all-event-link: zaobljeno dugme u akcent boji sa strelicom, odmah ispod heroja */}
        <div className="relative z-20 mx-auto h-0 max-w-[1600px] overflow-visible">
          <a
            href={instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="absolute -top-[46px] left-[calc(12.5%-15px)] inline-flex items-center gap-2 rounded-[40px] border-2 border-accent px-[11px] text-[0.8rem] font-extrabold uppercase leading-8 text-accent transition-colors duration-300 hover:bg-accent hover:text-ink md:-top-[56px] md:left-[30px] md:px-4 md:text-[0.9rem] md:leading-9"
          >
            Instagram
            <span aria-hidden="true">→</span>
          </a>
        </div>

        <div className="relative z-10">
          <GalerijaMreza />
          <div className="mx-auto max-w-6xl px-5 pb-20 md:px-8 md:pb-28">
            <ViewAll href={instagram} external>
              Još sa podijuma na Instagramu
            </ViewAll>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
