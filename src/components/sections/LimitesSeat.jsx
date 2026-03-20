import { motion } from "framer-motion";
import orb from "@/assets/neon2.png";

export default function Highlight() {
  return (
    <section className="relative w-full bg-[#101010] 
                        h-[400px] sm:h-[450px] 
                        lg:min-h-[500px]   /* 👈 FIX */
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
              duration: 40,
              ease: "linear",
            },
          }}
          className="w-[240px] sm:w-[300px] lg:w-[420px] object-contain pointer-events-none"
        />
      </div>

      {/* 🔥 TEXT */}
      <div className="absolute inset-0 z-10 flex items-center justify-center text-center">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="font-extrabold text-white tracking-tight
                     text-[11vw] sm:text-[9vw] lg:text-[110px]"
        >
          Limited Seats Only!
        </motion.h2>
      </div>

    </section>
  );
}