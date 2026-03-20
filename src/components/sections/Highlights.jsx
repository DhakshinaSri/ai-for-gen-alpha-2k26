import { motion } from "framer-motion";
import orb from "@/assets/neon1.png";

export default function Highlight() {
  return (
    <section className="relative w-full bg-[#101010] 
                        h-[400px] sm:h-[450px] lg:h-auto 
                        py-0 lg:py-32 
                        overflow-hidden">
      
      {/* 🔥 Center Image */}
      <div className="absolute inset-0 flex items-center justify-center">
        <motion.img
  src={orb}
  alt="orb"
  initial={{ opacity: 0, scale: 0.8 }}
  whileInView={{ opacity: 0.7, scale: 1 }}
  animate={{ rotate: 360 }}
  transition={{
    opacity: { duration: 0.8 },
    scale: { duration: 0.8 },
    rotate: {
      repeat: Infinity,
      duration: 25, // 👈 speed (increase = slower)
      ease: "linear",
    },
  }}
  className="w-[240px] sm:w-[300px] lg:w-[420px] object-contain pointer-events-none"
/>
      </div>

      {/* 🔥 MOBILE TEXT */}
<div className="absolute inset-0 z-10 flex flex-col items-center justify-center text-center space-y-1 lg:hidden">

  <motion.h2
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.6, delay: 0 }}
    viewport={{ once: true }}
    className="font-extrabold text-white tracking-tight text-[11vw] sm:text-[10vw]"
  >
    10 DAYS
  </motion.h2>

  <motion.h2
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.6, delay: 0.15 }}
    viewport={{ once: true }}
    className="font-extrabold text-white tracking-tight text-[11vw] sm:text-[10vw]"
  >
    10+ AI
  </motion.h2>

  <motion.h2
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.6, delay: 0.3 }}
    viewport={{ once: true }}
    className="font-extrabold text-white tracking-tight text-[11vw] sm:text-[10vw]"
  >
    TOOLS
  </motion.h2>

</div>

      {/* 🔥 DESKTOP TEXT */}
      <div className="relative z-10 hidden lg:flex items-center justify-between max-w-7xl mx-auto px-10">
  
  <motion.h2
    initial={{ opacity: 0, x: -80 }}
    whileInView={{ opacity: 1, x: 0 }}
    transition={{ duration: 0.8 }}
    viewport={{ once: false }}
    className="font-extrabold text-white tracking-tight text-[110px]"
  >
    10 DAYS
  </motion.h2>

  <motion.h2
    initial={{ opacity: 0, x: 80 }}
    whileInView={{ opacity: 1, x: 0 }}
    transition={{ duration: 0.8 }}
    viewport={{ once: false }}
    className="font-extrabold text-white tracking-tight text-[110px] text-right"
  >
    10+ AI TOOLS
  </motion.h2>

</div>

    </section>
  );
}