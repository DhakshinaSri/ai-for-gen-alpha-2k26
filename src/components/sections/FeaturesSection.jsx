import { motion } from "framer-motion";
import {
  BookOpen,
  Smile,
  Trophy,
  FolderKanban,
  Award,
  Rocket,
} from "lucide-react";

const features = [
  {
    title: "Hands-On Learning",
    desc: "Students actively create, explore, and experiment with AI tools instead of just listening — making learning fun and practical.",
    icon: <BookOpen size={28} />,
  },
  {
    title: "Beginner Friendly",
    desc: "No prior knowledge required! Everything is taught from basics in a simple and easy-to-understand way.",
    icon: <Smile size={28} />,
  },
  {
    title: "Fun Activities & Competitions",
    desc: "Daily challenges, creative tasks, and exciting competitions keep students engaged and motivated.",
    icon: <Trophy size={28} />,
  },
  {
    title: "Real Mini Projects",
    desc: "Students build real projects like AI-generated images, videos, and website designs they can showcase proudly.",
    icon: <FolderKanban size={28} />,
  },
  {
    title: "Certificate Provided",
    desc: "Every student receives a certificate upon completion to recognize their skills and participation.",
    icon: <Award size={28} />,
    highlight: true,
  },
  {
    title: "Future-Ready Skills",
    desc: "Learn AI, design, and digital creativity — skills that are valuable for future careers and innovation.",
    icon: <Rocket size={28} />,
  },
];

// 🔥 Container (controls stagger)
const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.2, // delay between cards
    },
  },
};

// 🔥 Card animation (zoom-out effect)
const cardVariants = {
  hidden: {
    opacity: 0,
    scale: 1.4, // start bigger
    y: 40,
  },
  visible: {
    opacity: 1,
    scale: 1, // zoom out to normal
    y: 0,
    transition: {
      duration: 0.9,
      ease: "easeOut",
    },
  },
};

export default function FeaturesSection() {
  return (
    
    <section className="bg-[#101010] text-white py-20 px-6">
      {/* Header */}
      <div className="text-center mb-12">
        <p className="text-purple-400 text-lg mb-2">Perks</p>
        <h2 className="text-3xl md:text-4xl font-bold uppercase">
          What Students Will Gain
        </h2>
      </div>

      {/* Grid with stagger */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto"
      >
        {features.map((item, index) => (
          <motion.div
            key={index}
            variants={cardVariants}
            whileHover={{ scale: 1.05 }}
            className={`p-6 rounded-xl border border-white/10 bg-[#140826] relative overflow-hidden group ${
              item.highlight
                ? "bg-gradient-to-r from-[#8555D2] to-[#642C6C] text-white"
                : ""
            }`}
          >
            {/* Glow effect */}
            <div className="absolute inset-0 opacity-0 group-hover:opacity-20 bg-purple-500 blur-2xl transition duration-500"></div>

            {/* Icon */}
            <div
              className={`mb-4 ${
                item.highlight ? "text-white" : "text-purple-400"
              }`}
            >
              {item.icon}
            </div>

            {/* Title */}
            <h3 className="text-xl font-semibold mb-2">
              {item.title}
            </h3>

            {/* Description */}
            <p className="text-lg text-gray-300 mb-4">
              {item.desc}
            </p>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}