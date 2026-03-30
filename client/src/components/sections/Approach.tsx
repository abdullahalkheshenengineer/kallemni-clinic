/*
 * Design: Organic Warmth — Approach Section
 * Timeline/journey layout showing the therapy process.
 * Alternating left-right content with connecting line.
 */
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { fadeUp } from "@/hooks/useAnimations";

const CHILD_IMAGE = "https://d2xsxph8kpxj0f.cloudfront.net/310419663028315716/DjVbgn7p6ZCXdG7F2JZ6tw/child-therapy-35YSsDbNzMyAbyD3mZ8s67.webp";
const ADULT_IMAGE = "https://d2xsxph8kpxj0f.cloudfront.net/310419663028315716/DjVbgn7p6ZCXdG7F2JZ6tw/adult-therapy-WZLxcpjPXjBjrbjveruETx.webp";

const steps = [
  {
    number: "01",
    title: "Initial Assessment",
    description: "A thorough evaluation of speech, language, communication, and swallowing abilities using standardized tools and clinical observation to understand your unique needs.",
    icon: "🔍",
  },
  {
    number: "02",
    title: "Personalized Plan",
    description: "Based on assessment results, we create a customized therapy plan with clear, measurable goals tailored to your specific challenges and strengths.",
    icon: "📋",
  },
  {
    number: "03",
    title: "Evidence-Based Therapy",
    description: "Engaging, research-backed therapy sessions that combine proven techniques with creative, interactive activities to maximize progress and motivation.",
    icon: "✨",
  },
  {
    number: "04",
    title: "Family Involvement",
    description: "We empower families with strategies, home exercises, and education to support continued growth between sessions and ensure lasting results.",
    icon: "👨‍👩‍👧",
  },
  {
    number: "05",
    title: "Progress & Growth",
    description: "Regular progress monitoring and plan adjustments ensure we're always moving toward your goals, celebrating milestones along the way.",
    icon: "📈",
  },
];

export default function Approach() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="approach" ref={ref} className="relative py-24 lg:py-32 overflow-hidden" style={{ backgroundColor: "#FFF8F0" }}>
      {/* Decorative blobs */}
      <div className="absolute top-40 left-0 w-80 h-80 rounded-full bg-sage/10 blur-3xl" />
      <div className="absolute bottom-20 right-0 w-96 h-96 rounded-full bg-terracotta/5 blur-3xl" />

      <div className="container relative z-10">
        {/* Section header */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          custom={0}
          className="text-center mb-16 max-w-2xl mx-auto"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-terracotta/10 text-terracotta text-sm font-body font-medium tracking-wide mb-4">
            Our Approach
          </span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-teal-dark leading-tight mb-4">
            Your Journey to{" "}
            <span className="text-terracotta italic">Confident Communication</span>
          </h2>
          <p className="font-body text-foreground/65 text-base leading-relaxed">
            Every therapy journey is unique. Here's how we guide you from assessment to achievement,
            with compassion and expertise at every step.
          </p>
        </motion.div>

        {/* Two-column: Steps + Images */}
        <div className="grid lg:grid-cols-5 gap-12 items-start">
          {/* Steps timeline */}
          <div className="lg:col-span-3 relative">
            {/* Connecting line */}
            <div className="absolute left-7 top-8 bottom-8 w-px bg-gradient-to-b from-teal/30 via-terracotta/30 to-sage/30 hidden sm:block" />

            <div className="space-y-8">
              {steps.map((step, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -30 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.2 + i * 0.15, duration: 0.6, ease: [0.25, 0.4, 0.25, 1] }}
                  className="flex gap-5 group"
                >
                  {/* Step number circle */}
                  <div className="relative flex-shrink-0">
                    <div className="w-14 h-14 rounded-full bg-white border-2 border-sand flex items-center justify-center shadow-sm group-hover:border-teal group-hover:shadow-md transition-all duration-300 z-10 relative">
                      <span className="text-xl">{step.icon}</span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-1 pb-2">
                    <div className="flex items-baseline gap-3 mb-2">
                      <span className="font-body text-xs font-bold text-terracotta/60 tracking-widest uppercase">
                        Step {step.number}
                      </span>
                    </div>
                    <h3 className="font-display text-xl font-semibold text-teal-dark mb-2 group-hover:text-teal transition-colors duration-300">
                      {step.title}
                    </h3>
                    <p className="font-body text-sm text-foreground/65 leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Images column */}
          <div className="lg:col-span-2 space-y-6 sticky top-32">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.4, duration: 0.7 }}
              className="rounded-2xl overflow-hidden shadow-xl shadow-teal/10"
            >
              <img
                src={CHILD_IMAGE}
                alt="Speech therapy session with a child at Kallemni Clinic"
                className="w-full h-64 object-cover hover:scale-105 transition-transform duration-700"
                loading="lazy"
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.6, duration: 0.7 }}
              className="rounded-2xl overflow-hidden shadow-xl shadow-teal/10"
            >
              <img
                src={ADULT_IMAGE}
                alt="Adult speech therapy consultation at Kallemni Clinic"
                className="w-full h-64 object-cover hover:scale-105 transition-transform duration-700"
                loading="lazy"
              />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
