/*
 * Design: Organic Warmth — Impact Section
 * Full-width teal background with animated counters.
 * Sound wave pattern overlay. Warm, inviting feel.
 */
import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import SoundWave from "../SoundWave";

const SERVICES_BG = "https://d2xsxph8kpxj0f.cloudfront.net/310419663028315716/DjVbgn7p6ZCXdG7F2JZ6tw/services-bg-fjtGUr2ABkvLt6BfA5muAc.webp";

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
  { number: 85, suffix: "+", label: "Families Helped", description: "Children and adults finding their voice" },
  { number: 2, suffix: "+", label: "Years of Expertise", description: "Dedicated to speech-language pathology" },
  { number: 4, suffix: "", label: "Therapy Areas", description: "Communication, speech, swallowing, voice" },
  { number: 100, suffix: "%", label: "Personalized Care", description: "Every plan tailored to your needs" },
];

export default function Impact() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className="relative py-24 lg:py-28 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-15"
          style={{ backgroundImage: `url(${SERVICES_BG})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#1B4D4A] via-[#1B4D4A] to-[#2A6B68]" />
      </div>

      {/* Sound wave overlay */}
      <div className="absolute bottom-0 left-0 right-0">
        <SoundWave color="#FFF8F0" opacity={0.08} />
      </div>

      <div className="container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <h2 className="font-display text-3xl md:text-4xl font-bold text-white leading-tight mb-3">
            Making a <span className="text-terracotta-light italic">Real Difference</span>
          </h2>
          <p className="font-body text-white/60 text-base max-w-lg mx-auto">
            Every number represents a family whose life has been transformed through the power of communication.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2 + i * 0.1, duration: 0.6 }}
              className="text-center group"
            >
              <div className="relative inline-block mb-3">
                <span className="font-display text-5xl md:text-6xl font-bold text-white group-hover:text-terracotta-light transition-colors duration-300">
                  <AnimatedCounter end={stat.number} suffix={stat.suffix} />
                </span>
              </div>
              <p className="font-body font-semibold text-white/90 text-sm mb-1">{stat.label}</p>
              <p className="font-body text-white/50 text-xs leading-relaxed">{stat.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
