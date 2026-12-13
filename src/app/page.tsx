import {
  Hero, OfferMarquee, AboutStats, ProgrammeCarousel, WhyChoose, CareerPlatform, Pricing, Facilities, Testimonials, Faq, Articles, EnquiryCta,
} from "@/components/sections";
import Animations from "@/components/Animations";

export default function Home() {
  return (
    <>
      <Hero />
      <OfferMarquee />
      <AboutStats />
      <ProgrammeCarousel />
      <WhyChoose />
      <CareerPlatform />
      <Pricing />
      <Facilities />
      <Testimonials />
      <Faq />
      <Articles />
      <EnquiryCta />
      <Animations />
    </>
  );
}
