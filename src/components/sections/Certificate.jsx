import { motion } from "framer-motion";
import certificate from "@/assets/certificate.png"; // 👈 your image

export default function CertificateSection() {
  return (
    <section className="w-full bg-[#101010] py-20 px-6">
      
      <div className="max-w-5xl mx-auto text-center">
        
        {/* 🔥 Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-white text-3xl sm:text-4xl md:text-5xl font-bold mb-10"
        >
          Grab your Certificate
        </motion.h2>

        {/* 🔥 Certificate Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="flex justify-center"
        >
          <img
            src={certificate}
            alt="Certificate"
            className="w-full max-w-[700px] rounded-xl shadow-lg border border-white/10"
          />
        </motion.div>

      </div>

    </section>
  );
}