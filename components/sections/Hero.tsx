"use client";

import Container from "@/components/ui/Container";
import BackgroundBlob from "@/components/ui/BackgroundBlob";
import GridPattern from "@/components/ui/GridPattern";

import HeroContent from "@/components/ui/HeroContent";
import HeroImage from "@/components/ui/HeroImage";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#F8FAF5] py-24"
    >
      {/* Background Pattern */}
      <GridPattern />

      {/* Decorative Blobs */}
      <BackgroundBlob className="top-0 right-0 h-[500px] w-[500px]" />
      <BackgroundBlob className="bottom-0 left-0 h-[400px] w-[400px]" />

      <Container>
        <div className="grid min-h-[85vh] items-center gap-20 lg:grid-cols-2">
          <HeroContent />

          <HeroImage />
        </div>
      </Container>
    </section>
  );
}