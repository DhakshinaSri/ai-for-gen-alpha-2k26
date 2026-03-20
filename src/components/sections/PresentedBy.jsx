import { motion } from "framer-motion";
import logo from "@/assets/bluglwlogo.png"; // 👈 your logo

export default function PresentedBy() {
  return (
    <section className="w-full bg-[#101010] py-16 px-6">
      
      <div className="max-w-4xl mx-auto text-center">
        
        {/* 🔥 Title */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-gray-400 text-sm sm:text-base tracking-wide mb-4"
        >
          Presented by
        </motion.p>

        {/* 🔥 Logo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="flex justify-center"
        >
          <img
            src={logo}
            alt="Bluglw Logo"
            className="w-32 sm:w-40 object-contain"
          />
        </motion.div>

      </div>

    </section>
  );
}