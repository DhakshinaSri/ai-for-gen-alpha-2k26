import { motion } from "framer-motion";
import { Phone } from "lucide-react";
import { useState } from "react";

export default function FloatingContact() {
  const [show, setShow] = useState(false);

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
      
      {/* 🔥 Phone Number Popup */}
      {show && (
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0 }}
          className="bg-[#1a1a1a] text-white px-4 py-2 rounded-lg shadow-lg border border-white/10"
        >
          📞 +91 96006 07740
        </motion.div>
      )}

      {/* 🔥 Button */}
      <motion.button
        onClick={() => setShow(!show)}
        whileTap={{ scale: 0.9 }}
        whileHover={{ scale: 1.1 }}
        className="relative w-14 h-14 rounded-full 
                   bg-gradient-to-r from-[#5ce1e6] to-purple-500 
                   flex items-center justify-center shadow-lg"
      >
        {/* Glow */}
        <div className="absolute inset-0 rounded-full blur-md opacity-70 
                        bg-gradient-to-r from-[#5ce1e6] to-purple-500"></div>

        {/* Icon */}
        <Phone className="text-white z-10" size={24} />
      </motion.button>

    </div>
  );
}