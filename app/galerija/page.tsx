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

        <PageHero prefix="Galerija" naslov="Fotografija umesto reklame" dekor={`${fotke.length} ${kadrova(fotke.length)}`}>
          <p className="max-w-xl pb-8 text-[0.95rem] font-medium leading-[1.55] text-bone/85">
            Jedna zgrada, više scena. Izaberi prostor i pogledaj kako izgleda kad svira.
          </p>
        </PageHero>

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
