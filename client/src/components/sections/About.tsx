/*
 * Kallemni Clinic — About Section
 * Cohesive palette: sky blue + amber/gold
 * Asymmetric two-column layout. Image left, text right.
 * Background: warm cream (#FDFAF5) for smooth flow from Hero.
 */
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { fadeUp, slideInLeft, slideInRight } from "@/hooks/useAnimations";
import ABOUT_IMAGE from "@/assets/about-therapist.webp";


export default function About() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" ref={ref} className="relative py-24 lg:py-32 overflow-hidden" style={{ backgroundColor: "#FDFAF5" }}>
      {/* Decorative organic shapes — warm tones */}
      <div className="absolute top-20 right-0 w-96 h-96 rounded-full blur-3xl -translate-x-1/2" style={{ backgroundColor: "rgba(58, 124, 165, 0.04)" }} />
      <div className="absolute bottom-20 left-0 w-72 h-72 rounded-full blur-3xl translate-x-1/3" style={{ backgroundColor: "rgba(232, 184, 75, 0.04)" }} />

      <div className="container">
        {/* Section label */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          custom={0}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full text-sm font-body font-medium tracking-wide mb-4" style={{ backgroundColor: "rgba(58, 124, 165, 0.08)", color: "#3A7CA5" }}>
            About the Clinic
          </span>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image column */}
          <motion.div
            variants={slideInLeft}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            custom={0.1}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl" style={{ boxShadow: "0 25px 50px rgba(58, 124, 165, 0.08)" }}>
              <img
                src={ABOUT_IMAGE}
                alt="Speech therapy tools and workspace at Kallemni Clinic"
                className="w-full h-[500px] object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#2B6E99]/15 to-transparent" />
            </div>
            {/* Floating badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.6, duration: 0.5, ease: [0.34, 1.56, 0.64, 1] }}
              className="absolute -bottom-6 -right-4 lg:right-8 bg-white rounded-2xl p-5 shadow-xl border border-[#E8D5B8]/30"
            >
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{ backgroundColor: "rgba(232, 184, 75, 0.12)" }}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#E8B84B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                    <polyline points="22 4 12 14.01 9 11.01" />
                  </svg>
                </div>
                <div>
                  <p className="font-display text-2xl font-bold" style={{ color: "#2B6E99" }}>85+</p>
                  <p className="font-body text-xs text-muted-foreground">Families Helped</p>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Text column */}
          <motion.div
            variants={slideInRight}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            custom={0.2}
          >
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold leading-tight mb-6" style={{ color: "#2B6E99" }}>
              Empowering Communication,{" "}
              <span className="italic" style={{ color: "#E8B84B" }}>One Voice at a Time</span>
            </h2>

            <div className="space-y-5 font-body text-foreground/70 leading-relaxed text-base">
              <p>
                Kallemni Clinic was founded by <strong className="text-foreground">Fatimah Alzahraa Zein</strong>, a certified
                Speech-Language Pathologist with deep experience working with both children and adults in clinical and acute care settings.
              </p>
              <p>
                The name <em className="font-arabic" style={{ color: "#3A7CA5" }}>"كلّمني"</em> means <em>"Talk to me"</em> in Arabic — a heartfelt
                invitation that captures the essence of what we do. We believe every individual deserves the ability to express
                themselves, connect with others, and be heard.
              </p>
              <p>
                With clinics in <strong>المشرفية</strong> (Mocharafieh, Beirut) and <strong>الشويفات</strong> (Choueifat), we offer both in-clinic and online consultations, making expert
                speech therapy accessible to families wherever they are.
              </p>
            </div>

            {/* Credentials — clean minimal cards with left accent */}
            <div className="mt-8 grid grid-cols-2 gap-4">
              {[
                { title: "Certified SLP", desc: "Licensed Speech-Language Pathologist", accent: "#3A7CA5" },
                { title: "Pediatric Care", desc: "Specialized in child development", accent: "#E8B84B" },
                { title: "Adult Therapy", desc: "Acute & clinical rehabilitation", accent: "#C23B4F" },
                { title: "Online Sessions", desc: "Virtual consultations available", accent: "#3A7CA5" },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.5 + i * 0.1, duration: 0.5 }}
                  className="p-3 rounded-xl transition-colors duration-300 border-l-[3px] bg-white/60"
                  style={{ borderLeftColor: item.accent }}
                >
                  <p className="font-body font-semibold text-sm" style={{ color: "#2B6E99" }}>{item.title}</p>
                  <p className="font-body text-xs text-muted-foreground">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
