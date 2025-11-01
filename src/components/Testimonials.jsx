import assets from "../assets/assets"
import Title from "./Title"
import { motion } from "motion/react"
import arjun from '../assets/arjun.jpg'
import rohan from '../assets/rohan.jpg'
import ananya from '../assets/ananya.jpg'

const Testimonials = () => {
  const testimonials = [
    {
      name: "Arjun Mehta",
      role: "CMO, BrightLabs",
      quote:
        "The team delivered a stunning site and a measurable lift in conversions. Smooth process, clear communication, and on-time delivery.",
      avatar: arjun,
    },
    {
      name: "Rohan Iyer",
      role: "Founder, FreshCart",
      quote:
        "Our e‑commerce store grew faster than expected. Performance is excellent and the UX is exactly what our customers needed.",
      avatar: rohan,
    },
    {
      name: "Ananya Sharma",
      role: "Head of Growth, NovaAI",
      quote:
        "From dev to marketing, they owned outcomes end‑to‑end. We saw real and amazing results for our company in weeks, not months.",
      avatar: ananya,
    },
  ]

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      transition={{ staggerChildren: 0.2 }}
      id="testimonials"
      className="flex flex-col items-center gap-7 px-4 sm:px-12 lg:px-24 xl:px-40 pt-30 text-gray-700 dark:text-white"
    >
      <Title
        title="What our clients say"
        desc="Real results from partners who trusted us to build and grow."
      />

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-5xl">
        {testimonials.map((t, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.2 }}
            viewport={{ once: true }}
            className="rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 p-6 shadow-2xl shadow-gray-100 dark:shadow-white/10 hover:translate-y-[-2px] transition-all duration-300"
          >
            <p className="text-sm opacity-80 leading-relaxed">“{t.quote}”</p>

            <div className="flex items-center gap-3 mt-5">
              <img
                src={t.avatar}
                alt={t.name}
                className="w-10 h-10 rounded-full object-cover"
              />
              <div>
                <div className="text-sm font-semibold">{t.name}</div>
                <div className="text-xs opacity-60">{t.role}</div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}

export default Testimonials


