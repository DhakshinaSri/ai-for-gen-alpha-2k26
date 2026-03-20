import { Laptop } from "lucide-react";
import { motion } from "framer-motion";

export default function DeviceNote() {
  return (
    <section className="w-full bg-[#101010] py-10 px-6">
      
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="max-w-4xl mx-auto flex items-start gap-4 
                   bg-[#161616] border border-white/10 rounded-xl p-5"
      >
        
        {/* Icon */}
        <div className="text-[#5ce1e6] mt-1">
          <Laptop size={24} />
        </div>

        {/* Text */}
        <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
          <span className="text-white font-semibold">Note:</span> Students are advised to have access to a{" "}
          <span className="text-white font-medium">laptop or desktop</span>, as some hands-on activities and tasks will be performed using these devices during the sessions.
        </p>

      </motion.div>

    </section>
  );
}