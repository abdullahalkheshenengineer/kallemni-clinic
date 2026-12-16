/*
 * Kallemni Clinic — Testimonials Section
 * Cohesive palette: sky blue + amber/gold
 * Background: warm cream (#FDFAF5) for consistent flow.
 * Speech-bubble styled cards. Carousel on mobile.
 */
import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { fadeUp, staggerContainer, staggerItem } from "@/hooks/useAnimations";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Sarah M.",
    role: "Parent",
    text: "My son was barely speaking at age 3. After just a few months with Fatimah, he's now putting sentences together and communicating his needs. The transformation has been incredible. She truly understands children.",
    rating: 5,
  },
  {
    name: "Ahmad K.",
    role: "Adult Patient",
    text: "After my stroke, I struggled with speech. Fatimah's patience and expertise helped me regain my confidence in communication. Her approach is both professional and deeply compassionate.",
    rating: 5,
  },
  {
    name: "Nour H.",
    role: "Parent",
    text: "What sets Kallemni apart is the personalized attention. Fatimah doesn't just treat symptoms — she understands the whole child. My daughter looks forward to every session. The online option has been a lifesaver for our busy schedule.",
    rating: 5,
  },
  {
    name: "Layla R.",
    role: "Parent",
    text: "We traveled from Beirut specifically for Fatimah's expertise. Her assessment was thorough and her therapy plan was clear and achievable. Within weeks, we noticed significant improvements in our son's articulation.",
    rating: 5,
  },
  {
    name: "Hassan D.",
    role: "Adult Patient",
    text: "I had voice issues that affected my work as a teacher. Fatimah's voice therapy program was exactly what I needed. She provided practical exercises and the results have been remarkable.",
    rating: 5,
  },
];

export default function Testimonials() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const [current, setCurrent] = useState(0);

  const next = () => setCurrent((c) => (c + 1) % testimonials.length);
  const prev = () => setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length);

  return (
    <section id="testimonials" ref={ref} className="relative py-24 lg:py-32 overflow-hidden" style={{ backgroundColor: "#FDFAF5" }}>
      {/* Subtle decorative shapes */}
      <div className="absolute top-20 right-10 w-64 h-64 rounded-full blur-3xl" style={{ backgroundColor: "rgba(232, 184, 75, 0.05)" }} />
      <div className="absolute bottom-20 left-10 w-80 h-80 rounded-full blur-3xl" style={{ backgroundColor: "rgba(58, 124, 165, 0.04)" }} />

      <div className="container relative z-10">
        {/* Section header */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          custom={0}
          className="text-center mb-16 max-w-2xl mx-auto"
        >
          <span className="inline-block px-4 py-1.5 rounded-full text-sm font-body font-medium tracking-wide mb-4" style={{ backgroundColor: "rgba(232, 184, 75, 0.12)", color: "#D4A63D" }}>
            Testimonials
          </span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold leading-tight mb-4" style={{ color: "#2B6E99" }}>
            Stories of{" "}
            <span className="italic" style={{ color: "#E8B84B" }}>Transformation</span>
          </h2>
          <p className="font-body text-foreground/60 text-base leading-relaxed">
            Hear from the families and individuals whose lives have been changed through the power of speech therapy.
          </p>
        </motion.div>

        {/* Desktop: Grid of 3 visible */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="hidden lg:grid lg:grid-cols-3 gap-6"
        >
          {testimonials.slice(0, 3).map((t, i) => (
            <motion.div
              key={i}
              variants={staggerItem}
              whileHover={{ y: -4, transition: { duration: 0.3 } }}
              className="relative bg-white rounded-2xl p-7 shadow-sm hover:shadow-lg transition-all duration-500 border border-[#E8D5B8]/30"
            >
              {/* Quote icon */}
              <div className="absolute -top-4 left-6">
                <div className="w-8 h-8 rounded-full flex items-center justify-center shadow-md" style={{ backgroundColor: "#E8B84B" }}>
                  <Quote size={14} className="text-white" />
                </div>
              </div>

              {/* Stars */}
              <div className="flex gap-1 mb-4 mt-2">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <svg key={j} width="16" height="16" viewBox="0 0 24 24" fill="#E8B84B" stroke="none">
                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                  </svg>
                ))}
              </div>

              {/* Text */}
              <p className="font-body text-sm text-foreground/65 leading-relaxed mb-6 italic">
                "{t.text}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-3 pt-4 border-t border-[#E8D5B8]/30">
                <div className="w-10 h-10 rounded-full flex items-center justify-center text-white font-body font-bold text-sm" style={{ background: "linear-gradient(135deg, #3A7CA5, #5A9BC7)" }}>
                  {t.name.charAt(0)}
                </div>
                <div>
                  <p className="font-body font-semibold text-sm" style={{ color: "#2B6E99" }}>{t.name}</p>
                  <p className="font-body text-xs text-muted-foreground">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Mobile: Carousel */}
        <div className="lg:hidden">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="relative bg-white rounded-2xl p-7 shadow-sm border border-[#E8D5B8]/30"
          >
            <div className="absolute -top-4 left-6">
              <div className="w-8 h-8 rounded-full flex items-center justify-center shadow-md" style={{ backgroundColor: "#E8B84B" }}>
                <Quote size={14} className="text-white" />
              </div>
            </div>

            <div className="flex gap-1 mb-4 mt-2">
              {Array.from({ length: testimonials[current].rating }).map((_, j) => (
                <svg key={j} width="16" height="16" viewBox="0 0 24 24" fill="#E8B84B" stroke="none">
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                </svg>
              ))}
            </div>

            <p className="font-body text-sm text-foreground/65 leading-relaxed mb-6 italic min-h-[100px]">
              "{testimonials[current].text}"
            </p>

            <div className="flex items-center gap-3 pt-4 border-t border-[#E8D5B8]/30">
              <div className="w-10 h-10 rounded-full flex items-center justify-center text-white font-body font-bold text-sm" style={{ background: "linear-gradient(135deg, #3A7CA5, #5A9BC7)" }}>
                {testimonials[current].name.charAt(0)}
              </div>
              <div>
                <p className="font-body font-semibold text-sm" style={{ color: "#2B6E99" }}>{testimonials[current].name}</p>
                <p className="font-body text-xs text-muted-foreground">{testimonials[current].role}</p>
              </div>
            </div>
          </motion.div>

          {/* Carousel controls */}
          <div className="flex items-center justify-center gap-4 mt-6">
            <button onClick={prev} className="w-10 h-10 rounded-full bg-white border border-[#E8D5B8]/40 flex items-center justify-center hover:bg-[#F5EDE0] transition-colors">
              <ChevronLeft size={18} style={{ color: "#2B6E99" }} />
            </button>
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    i === current ? "w-6" : ""
                  }`}
                  style={{ backgroundColor: i === current ? "#3A7CA5" : "#E8D5B8" }}
                />
              ))}
            </div>
            <button onClick={next} className="w-10 h-10 rounded-full bg-white border border-[#E8D5B8]/40 flex items-center justify-center hover:bg-[#F5EDE0] transition-colors">
              <ChevronRight size={18} style={{ color: "#2B6E99" }} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
