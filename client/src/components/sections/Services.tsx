/*
 * Kallemni Clinic — Services Section
 * Cohesive palette: sky blue + amber/gold
 * Beautiful filled gradient icons. Staggered card grid.
 */
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { staggerContainer, staggerItem, fadeUp } from "@/hooks/useAnimations";

const services = [
  {
    title: "Communication Skills",
    titleAr: "مهارات التّواصل",
    description: "Comprehensive assessment and therapy for language comprehension, expression, and social communication skills for all ages.",
    accent: "#3A7CA5",
    accentLight: "rgba(58, 124, 165, 0.10)",
    icon: (
      <svg width="32" height="32" viewBox="0 0 48 48" fill="none">
        <defs>
          <linearGradient id="comm-grad" x1="0" y1="0" x2="48" y2="48">
            <stop offset="0%" stopColor="#3A7CA5" />
            <stop offset="100%" stopColor="#5A9BC7" />
          </linearGradient>
        </defs>
        <rect x="4" y="8" width="28" height="22" rx="6" fill="url(#comm-grad)" opacity="0.85" />
        <rect x="16" y="18" width="28" height="22" rx="6" fill="url(#comm-grad)" opacity="0.5" />
        <circle cx="14" cy="19" r="2" fill="white" />
        <circle cx="20" cy="19" r="2" fill="white" />
        <circle cx="26" cy="19" r="2" fill="white" />
      </svg>
    ),
  },
  {
    title: "Speech & Articulation",
    titleAr: "النّطق",
    description: "Targeted therapy for speech sound disorders, phonological processes, and articulation challenges to improve clarity and confidence.",
    accent: "#E8B84B",
    accentLight: "rgba(232, 184, 75, 0.10)",
    icon: (
      <svg width="32" height="32" viewBox="0 0 48 48" fill="none">
        <defs>
          <linearGradient id="speech-grad" x1="0" y1="0" x2="48" y2="48">
            <stop offset="0%" stopColor="#E8B84B" />
            <stop offset="100%" stopColor="#F0D080" />
          </linearGradient>
        </defs>
        <circle cx="24" cy="24" r="18" fill="url(#speech-grad)" opacity="0.2" />
        <circle cx="24" cy="24" r="12" fill="url(#speech-grad)" opacity="0.4" />
        <circle cx="24" cy="24" r="6" fill="url(#speech-grad)" />
        <path d="M30 24c0-3.3-2.7-6-6-6" stroke="white" strokeWidth="2" strokeLinecap="round" />
        <path d="M34 24c0-5.5-4.5-10-10-10" stroke="#E8B84B" strokeWidth="1.5" strokeLinecap="round" opacity="0.5" />
        <path d="M38 24c0-7.7-6.3-14-14-14" stroke="#E8B84B" strokeWidth="1" strokeLinecap="round" opacity="0.3" />
      </svg>
    ),
  },
  {
    title: "Swallowing & Feeding",
    titleAr: "البلع والتّغذية",
    description: "Expert evaluation and treatment of dysphagia and feeding difficulties in both pediatric and adult populations.",
    accent: "#C23B4F",
    accentLight: "rgba(194, 59, 79, 0.08)",
    icon: (
      <svg width="32" height="32" viewBox="0 0 48 48" fill="none">
        <defs>
          <linearGradient id="swallow-grad" x1="0" y1="0" x2="48" y2="48">
            <stop offset="0%" stopColor="#C23B4F" />
            <stop offset="100%" stopColor="#E06070" />
          </linearGradient>
        </defs>
        <path d="M24 6C18 6 14 10 14 16c0 4 2 7 4 10l6 16 6-16c2-3 4-6 4-10 0-6-4-10-10-10z" fill="url(#swallow-grad)" opacity="0.15" />
        <path d="M24 10c-4 0-6 3-6 7 0 3 1.5 5 3 7.5L24 32l3-7.5c1.5-2.5 3-4.5 3-7.5 0-4-2-7-6-7z" fill="url(#swallow-grad)" opacity="0.6" />
        <circle cx="24" cy="17" r="3" fill="white" />
        <path d="M21 22c1.5 1.5 4.5 1.5 6 0" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: "Voice Therapy",
    titleAr: "علاج الصّوت",
    description: "Specialized voice assessment and rehabilitation for vocal cord dysfunction, hoarseness, and voice quality concerns.",
    accent: "#3A7CA5",
    accentLight: "rgba(58, 124, 165, 0.10)",
    icon: (
      <svg width="32" height="32" viewBox="0 0 48 48" fill="none">
        <defs>
          <linearGradient id="voice-grad" x1="0" y1="48" x2="48" y2="0">
            <stop offset="0%" stopColor="#3A7CA5" />
            <stop offset="100%" stopColor="#5A9BC7" />
          </linearGradient>
        </defs>
        <rect x="6" y="18" width="4" height="12" rx="2" fill="url(#voice-grad)" opacity="0.3" />
        <rect x="14" y="12" width="4" height="24" rx="2" fill="url(#voice-grad)" opacity="0.5" />
        <rect x="22" y="6" width="4" height="36" rx="2" fill="url(#voice-grad)" opacity="0.85" />
        <rect x="30" y="14" width="4" height="20" rx="2" fill="url(#voice-grad)" opacity="0.5" />
        <rect x="38" y="20" width="4" height="8" rx="2" fill="url(#voice-grad)" opacity="0.3" />
      </svg>
    ),
  },
  {
    title: "Online Consultations",
    titleAr: "استشارة أونلاين",
    description: "Flexible virtual therapy sessions from the comfort of your home, maintaining the same quality of personalized care.",
    accent: "#E8B84B",
    accentLight: "rgba(232, 184, 75, 0.10)",
    icon: (
      <svg width="32" height="32" viewBox="0 0 48 48" fill="none">
        <defs>
          <linearGradient id="online-grad" x1="0" y1="0" x2="48" y2="48">
            <stop offset="0%" stopColor="#E8B84B" />
            <stop offset="100%" stopColor="#F0D080" />
          </linearGradient>
        </defs>
        <rect x="6" y="8" width="36" height="24" rx="4" fill="url(#online-grad)" opacity="0.2" />
        <rect x="10" y="12" width="28" height="16" rx="2" fill="url(#online-grad)" opacity="0.5" />
        <circle cx="24" cy="20" r="5" fill="url(#online-grad)" />
        <circle cx="24" cy="20" r="3" fill="white" opacity="0.8" />
        <rect x="18" y="36" width="12" height="3" rx="1.5" fill="url(#online-grad)" opacity="0.4" />
        <rect x="22" y="32" width="4" height="4" fill="url(#online-grad)" opacity="0.3" />
      </svg>
    ),
  },
  {
    title: "Early Intervention",
    titleAr: "التدخّل المبكر",
    description: "Early identification and therapy for developmental speech and language delays in infants and toddlers.",
    accent: "#C23B4F",
    accentLight: "rgba(194, 59, 79, 0.08)",
    icon: (
      <svg width="32" height="32" viewBox="0 0 48 48" fill="none">
        <defs>
          <linearGradient id="early-grad" x1="0" y1="0" x2="48" y2="48">
            <stop offset="0%" stopColor="#C23B4F" />
            <stop offset="100%" stopColor="#E06070" />
          </linearGradient>
        </defs>
        <circle cx="24" cy="24" r="18" fill="url(#early-grad)" opacity="0.12" />
        <circle cx="24" cy="24" r="14" stroke="url(#early-grad)" strokeWidth="2" fill="none" opacity="0.4" />
        <path d="M24 14v10l6 4" stroke="url(#early-grad)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="24" cy="24" r="2.5" fill="url(#early-grad)" />
        <circle cx="36" cy="12" r="5" fill="url(#early-grad)" opacity="0.8" />
        <path d="M34 12h4M36 10v4" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
];

export default function Services() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="services" ref={ref} className="relative py-24 lg:py-32 overflow-hidden" style={{ backgroundColor: "#F5EDE0" }}>
      {/* Smooth wave divider from cream to sand */}
      <div className="absolute top-0 left-0 right-0 -translate-y-[1px]">
        <svg viewBox="0 0 1440 80" preserveAspectRatio="none" className="w-full h-16 lg:h-20">
          <path d="M0,80 C360,20 720,60 1080,20 C1260,0 1380,40 1440,30 L1440,0 L0,0 Z" fill="#FDFAF5" />
        </svg>
      </div>

      {/* Subtle warm radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full blur-3xl pointer-events-none" style={{ background: "radial-gradient(circle, rgba(232, 184, 75, 0.06) 0%, transparent 70%)" }} />

      <div className="container relative z-10">
        {/* Section header */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          custom={0}
          className="text-center mb-16 max-w-2xl mx-auto"
        >
          <span className="inline-block px-4 py-1.5 rounded-full text-sm font-body font-medium tracking-wide mb-4" style={{ backgroundColor: "rgba(58, 124, 165, 0.08)", color: "#3A7CA5" }}>
            Our Services
          </span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold leading-tight mb-4" style={{ color: "#2B6E99" }}>
            Comprehensive Speech &{" "}
            <span className="italic" style={{ color: "#E8B84B" }}>Language Care</span>
          </h2>
          <p className="font-body text-foreground/60 text-base leading-relaxed">
            From early intervention to adult rehabilitation, we provide evidence-based therapy
            tailored to each individual's unique needs and goals.
          </p>
        </motion.div>

        {/* Service cards grid */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {services.map((service, i) => (
            <motion.div
              key={i}
              variants={staggerItem}
              whileHover={{
                y: -8,
                transition: { duration: 0.3, ease: "easeOut" },
              }}
              className="group relative bg-white rounded-2xl p-7 shadow-sm hover:shadow-xl transition-all duration-500 border border-[#E8D5B8]/30 overflow-hidden"
            >
              {/* Hover gradient overlay */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" style={{ background: `linear-gradient(135deg, ${service.accent}05, ${service.accent}08)` }} />

              <div className="relative z-10">
                {/* Icon container */}
                <div
                  className="w-16 h-16 rounded-2xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300"
                  style={{ backgroundColor: service.accentLight }}
                >
                  {service.icon}
                </div>

                {/* Title */}
                <h3 className="font-display text-xl font-semibold mb-1" style={{ color: "#2B6E99" }}>
                  {service.title}
                </h3>
                <p className="font-arabic text-sm mb-3" dir="rtl" style={{ color: service.accent }}>
                  {service.titleAr}
                </p>

                {/* Description */}
                <p className="font-body text-sm text-foreground/60 leading-relaxed">
                  {service.description}
                </p>
              </div>

              {/* Bottom accent line */}
              <div
                className="absolute bottom-0 left-0 right-0 h-1 scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"
                style={{ background: `linear-gradient(to right, ${service.accent}, ${service.accent}60)` }}
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
