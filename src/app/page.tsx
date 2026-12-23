import type { Metadata } from "next";
import dynamic from "next/dynamic";
import AdvertisementBanner from "@/components/sections/AdvertisementBanner";
// import AdvertisementBannerDesigned from "@/components/sections/AdvertisementBannerDesigned";

export const metadata: Metadata = {
  title: "Stockifyy | Pakistan's #1 SECP-Licensed Stock Market Advisory",
  description:
    "Grow your wealth the right way. Pakistan's most trusted SECP-licensed, Shariah-compliant stock market advisory for PSX investors since 2006.",
  alternates: { canonical: "https://stockifyy.com" },
  openGraph: {
    url: "https://stockifyy.com",
    title: "Stockifyy | Pakistan's #1 SECP-Licensed Stock Market Advisory",
    description: "Grow your wealth the right way. SECP-licensed, Shariah-compliant PSX advisory since 2006.",
    images: [{ url: "/images/ICON.png", width: 1200, height: 630 }],
  },
};
const HeroContent = dynamic(() => import("@/components/sections/HeroContent"));

const AboutUs = dynamic(() => import("@/components/sections/AboutUs"));
const ServicesSpiral = dynamic(() => import("@/components/sections/ServicesSpiral"));
const WhyChooseUs = dynamic(() => import("@/components/sections/WhyChooseUs"));
const Testimonials = dynamic(() => import("@/components/sections/Testimonials"));
const CTASection = dynamic(() => import("@/components/sections/CTASection"));
const FAQSection = dynamic(() => import("@/components/sections/FAQSection"));
const ContactSection = dynamic(() => import("@/components/sections/ContactSection"));
const HowItWorks = dynamic(() => import("@/components/sections/HowItWorks"));
const PortalTeaser = dynamic(() => import("@/components/sections/PortalTeaser"));

const sections = [
  HeroContent,
  AboutUs,
  ServicesSpiral,
  HowItWorks,
  PortalTeaser,
  WhyChooseUs,
  Testimonials,
  CTASection,
  FAQSection,
  ContactSection,
];

export default function Home() {
  return (
    <>
      {/* <AdvertisementBanner /> */}
      {/* <AdvertisementBannerDesigned /> */}

      {sections.map((Section, i) => (
        <div key={i} className={i % 2 === 0 ? "bg-white" : "bg-[#FFFBF2]"}>
          <Section />
        </div>
      ))}
    </>
  );
}
