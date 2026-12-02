import { LangProvider } from "@/lib/lang";
import { Nav } from "@/components/sections/Nav";
import { Hero } from "@/components/sections/Hero";
import { HexMap } from "@/components/hero/HexMap";
import Footer from "@/components/site/Footer";
import { FactoryLife } from "@/components/sections/FactoryLife";
import { FeatureStack } from "@/components/sections/FeatureStack";
import { AskBanglish } from "@/components/sections/AskBanglish";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { Bento } from "@/components/sections/Bento";
import { Agents } from "@/components/sections/Agents";
import { DataTree } from "@/components/sections/DataTree";
import { Pricing } from "@/components/sections/Pricing";
import { Faq } from "@/components/sections/Faq";
import { FinalCta } from "@/components/sections/FinalCta";
import { Crosshair } from "@/components/primitives/SectionHead";

export default function Home() {
  return (
    <LangProvider>
      <Nav />
      <main>
        <Hero map={<HexMap />} />
        <FactoryLife />
        <Crosshair />
        <FeatureStack />
        <AskBanglish />
        <Crosshair />
        <HowItWorks />
        <Crosshair />
        <Bento />
        <Crosshair />
        <Agents />
        <Crosshair />
        <DataTree />
        <Pricing />
        <Faq />
        <Crosshair />
        <FinalCta />
      </main>
      <Footer />
    </LangProvider>
  );
}
