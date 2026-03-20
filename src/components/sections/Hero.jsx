import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import bgImage from "@/assets/Phone wallpaper.jpg";
import RegisterButton from "@/components/common-components/RegisterButton";

export default function Hero() {
  const ref = useRef(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  // Parallax
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);

  // 🔥 Black fade instead of opacity
  const fade = useTransform(scrollYProgress, [0, 0.7], [0, 1]);

  return (
    <section
      ref={ref}
      className="relative w-full h-[80vh] sm:h-[85vh] lg:h-screen overflow-hidden bg-black"
    >
      
      {/* Background */}
      <motion.img
        src={bgImage}
        alt="background"
        style={{ y: bgY }}
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-transparent z-10" />

      {/* 🔥 Fade to black (IMPORTANT FIX) */}
      <motion.div
        style={{ opacity: fade }}
        className="absolute inset-0 bg-[#101010] z-20"
      />

      {/* Content */}
      <div className="relative z-30 h-full flex items-center px-5 sm:px-10 lg:px-16 max-w-7xl mx-auto">
        <div>
          <p className="text-gray-300 tracking-widest text-[14px] sm:text-base md:text-lg mb-3 font-bold">
            FUTURE SKILLS SUMMER CAMP
          </p>

          <h1 className="font-extrabold leading-[0.95] tracking-tight text-white">
            <span className="block text-[13vw] sm:text-[11vw] md:text-[9vw] lg:text-[7vw]">
              AI FOR
            </span>
            <span className="block text-[13vw] sm:text-[11vw] md:text-[9vw] lg:text-[7vw]">
              GEN-ALPHA
            </span>
          </h1>

          <p className="text-gray-300 text-[14px] sm:text-base md:text-lg mt-3 mb-6 max-w-xl">
            LEARN AI. DESIGN. CREATIVITY IN A FUN & INTERACTIVE WAY.
          </p>

          <RegisterButton className="px-6 py-3 sm:px-8 sm:py-4 text-sm sm:text-base" />
        </div>
      </div>
    </section>
  );
}