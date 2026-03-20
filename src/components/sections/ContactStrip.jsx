import { Phone } from "lucide-react";

export default function ContactStrip() {
  return (
    <section className="w-full bg-[#070707] border-t border-white/10 py-4 px-6">
      
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-white">
        
        {/* Left Text */}
        <p className="text-sm sm:text-base text-gray-300">
          Need help or have questions?
        </p>

        {/* Right Contact */}
        <a
          href="tel:+919506067740"
          className="flex items-center gap-2 text-sm sm:text-base font-semibold 
                     text-[#5ce1e6] hover:text-white transition"
        >
          <Phone size={18} />
          +91 96006 07740
        </a>

      </div>

    </section>
  );
}