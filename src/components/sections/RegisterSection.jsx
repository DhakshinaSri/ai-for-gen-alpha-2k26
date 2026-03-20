import { motion } from "framer-motion";
import brochure from "@/assets/brochure.png"; // 👈 your image
import RegisterButton from "@/components/common-components/RegisterButton";

export default function RegisterSection() {
  return (
    <section className="w-full bg-[#101010] py-20 px-6">
      
      <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-10 items-top">
        
        {/* 🔥 Left - Brochure */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="flex justify-center"
        >
          <img
            src={brochure}
            alt="Event Brochure"
            className="w-full max-w-[350px] sm:max-w-[400px] rounded-lg shadow-lg"
          />
        </motion.div>

        {/* 🔥 Right - Text */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-white text-center lg:text-left"
        >
          
          {/* Heading */}
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight uppercase">
            Register Now
          </h2>

          {/* Button */}
          <div className="mt-6">
            <RegisterButton className="px-6 py-3 text-sm sm:text-base" />
          </div>

          {/* Sub Text */}
          <h3 className="mt-10 text-3xl sm:text-4xl lg:text-5xl font-semibold text-gray-200">
            Secure your seats
          </h3>

        </motion.div>

      </div>

    </section>
  );
}