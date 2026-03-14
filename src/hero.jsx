import FloatingIcons from "./FloatingIcons"
import { motion } from "framer-motion"

export default function HeroSection() {
  return (
    <section className="relative flex flex-col items-center justify-center text-center py-40 px-6">

      <FloatingIcons />

      <motion.h1
        initial={{ opacity:0, y:40 }}
        animate={{ opacity:1, y:0 }}
        transition={{ duration:0.8 }}
        className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent"
      >
        Solve Any Technical Problem with AI
      </motion.h1>

      <p className="mt-6 text-gray-400 max-w-xl">
        Ask any coding or technical question and receive intelligent
        AI-powered solutions instantly.
      </p>

      <div className="flex gap-4 mt-8">
        <button className="px-6 py-3 rounded-xl bg-purple-600 hover:bg-purple-700 transition">
          Ask AI
        </button>

        <button className="px-6 py-3 rounded-xl border border-purple-500 hover:bg-purple-500/10 transition">
          Explore Solutions
        </button>
      </div>

    </section>
  )
}