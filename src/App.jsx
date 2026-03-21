import Navbar from "@/components/common-components/Navbar";
import Hero from "@/components/sections/Hero";
import Highlights from "@/components/sections/Highlights";
import GainSection from "@/components/sections/GainSection";
import FeaturesSection from "@/components/sections/FeaturesSection";
import Divider from "@/components/sections/Divider";
import LimitedSeat from "@/components/sections/LimitesSeat";
import TimingSections from "@/components/sections/TimingSections";
import RegisterSection from "@/components/sections/RegisterSection";
import FloatingContact from "@/components/common-components/FloatingContact";
import ContactStrip from "@/components/sections/ContactStrip";
import DeviceNote from "@/components/sections/DeviceNote";
import CertificateSection from "@/components/sections/Certificate";
import PresentedBy from "@/components/sections/PresentedBy";
import AIToolsSection from "@/components/sections/AIToolsSection";

import { Analytics } from "@vercel/analytics/react";

export default function App() {
  return (
    <>
      <Navbar />

      <main className="pt-10 overflow-x-hidden">
        <Hero />
        <PresentedBy />
        <AIToolsSection />
        <Highlights />
        <GainSection />
        <DeviceNote />
        <Divider />
        <FeaturesSection />
        <TimingSections />
        <CertificateSection />
        <RegisterSection />
        <LimitedSeat />
      </main>

      <FloatingContact />
      <ContactStrip />

      <Analytics />
    </>
  );
}