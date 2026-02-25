"use client";
import { motion } from "framer-motion";

export default function CorporateHero() {
  return (
    <section className="bg-[#06152B] text-white pt-32 pb-40 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-10 grid md:grid-cols-2 gap-10 items-center">

        {/* LEFT TEXT */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-5xl font-bold leading-tight mb-6">
            Empowering Organisations with
            <span className="text-blue-400"> Data Privacy Compliance</span>
          </h1>

          <p className="text-gray-300 text-lg mb-8">
            End-to-end compliance consulting with automated privacy tools
            for proactive risk management.
          </p>

          <div className="flex gap-4">
            <button className="bg-blue-500 px-6 py-3 rounded-lg">
              Get in Touch
            </button>

            <button className="border border-gray-600 px-6 py-3 rounded-lg">
              Learn More
            </button>
          </div>
        </motion.div>

        {/* RIGHT ICON */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="flex justify-center"
        >
          <img
            src="https://cdn-icons-png.flaticon.com/512/3064/3064197.png"
            className="w-72"
          />
        </motion.div>
      </div>
    </section>
  );
}
