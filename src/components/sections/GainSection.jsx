import { motion } from "framer-motion";

export default function GainSection() {
  return (
    <section className="w-full bg-[#101010] py-16 sm:py-20 lg:py-24">
      
      <div className="max-w-4xl mx-auto px-6 sm:px-10 text-center">
        
        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true }}
          className="text-white text-3xl sm:text-4xl md:text-5xl font-bold mb-6 uppercase"
        >
          Our Approach
        </motion.h2>

        {/* Paragraph 1 */}
        <motion.p
          initial={{ opacity: 0, scale: 1.1, filter: "blur(6px)" }}
          whileInView={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
          transition={{ duration: 0.9, delay: 0.1 }}
          viewport={{ once: true }}
          className="text-gray-300 text-base sm:text-lg md:text-xl leading-relaxed mb-6"
        >
          We offer a hands-on, practical learning experience using the latest AI tools, designed specifically for school students. Each day includes engaging activities and fun challenges that help students apply what they learn in real time.
        </motion.p>

        {/* Paragraph 2 */}
        <motion.p
          initial={{ opacity: 0, scale: 1.1, filter: "blur(6px)" }}
          whileInView={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
          transition={{ duration: 0.9, delay: 0.2 }}
          viewport={{ once: true }}
          className="text-gray-300 text-base sm:text-lg md:text-xl leading-relaxed mb-6"
        >
          Instead of focusing on theory, we emphasize practical usage from Day 1—teaching students how to use AI tools productively for learning, creativity, and problem-solving.
        </motion.p>

        {/* Paragraph 3 */}
        <motion.p
          initial={{ opacity: 0, scale: 1.1, filter: "blur(6px)" }}
          whileInView={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
          transition={{ duration: 0.9, delay: 0.3 }}
          viewport={{ once: true }}
          className="text-gray-300 text-base sm:text-lg md:text-xl leading-relaxed"
        >
          By the end of the program, students will have built confidence, created real projects, and gained valuable skills to understand how AI is shaping the future.
        </motion.p>

      </div>

    </section>
  );
}