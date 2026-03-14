import { motion } from "framer-motion"

export default function AnimatedBackground() {
  return (
    <motion.div
      className="absolute inset-0 -z-10"
      animate={{
        backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
      }}
      transition={{
        duration: 15,
        repeat: Infinity,
        ease: "linear",
      }}
      style={{
        background:
          "linear-gradient(270deg,#0f172a,#1e1b4b,#020617,#1e293b)",
        backgroundSize: "400% 400%",
      }}
    />
  )
}