import { Hero } from "../components/Hero";
import { IntroSection } from "../components/IntroSection";
import { SectionDivider } from "../components/SectionDivider";
import { AccountCardsSection } from "../components/AccountCardsSection";
import { RealStories } from "../components/RealStories";
import { ProductFeatures } from "../components/ProductFeatures";
import { Security } from "../components/Security";
import { CTA } from "../components/CTA";

export function Home() {
  return (
    <>
      <Hero />
      <IntroSection />
      <SectionDivider />
      <AccountCardsSection />
      <RealStories />
      <ProductFeatures />
      <SectionDivider />
      <Security />
      <CTA />
    </>
  );
}
