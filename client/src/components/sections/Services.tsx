/*
 * Design: Organic Warmth — Services Section
 * Staggered card grid with hover lift effects.
 * Each service has an icon, title, description.
 * Teal background with organic wave divider at top.
 */
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { staggerContainer, staggerItem, fadeUp } from "@/hooks/useAnimations";
import { MessageCircle, Mic, Utensils, Volume2, Globe, Baby } from "lucide-react";

const services = [
  {
    icon: MessageCircle,
    title: "Communication Skills",
    titleAr: "مهارات التّواصل",
    description: "Comprehensive assessment and therapy for language comprehension, expression, and social communication skills for all ages.",
    color: "bg-teal/10 text-teal",
  },
  {
    icon: Mic,
    title: "Speech & Articulation",
    titleAr: "النّطق",
    description: "Targeted therapy for speech sound disorders, phonological processes, and articulation challenges to improve clarity and confidence.",
    color: "bg-terracotta/10 text-terracotta",
  },
  {
    icon: Utensils,
    title: "Swallowing & Feeding",
    titleAr: "البلع",
    description: "Expert evaluation and treatment of dysphagia and feeding difficulties in both pediatric and adult populations.",
    color: "bg-sage/20 text-teal-dark",
  },
  {
    icon: Volume2,
    title: "Voice Therapy",
    titleAr: "الصوت",
    description: "Specialized voice assessment and rehabilitation for vocal cord dysfunction, hoarseness, and voice quality concerns.",
    color: "bg-terracotta/10 text-terracotta",
  },
  {
    icon: Globe,
    title: "Online Consultations",
    titleAr: "استشارة أونلاين",
    description: "Flexible virtual therapy sessions from the comfort of your home, maintaining the same quality of personalized care.",
    color: "bg-teal/10 text-teal",
  },
  {
    icon: Baby,
    title: "Early Intervention",
    titleAr: "التدخل المبكر",
    description: "Early identification and therapy for developmental speech and language delays in infants and toddlers.",
    color: "bg-sage/20 text-teal-dark",
  },
];

export default function Services() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="services" ref={ref} className="relative py-24 lg:py-32 overflow-hidden" style={{ backgroundColor: "#F5E6D3" }}>
      {/* Top wave divider */}
      <div className="absolute top-0 left-0 right-0 -translate-y-[1px]">
        <svg viewBox="0 0 1440 80" preserveAspectRatio="none" className="w-full h-16 lg:h-20">
          <path d="M0,80 C360,20 720,60 1080,20 C1260,0 1380,40 1440,30 L1440,0 L0,0 Z" fill="#FFF8F0" />
        </svg>
      </div>

      <div className="container relative z-10">
        {/* Section header */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          custom={0}
          className="text-center mb-16 max-w-2xl mx-auto"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-teal/10 text-teal text-sm font-body font-medium tracking-wide mb-4">
            Our Services
          </span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-teal-dark leading-tight mb-4">
            Comprehensive Speech &{" "}
            <span className="text-terracotta italic">Language Care</span>
          </h2>
          <p className="font-body text-foreground/65 text-base leading-relaxed">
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
          {services.map((service, i) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={i}
                variants={staggerItem}
                whileHover={{
                  y: -8,
                  transition: { duration: 0.3, ease: "easeOut" },
                }}
                className="group relative bg-white rounded-2xl p-7 shadow-sm hover:shadow-xl hover:shadow-teal/8 transition-all duration-500 border border-sand/50 overflow-hidden"
              >
                {/* Hover gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-teal/3 to-terracotta/3 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                <div className="relative z-10">
                  {/* Icon */}
                  <div className={`w-14 h-14 rounded-2xl ${service.color} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}>
                    <Icon size={26} />
                  </div>

                  {/* Title */}
                  <h3 className="font-display text-xl font-semibold text-teal-dark mb-1">
                    {service.title}
                  </h3>
                  <p className="font-arabic text-sm text-terracotta/80 mb-3" dir="rtl">
                    {service.titleAr}
                  </p>

                  {/* Description */}
                  <p className="font-body text-sm text-foreground/65 leading-relaxed">
                    {service.description}
                  </p>
                </div>

                {/* Bottom accent line */}
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-teal to-terracotta scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
