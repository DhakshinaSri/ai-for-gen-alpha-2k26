import { motion } from "framer-motion";

export default function NeonDivider() {
  return (
    <div className="bg-[#101010] w-full flex justify-center py-10">
      <motion.div
        initial={{ width: 0, opacity: 0 }}
        whileInView={{ width: "60%", opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        viewport={{ once: false }}
        className="relative h-[2px] rounded-full 
                   bg-gradient-to-r from-[#5ce1e6] via-purple-500 to-pink-500"
      >
        {/* Glow */}
        <div className="absolute inset-0 blur-md opacity-70 
                        bg-gradient-to-r from-[#5ce1e6] via-purple-500 to-pink-500">
        </div>
      </motion.div>
    </div>
  );
}