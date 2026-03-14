import { motion } from "framer-motion"

export default function AIInput() {
  return (
    <section className="flex flex-col items-center py-24 px-6">

      <h2 className="text-3xl font-semibold mb-6">
        Ask AI Anything
      </h2>

      <motion.input
        whileFocus={{ scale:1.03 }}
        placeholder="Ask any technical problem..."
        className="w-full max-w-xl p-4 rounded-xl bg-white/5 border border-purple-500/30 backdrop-blur-md outline-none"
      />

      <div className="mt-4 flex flex-wrap gap-3 text-sm text-gray-400">
        <span>Fix this React state bug</span>
        <span>Explain Kubernetes architecture</span>
        <span>Optimize this algorithm</span>
      </div>

    </section>
  )
}