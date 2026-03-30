/*
 * Design: Organic Warmth — Hero Section
 * Asymmetric layout with left-heavy text, right image.
 * Sound wave animation at bottom. Letter-by-letter reveal.
 * Parallax on background. Magnetic CTA button.
 */
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import SoundWave from "../SoundWave";

const HERO_IMAGE = "https://d2xsxph8kpxj0f.cloudfront.net/310419663028315716/DjVbgn7p6ZCXdG7F2JZ6tw/hero-main-5joxyq6ter5fS54FWZBFqh.webp";

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "15%"]);

  const titleWords = "Where Every Voice Finds Its Strength".split(" ");

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{ backgroundColor: "#FFF8F0" }}
    >
      {/* Background image with parallax */}
      <motion.div
        className="absolute inset-0 z-0"
        style={{ y: bgY }}
      >
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url(${HERO_IMAGE})`,
            filter: "brightness(0.4)",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#1B4D4A]/80 via-[#1B4D4A]/50 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#FFF8F0] via-transparent to-transparent" />
      </motion.div>

      {/* Sound wave at bottom */}
      <div className="absolute bottom-0 left-0 right-0 z-10">
        <SoundWave color="#FFF8F0" opacity={0.6} />
      </div>

      {/* Content */}
      <motion.div
        className="container relative z-20 pt-32 pb-40 lg:pt-40 lg:pb-48"
        style={{ y: textY }}
      >
        <div className="max-w-3xl">
          {/* Arabic subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="font-arabic text-lg text-white/80 mb-4 tracking-wide"
            dir="rtl"
          >
            كلّمني — عيادة النّطق واللّغة
          </motion.p>

          {/* Main heading with word-by-word animation */}
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-[1.1] mb-6">
            {titleWords.map((word, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, y: 40, filter: "blur(8px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{
                  duration: 0.6,
                  delay: 0.4 + i * 0.1,
                  ease: [0.25, 0.4, 0.25, 1],
                }}
                className="inline-block mr-[0.3em]"
              >
                {word === "Voice" ? (
                  <span className="text-terracotta-light italic">{word}</span>
                ) : word === "Strength" ? (
                  <span className="text-terracotta-light">{word}</span>
                ) : (
                  word
                )}
              </motion.span>
            ))}
          </h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 1.2 }}
            className="font-body text-lg md:text-xl text-white/80 max-w-xl mb-10 leading-relaxed"
          >
            Expert speech-language pathology for children and adults. Helping families
            communicate with confidence through personalized, evidence-based therapy.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 1.5 }}
            className="flex flex-wrap gap-4"
          >
            <motion.a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
              }}
              whileHover={{ scale: 1.05, boxShadow: "0 20px 40px rgba(27, 77, 74, 0.3)" }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-2 px-8 py-4 bg-terracotta text-white font-body font-semibold rounded-full text-base shadow-lg shadow-terracotta/25 hover:bg-terracotta-light transition-colors duration-300"
            >
              Book a Consultation
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </motion.a>
            <motion.a
              href="#services"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector("#services")?.scrollIntoView({ behavior: "smooth" });
              }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-2 px-8 py-4 bg-white/15 backdrop-blur-sm text-white font-body font-semibold rounded-full text-base border border-white/25 hover:bg-white/25 transition-all duration-300"
            >
              Explore Services
            </motion.a>
          </motion.div>

          {/* Stats strip */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 1.8 }}
            className="flex flex-wrap gap-8 mt-14"
          >
            {[
              { number: "85+", label: "Families Helped" },
              { number: "2+", label: "Years Experience" },
              { number: "100%", label: "Personalized Care" },
            ].map((stat, i) => (
              <div key={i} className="flex items-center gap-3">
                <span className="font-display text-3xl font-bold text-terracotta-light">{stat.number}</span>
                <span className="font-body text-sm text-white/70 leading-tight">{stat.label}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
