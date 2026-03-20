import { motion } from "framer-motion";

export default function RegisterButton({ className = "" }) {
  const formLink = "https://forms.gle/c8gXGkzzUKWSSPWPA";

  return (
    <motion.a
      href={formLink}
      target="_blank"
      rel="noopener noreferrer"
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className={`relative inline-flex items-center justify-center 
                  px-6 py-3 sm:px-8 sm:py-4 
                  text-[15px] sm:text-[17px] font-semibold text-white 
                  rounded-full overflow-hidden group
                  ${className}`}
    >
      
      {/* 🔥 Gradient Background */}
      <span className="absolute inset-0 bg-gradient-to-r from-[#5ce1e6] via-purple-500 to-pink-500"></span>

      {/* 🔥 Glow */}
      <span className="absolute inset-0 blur-md opacity-70 
                       bg-gradient-to-r from-[#5ce1e6] via-purple-500 to-pink-500 
                       group-hover:opacity-100 transition"></span>

      {/* 🔥 Inner Dark Layer (glass feel) */}
      <span className="absolute inset-[2px] bg-[#101010] rounded-full"></span>

      {/* 🔥 Text */}
      <span className="relative z-10 tracking-wide">
        Register Now
      </span>
    </motion.a>
  );
}