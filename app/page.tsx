import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { AboutIntroSection } from "@/components/sections/about-intro-section";
import { CtaSection } from "@/components/sections/cta-section";
import { DiscoverBinginSection } from "@/components/sections/discover-bingin-section";
import { ExperienceSection } from "@/components/sections/experience-section";
import { HeroSection } from "@/components/sections/hero-section";
import { PropertiesSection } from "@/components/sections/properties-section";
import { RoomPreviewSection } from "@/components/sections/room-preview-section";
import { StoriesGuidesSection } from "@/components/sections/stories-guides-section";
import { getLandingPage } from "@/lib/queries";

export default async function HomePage() {
  const page = await getLandingPage();

  return (
    <>
      <Navbar settings={page.settings} />
      <main>
        <HeroSection data={page.hero} />
        <AboutIntroSection data={page.aboutIntro} />
        <RoomPreviewSection data={page.roomPreview} />
        <ExperienceSection data={page.experience} />
        <DiscoverBinginSection data={page.discoverBingin} />
        <StoriesGuidesSection data={page.storiesGuides} />
        <PropertiesSection data={page.properties} />
        <CtaSection data={page.ctaBanner} />
      </main>
      <Footer footer={page.footer} settings={page.settings} />
    </>
  );
}
