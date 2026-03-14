import SolutionCard from "./SolutionCard"

const items = [
  "Code Debugging",
  "System Design",
  "Performance Optimization",
  "Architecture Guidance",
  "DevOps Automation",
]

export default function SolutionsGrid() {
  return (
    <section className="px-10 py-24 grid md:grid-cols-3 gap-8">

      {items.map((item, i) => (
        <SolutionCard key={i} title={item} />
      ))}

    </section>
  )
}