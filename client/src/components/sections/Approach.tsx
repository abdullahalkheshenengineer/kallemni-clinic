/*
 * Kallemni Clinic — Approach Section
 * Cohesive palette: sky blue + amber/gold
 * Timeline/journey layout with real clinic photos from Instagram.
 */
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { fadeUp } from "@/hooks/useAnimations";
import CLINIC_THERAPY from "@/assets/clinic-room-interior.webp";
import CARD_GAME from "@/assets/child-card-game-therapy.webp";

/* Real clinic photos from Instagram story highlights */

const steps = [
  {
    number: "01",
    title: "Initial Assessment",
    titleAr: "التقييم الأوّلي",
    description: "A thorough evaluation of speech, language, communication, and swallowing abilities using standardized tools and clinical observation to understand your unique needs.",
    accent: "#3A7CA5",
  },
  {
    number: "02",
    title: "Personalized Plan",
    titleAr: "خطّة العلاج",
    description: "Based on assessment results, we create a customized therapy plan with clear, measurable goals tailored to your specific challenges and strengths.",
    accent: "#E8B84B",
  },
  {
    number: "03",
    title: "Evidence-Based Therapy",
    titleAr: "العلاج المبني على الأدلّة",
    description: "Engaging, research-backed therapy sessions that combine proven techniques with creative, interactive activities to maximize progress and motivation.",
    accent: "#C23B4F",
  },
  {
    number: "04",
    title: "Family Involvement",
    titleAr: "مشاركة الأهل",
    description: "We empower families with strategies, home exercises, and education to support continued growth between sessions and ensure lasting results.",
    accent: "#3A7CA5",
  },
  {
    number: "05",
    title: "Progress & Growth",
    titleAr: "التقدّم والنموّ",
    description: "Regular progress monitoring and plan adjustments ensure we're always moving toward your goals, celebrating milestones along the way.",
    accent: "#E8B84B",
  },
];

export default function Approach() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="approach" ref={ref} className="relative py-24 lg:py-32 overflow-hidden" style={{ backgroundColor: "#FDFAF5" }}>
      {/* Subtle warm gradient overlay for cohesion */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#F5EDE0]/30 to-transparent pointer-events-none" />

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
            Our Approach
          </span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold leading-tight mb-4" style={{ color: "#2B6E99" }}>
            Your Journey to{" "}
            <span className="italic" style={{ color: "#E8B84B" }}>Confident Communication</span>
          </h2>
          <p className="font-body text-foreground/60 text-base leading-relaxed">
            Every therapy journey is unique. Here's how we guide you from assessment to achievement,
            with compassion and expertise at every step.
          </p>
        </motion.div>

        {/* Two-column: Steps + Images */}
        <div className="grid lg:grid-cols-5 gap-12 items-start">
          {/* Steps timeline */}
          <div className="lg:col-span-3 relative">
            {/* Connecting line — smooth gradient */}
            <div className="absolute left-7 top-8 bottom-8 w-px hidden sm:block" style={{ background: "linear-gradient(to bottom, #3A7CA5, #E8B84B, #C23B4F, #3A7CA5, #E8B84B)" }} />

            <div className="space-y-6">
              {steps.map((step, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -30 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.2 + i * 0.12, duration: 0.6, ease: [0.25, 0.4, 0.25, 1] }}
                  className="flex gap-5 group"
                >
                  {/* Step number circle — filled with accent color */}
                  <div className="relative flex-shrink-0">
                    <div
                      className="w-14 h-14 rounded-full flex items-center justify-center shadow-md group-hover:shadow-lg transition-all duration-300 z-10 relative"
                      style={{ backgroundColor: step.accent, boxShadow: `0 4px 14px ${step.accent}30` }}
                    >
                      <span className="font-display text-lg font-bold text-white">{step.number}</span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-1 pb-2 pt-1">
                    <h3 className="font-display text-xl font-semibold mb-1 transition-colors duration-300" style={{ color: "#2B6E99" }}>
                      {step.title}
                    </h3>
                    <p className="font-arabic text-xs mb-2" dir="rtl" style={{ color: `${step.accent}` }}>
                      {step.titleAr}
                    </p>
                    <p className="font-body text-sm text-foreground/60 leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Images column — real clinic photos */}
          <div className="lg:col-span-2 space-y-6 sticky top-32">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.4, duration: 0.7 }}
              className="rounded-2xl overflow-hidden shadow-xl relative group"
              style={{ boxShadow: "0 20px 40px rgba(58, 124, 165, 0.12)" }}
            >
              <img
                src={CLINIC_THERAPY}
                alt="Real therapy session at Kallemni Clinic — therapist working with materials"
                className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-700"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#2B6E99]/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute bottom-3 left-3 px-3 py-1.5 rounded-full text-xs font-body font-medium text-white/90 backdrop-blur-sm" style={{ backgroundColor: "rgba(43, 110, 153, 0.6)" }}>
                Real Clinic Session
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.6, duration: 0.7 }}
              className="rounded-2xl overflow-hidden shadow-xl relative group"
              style={{ boxShadow: "0 20px 40px rgba(232, 184, 75, 0.12)" }}
            >
              <img
                src={CARD_GAME}
                alt="Play-based therapy at Kallemni Clinic — child engaging with card games"
                className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-700"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#E8B84B]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute bottom-3 left-3 px-3 py-1.5 rounded-full text-xs font-body font-medium text-white/90 backdrop-blur-sm" style={{ backgroundColor: "rgba(232, 184, 75, 0.6)" }}>
                Play-Based Therapy
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
