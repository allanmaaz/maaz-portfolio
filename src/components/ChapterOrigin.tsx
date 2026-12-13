
import { motion } from "framer-motion";

const CHAPTERS = [
  {
    year: "2024",
    title: "Started with Java",
    desc: "Learned core programming, multithreading, and problem solving.",
  },
  {
    year: "2025",
    title: "Shipped Real Sites",
    desc: "Built and launched live websites for real restaurants and student communities.",
  },
  {
    year: "2026",
    title: "Built Big Systems",
    desc: "Created AI security layers, 50GB+ file transfers, Android apps, and hackathon winners.",
  },
];

export function ChapterOrigin({ motionPaused }: { motionPaused: boolean }) {
  return (
    <section id="story" className="border-b border-white/10 bg-[#0A0A0C] py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2 className="font-[family-name:var(--font-syne)] text-2xl font-extrabold uppercase tracking-tight text-white sm:text-4xl">
          The Journey
        </h2>

        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {CHAPTERS.map((item, i) => (
            <motion.div
              key={item.year}
              initial={motionPaused ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="rounded-2xl border border-white/10 bg-[#141417] p-6 transition-colors hover:border-[#D2FF00]/50"
            >
              <span className="font-[family-name:var(--font-syne)] text-3xl font-extrabold text-[#D2FF00]">
                {item.year}
              </span>
              <h3 className="mt-3 text-lg font-bold text-white">{item.title}</h3>
              <p className="mt-1.5 text-sm text-zinc-400">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
