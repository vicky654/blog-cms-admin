"use client";
import { motion } from "framer-motion";

export default function StatsBar() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="max-w-6xl mx-auto -mt-16 bg-white text-black shadow-2xl rounded-xl p-10 grid md:grid-cols-4 gap-8 text-center"
    >
      <div>
        <h3 className="text-3xl font-bold">100+</h3>
        <p className="text-gray-600">Privacy Compliance Globally</p>
      </div>

      <div>
        <h3 className="text-3xl font-bold">500+</h3>
        <p className="text-gray-600">Total Assessments</p>
      </div>

      <div>
        <h3 className="text-3xl font-bold">50+</h3>
        <p className="text-gray-600">Expert Advisors</p>
      </div>

      <div>
        <h3 className="text-3xl font-bold">100%</h3>
        <p className="text-gray-600">Automated Tools</p>
      </div>
    </motion.div>
  );
}
