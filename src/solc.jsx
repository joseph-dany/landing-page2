import { motion } from "framer-motion"

export default function SolutionCard({ title }) {
  return (
    <motion.div
      whileHover={{
        scale:1.05,
        boxShadow:"0px 0px 30px rgba(168,85,247,0.5)"
      }}
      className="p-6 rounded-2xl border border-purple-500/20 bg-white/5 backdrop-blur-md"
    >
      <h3 className="text-xl font-semibold">{title}</h3>

      <p className="text-gray-400 mt-2 text-sm">
        AI powered assistance for solving complex developer challenges.
      </p>
    </motion.div>
  )
}