import React, { useEffect, useState } from "react";
import {
  Code,
  Wrench,
  Cloud,
  Database,
  Cpu,
  Bug,
  Star,
  Github,
  Twitter,
  Linkedin
} from "lucide-react";

/* ----------------------------- Animated Counter ---------------------------- */

const Counter = ({ end, label }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const duration = 2000;
    const increment = end / (duration / 16);

    const counter = setInterval(() => {
      start += increment;
      if (start >= end) {
        start = end;
        clearInterval(counter);
      }
      setCount(Math.floor(start));
    }, 16);

    return () => clearInterval(counter);
  }, [end]);

  return (
    <div className="text-center">
      <h2 className="text-4xl font-bold text-cyan-400">{count}+</h2>
      <p className="text-gray-400 mt-2">{label}</p>
    </div>
  );
};

/* ---------------------------------- Hero ---------------------------------- */

const Hero = () => (
  <section className="min-h-screen flex items-center justify-center text-center px-6 relative overflow-hidden">
    <div className="absolute w-96 h-96 bg-purple-600 opacity-30 blur-3xl rounded-full -top-20 -left-20 animate-pulse"></div>
    <div className="absolute w-96 h-96 bg-cyan-500 opacity-30 blur-3xl rounded-full bottom-0 right-0 animate-pulse"></div>

    <div className="max-w-4xl z-10">
      <h1 className="text-5xl md:text-6xl font-bold leading-tight bg-gradient-to-r from-cyan-400 to-purple-500 text-transparent bg-clip-text">
        Solving Every Technical Problem with Smart Solutions
      </h1>

      <p className="mt-6 text-gray-300 text-lg">
        A platform where engineers, AI diagnostics, and advanced tools combine
        to solve your toughest technical problems.
      </p>

      <div className="mt-8 flex justify-center gap-4 flex-wrap">
        <button className="px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:scale-105 transition text-white shadow-lg">
          Get Started
        </button>

        <button className="px-6 py-3 rounded-xl border border-gray-600 hover:bg-gray-800 transition">
          Explore Solutions
        </button>
      </div>
    </div>
  </section>
);

/* -------------------------------- Services -------------------------------- */

const services = [
  {
    icon: <Wrench />,
    title: "Software Troubleshooting",
    desc: "Diagnose and fix complex software issues quickly."
  },
  {
    icon: <Code />,
    title: "Development Support",
    desc: "Professional guidance for development challenges."
  },
  {
    icon: <Bug />,
    title: "Debugging Assistance",
    desc: "Track down and eliminate bugs efficiently."
  },
  {
    icon: <Cpu />,
    title: "System Optimization",
    desc: "Improve performance and scalability."
  },
  {
    icon: <Database />,
    title: "Data Solutions",
    desc: "Solve database and data architecture problems."
  },
  {
    icon: <Cloud />,
    title: "Cloud & Infrastructure",
    desc: "Deploy, scale, and manage cloud environments."
  }
];

const Services = () => (
  <section className="py-24 px-6">
    <h2 className="text-4xl font-bold text-center mb-16">
      Technical Services
    </h2>

    <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
      {services.map((s, i) => (
        <div
          key={i}
          className="p-6 rounded-2xl backdrop-blur-lg bg-white/5 border border-white/10 hover:scale-105 transition shadow-xl"
        >
          <div className="text-cyan-400 mb-4">{s.icon}</div>
          <h3 className="text-xl font-semibold">{s.title}</h3>
          <p className="text-gray-400 mt-2">{s.desc}</p>
        </div>
      ))}
    </div>
  </section>
);

/* -------------------------------- Features -------------------------------- */

const features = [
  "Fast Solutions",
  "Expert Engineers",
  "AI Powered Diagnostics",
  "24/7 Technical Support",
  "Secure Systems"
];

const Features = () => (
  <section className="py-24 px-6 bg-gradient-to-b from-transparent to-black/30">
    <div className="max-w-5xl mx-auto text-center">
      <h2 className="text-4xl font-bold mb-12">Why Choose Us</h2>

      <div className="grid md:grid-cols-5 gap-6">
        {features.map((f, i) => (
          <div
            key={i}
            className="p-6 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition"
          >
            <Star className="mx-auto text-purple-400 mb-3" />
            <p>{f}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

/* ------------------------------- How It Works ------------------------------- */

const steps = [
  {
    title: "Describe your problem",
    desc: "Explain the issue you're facing in detail."
  },
  {
    title: "Expert analysis",
    desc: "Our engineers and AI analyze the issue."
  },
  {
    title: "Optimized solution",
    desc: "Receive fast and reliable technical solutions."
  }
];

const HowItWorks = () => (
  <section className="py-24 px-6">
    <h2 className="text-4xl text-center font-bold mb-16">How It Works</h2>

    <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-10">
      {steps.map((s, i) => (
        <div
          key={i}
          className="p-8 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md text-center"
        >
          <div className="text-3xl font-bold text-cyan-400 mb-4">
            {i + 1}
          </div>
          <h3 className="text-xl font-semibold">{s.title}</h3>
          <p className="text-gray-400 mt-2">{s.desc}</p>
        </div>
      ))}
    </div>
  </section>
);

/* ---------------------------------- Stats --------------------------------- */

const Stats = () => (
  <section className="py-24 px-6 bg-black/40">
    <div className="max-w-5xl mx-auto grid md:grid-cols-4 gap-10">
      <Counter end={10000} label="Problems Solved" />
      <Counter end={500} label="Engineers" />
      <Counter end={99} label="Success Rate %" />
      <Counter end={24} label="Support Hours" />
    </div>
  </section>
);

/* ------------------------------- Testimonials ------------------------------ */

const testimonials = [
  {
    name: "Alex Morgan",
    text: "This platform solved our production bug in minutes!"
  },
  {
    name: "Priya Sharma",
    text: "Amazing engineers and extremely fast support."
  },
  {
    name: "Daniel Kim",
    text: "Best place to solve complex infrastructure problems."
  }
];

const Testimonials = () => (
  <section className="py-24 px-6">
    <h2 className="text-4xl text-center font-bold mb-16">
      What Engineers Say
    </h2>

    <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-8">
      {testimonials.map((t, i) => (
        <div
          key={i}
          className="p-6 rounded-xl bg-white/5 border border-white/10 backdrop-blur-md"
        >
          <p className="text-gray-300">"{t.text}"</p>
          <h4 className="mt-4 text-cyan-400">{t.name}</h4>
        </div>
      ))}
    </div>
  </section>
);

/* ---------------------------------- CTA ----------------------------------- */

const CTA = () => (
  <section className="py-24 text-center px-6 bg-gradient-to-r from-purple-600/30 to-cyan-600/30">
    <h2 className="text-4xl font-bold">
      Get Your Technical Problem Solved Today
    </h2>

    <button className="mt-8 px-8 py-4 rounded-xl bg-gradient-to-r from-cyan-500 to-purple-600 hover:scale-105 transition shadow-xl">
      Start Now
    </button>
  </section>
);

/* --------------------------------- Footer --------------------------------- */

const Footer = () => (
  <footer className="py-10 px-6 border-t border-white/10">
    <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
      <p className="text-gray-400">
        © 2026 TechSolve Platform
      </p>

      <div className="flex gap-5 text-gray-400">
        <Github className="hover:text-white cursor-pointer" />
        <Twitter className="hover:text-white cursor-pointer" />
        <Linkedin className="hover:text-white cursor-pointer" />
      </div>
    </div>
  </footer>
);

/* ---------------------------------- App ----------------------------------- */

export default function App() {
  return (
    <div className="bg-[#0a0a0f] text-white font-sans">
      <Hero />
      <Services />
      <Features />
      <HowItWorks />
      <Stats />
      <Testimonials />
      <CTA />
      <Footer />
    </div>
  );
}