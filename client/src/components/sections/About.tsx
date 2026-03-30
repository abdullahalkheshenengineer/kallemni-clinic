/*
 * Design: Organic Warmth — About Section
 * Asymmetric two-column layout. Image left, text right.
 * Scroll-triggered animations. Organic shapes as decorations.
 */
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { fadeUp, slideInLeft, slideInRight } from "@/hooks/useAnimations";

const ABOUT_IMAGE = "https://d2xsxph8kpxj0f.cloudfront.net/310419663028315716/DjVbgn7p6ZCXdG7F2JZ6tw/about-therapist-i9MrQW9xfsHANyWEZrbsWN.webp";

export default function About() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" ref={ref} className="relative py-24 lg:py-32 overflow-hidden" style={{ backgroundColor: "#FFF8F0" }}>
      {/* Decorative organic shape */}
      <div className="absolute top-20 right-0 w-96 h-96 rounded-full bg-teal/5 blur-3xl -translate-x-1/2" />
      <div className="absolute bottom-20 left-0 w-72 h-72 rounded-full bg-terracotta/5 blur-3xl translate-x-1/3" />

      <div className="container">
        {/* Section label */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          custom={0}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-teal/10 text-teal text-sm font-body font-medium tracking-wide mb-4">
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
            <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-teal/10">
              <img
                src={ABOUT_IMAGE}
                alt="Speech therapy tools and workspace at Kallemni Clinic"
                className="w-full h-[500px] object-cover"
                loading="lazy"
              />
              {/* Overlay gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-teal-dark/20 to-transparent" />
            </div>
            {/* Floating badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.6, duration: 0.5, ease: [0.34, 1.56, 0.64, 1] }}
              className="absolute -bottom-6 -right-4 lg:right-8 bg-white rounded-2xl p-5 shadow-xl shadow-teal/10 border border-sand/50"
            >
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-terracotta/10 flex items-center justify-center">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#C4704A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                    <polyline points="22 4 12 14.01 9 11.01" />
                  </svg>
                </div>
                <div>
                  <p className="font-display text-2xl font-bold text-teal-dark">85+</p>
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
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-teal-dark leading-tight mb-6">
              Empowering Communication,{" "}
              <span className="text-terracotta italic">One Voice at a Time</span>
            </h2>

            <div className="space-y-5 font-body text-foreground/75 leading-relaxed text-base">
              <p>
                Kallemni Clinic was founded by <strong className="text-foreground">Fatimah Alzahraa Zein</strong>, a certified
                Speech-Language Pathologist with deep experience working with both children and adults in clinical and acute care settings.
              </p>
              <p>
                The name <em className="font-arabic text-teal">"كلّمني"</em> means <em>"Talk to me"</em> in Arabic — a heartfelt
                invitation that captures the essence of what we do. We believe every individual deserves the ability to express
                themselves, connect with others, and be heard.
              </p>
              <p>
                Located in Al-Mushrefiyeh, Choueifat, Lebanon, we offer both in-clinic and online consultations, making expert
                speech therapy accessible to families wherever they are.
              </p>
            </div>

            {/* Credentials */}
            <div className="mt-8 grid grid-cols-2 gap-4">
              {[
                { icon: "🎓", title: "Certified SLP", desc: "Licensed Speech-Language Pathologist" },
                { icon: "👶", title: "Pediatric Care", desc: "Specialized in child development" },
                { icon: "🧑", title: "Adult Therapy", desc: "Acute & clinical rehabilitation" },
                { icon: "🌐", title: "Online Sessions", desc: "Virtual consultations available" },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.5 + i * 0.1, duration: 0.5 }}
                  className="flex items-start gap-3 p-3 rounded-xl bg-sand/50 hover:bg-sand transition-colors duration-300"
                >
                  <span className="text-xl mt-0.5">{item.icon}</span>
                  <div>
                    <p className="font-body font-semibold text-sm text-teal-dark">{item.title}</p>
                    <p className="font-body text-xs text-muted-foreground">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
