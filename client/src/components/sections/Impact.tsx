/*
 * Kallemni Clinic — Impact Section
 * Cohesive palette: deep sky blue background for contrast break
 * Wave dividers top & bottom for smooth flow.
 * Animated counters on scroll.
 */
import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";

function AnimatedCounter({ end, suffix = "", duration = 2000 }: { end: number; suffix?: string; duration?: number }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref as React.RefObject<Element>, { once: true, margin: "-50px" });
  const hasStarted = useRef(false);

  useEffect(() => {
    if (!isInView || hasStarted.current) return;
    hasStarted.current = true;

    let startTime: number;
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * end));
      if (progress < 1) {
        requestAnimationFrame(step);
      }
    };
    requestAnimationFrame(step);
  }, [end, duration, isInView]);

  return (
    <span ref={ref}>
      {count}{suffix}
    </span>
  );
}

const stats = [
  { number: 85, suffix: "+", label: "Families Helped", labelAr: "عائلة ساعدناها", accent: "#E8B84B" },
  { number: 2, suffix: "+", label: "Years of Expertise", labelAr: "سنوات خبرة", accent: "white" },
  { number: 2, suffix: "", label: "Clinic Locations", labelAr: "فرعين", accent: "#E8B84B" },
  { number: 100, suffix: "%", label: "Personalized Care", labelAr: "رعاية شخصيّة", accent: "white" },
];

export default function Impact() {
  const ref = useRef<HTMLElement>(null);
  const isInView2 = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className="relative py-24 lg:py-28 overflow-hidden" style={{ backgroundColor: "#2B6E99" }}>
      {/* Top wave — smooth transition from warm section above */}
      <div className="absolute top-0 left-0 right-0 -translate-y-[1px]">
        <svg viewBox="0 0 1440 80" preserveAspectRatio="none" className="w-full h-16 lg:h-20">
          <path d="M0,80 C240,20 480,60 720,30 C960,0 1200,50 1440,20 L1440,0 L0,0 Z" fill="#FDFAF5" />
        </svg>
      </div>

      {/* Bottom wave — smooth transition to warm section below */}
      <div className="absolute bottom-0 left-0 right-0 translate-y-[1px]">
        <svg viewBox="0 0 1440 80" preserveAspectRatio="none" className="w-full h-16 lg:h-20" style={{ transform: "scaleY(-1)" }}>
          <path d="M0,80 C360,20 720,60 1080,20 C1260,0 1380,40 1440,30 L1440,0 L0,0 Z" fill="#FDFAF5" />
        </svg>
      </div>

      {/* Subtle decorative glows */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-80 h-80 rounded-full blur-3xl" style={{ backgroundColor: "rgba(232, 184, 75, 0.08)" }} />
      <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-60 h-60 rounded-full blur-3xl" style={{ backgroundColor: "rgba(255, 255, 255, 0.05)" }} />

      <div className="container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView2 ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <h2 className="font-display text-3xl md:text-4xl font-bold text-white leading-tight mb-3">
            Making a Real{" "}
            <span className="italic" style={{ color: "#E8B84B" }}>Difference</span>
          </h2>
          <p className="font-body text-white/60 text-base max-w-lg mx-auto">
            Every number represents a family whose life has been transformed through the power of communication.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView2 ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2 + i * 0.12, duration: 0.6 }}
              className="text-center"
            >
              <p className="font-display text-4xl md:text-5xl font-bold mb-2" style={{ color: stat.accent }}>
                <AnimatedCounter end={stat.number} suffix={stat.suffix} />
              </p>
              <p className="font-body text-sm text-white/80 mb-1">{stat.label}</p>
              <p className="font-arabic text-xs text-white/40" dir="rtl">{stat.labelAr}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
