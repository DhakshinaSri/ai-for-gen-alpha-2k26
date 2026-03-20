import { motion } from "framer-motion";

// 👉 import your logos
import canva from "@/assets/tools/canva.png";
import chatgpt from "@/assets/tools/chatgpt.png";
import claude from "@/assets/tools/claude.png";
import figma from "@/assets/tools/figma.png";
import figmamake from "@/assets/tools/figmamake.png";
import gemini from "@/assets/tools/gemini.png";
import lottiefiles from "@/assets/tools/lottiefiles.png";
import mywebar from "@/assets/tools/mywebar.png";
import perplexity from "@/assets/tools/perplexity.png";
import wix from "@/assets/tools/wix.png";

const tools = [
    { name: "Claude", img: claude },
    { name: "Figma", img: figma },
    { name: "Figma Make", img: figmamake }, 
    { name: "ChatGPT", img: chatgpt },
    { name: "Gemini", img: gemini },
    { name: "LottieFiles", img: lottiefiles },
    { name: "MyWebAR", img: mywebar },
    { name: "Perplexity", img: perplexity },
    { name: "Canva", img: canva },
    { name: "Wix", img: wix },
];

export default function AIToolsSection() {
  return (
    <section className="w-full bg-[#101010] py-20 px-6">
      
      <div className="max-w-6xl mx-auto text-center">
        
        {/* 🔥 Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-white text-3xl sm:text-4xl md:text-5xl font-bold mb-4"
        >
          Tools You Will Learn
        </motion.h2>

        <p className="text-gray-400 mb-12 text-sm sm:text-base">
          Explore powerful AI tools used in real-world projects
        </p>

        {/* 🔥 Grid */}
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-6">
          {tools.map((tool, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.08 }}
              className="group relative flex flex-col items-center justify-center 
                         p-4 rounded-xl border border-white/10 
                         bg-[#161616] hover:border-[#5ce1e6]/50 
                         transition"
            >
              
              {/* Glow */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-20 
                              bg-[#5ce1e6] blur-xl transition"></div>

              {/* Logo */}
              <img
                src={tool.img}
                alt={tool.name}
                className="w-12 h-12 object-contain mb-2 relative z-10"
              />

              {/* Name */}
              <p className="text-xs sm:text-sm text-gray-300 relative z-10">
                {tool.name}
              </p>
            </motion.div>
          ))}
        </div>

        {/* 🔥 More Tools */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          viewport={{ once: true }}
          className="mt-12"
        >
          <p className="text-[#5ce1e6] text-lg font-semibold">
            + More tools
          </p>
        </motion.div>

      </div>

    </section>
  );
}