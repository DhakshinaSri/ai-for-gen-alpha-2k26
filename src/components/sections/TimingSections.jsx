import { motion } from "framer-motion";
import bg from "@/assets/timing-bg.jpg"; // 👈 use your image path

export default function TimingSection() {
  return (
    <section className="w-full bg-[#101010] py-16 px-6">
      
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
        className="max-w-5xl mx-auto rounded-2xl overflow-hidden relative"
      >
        
        {/* 🔥 Background Image */}
        <img
          src={bg}
          alt="background"
          className="absolute inset-0 w-full h-full object-cover"
        />

        {/* 🔥 Dark Overlay (IMPORTANT for text visibility) */}
        <div className="absolute inset-0 bg-black/50 backdrop-blur-[2px]" />

        {/* Content */}
        <div className="relative z-10 grid md:grid-cols-2 gap-6 p-8 sm:p-10 text-white">
          
          {/* Left */}
          <div className="space-y-2">
            <p className="text-lg sm:text-2xl font-semibold">
              For School Student
            </p>
            <p className="text-lg sm:text-2xl font-semibold">
              Class 6–12th
            </p>
          </div>

          {/* Right */}
          <div className="space-y-2 md:text-right">
            <p className="text-lg sm:text-2xl font-semibold">
              Online Live Sessions
            </p>
            <p className="text-lg sm:text-2xl font-semibold">
              27 March - 5 April 2026
            </p>
            <p className="text-lg sm:text-2xl font-semibold">
              7–8:30 PM
            </p>
          </div>

        </div>

      </motion.div>

    </section>
  );
}