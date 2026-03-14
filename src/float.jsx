import { motion } from "framer-motion"
import {
  Cloud,
  Database,
  Cpu,
  Bug,
  Braces,
  Code
} from "lucide-react"

const icons = [
  { icon: Cloud, x: -200, y: -100 },
  { icon: Database, x: 200, y: -120 },
  { icon: Cpu, x: -300, y: 80 },
  { icon: Bug, x: 300, y: 90 },
  { icon: Braces, x: -120, y: 200 },
  { icon: Code, x: 140, y: 180 },
]

export default function FloatingIcons() {
  return (
    <>
      {icons.map((item, i) => {
        const Icon = item.icon

        return (
          <motion.div
            key={i}
            className="absolute text-purple-400 cursor-pointer"
            initial={{ x: item.x, y: item.y }}
            animate={{ y: [item.y, item.y - 20, item.y] }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            whileHover={{
              rotate: -180,
              scale: 1.3,
              boxShadow: "0px 0px 20px rgba(168,85,247,0.8)",
            }}
          >
            <Icon size={40} />
          </motion.div>
        )
      })}
    </>
  )
}