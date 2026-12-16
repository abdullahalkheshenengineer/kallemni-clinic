/*
 * Kallemni Clinic — Hero Section
 * Cohesive palette: sky blue + amber/gold
 * Parallax, word-by-word reveal, sound wave animation.
 */
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import SoundWave from "../SoundWave";
import HERO_IMAGE from "@/assets/hero-main.webp";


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
            filter: "brightness(0.3)",
          }}
        />
        {/* Cohesive gradient overlay — warm blue to transparent */}
        <div className="absolute inset-0" style={{ background: "linear-gradient(135deg, rgba(43, 110, 153, 0.75) 0%, rgba(58, 124, 165, 0.45) 50%, rgba(232, 184, 75, 0.15) 100%)" }} />
        {/* Bottom fade to cream for smooth section transition */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#FDFAF5] via-transparent to-transparent" />
      </motion.div>

      {/* Sound wave at bottom */}
      <div className="absolute bottom-0 left-0 right-0 z-10">
        <SoundWave color="#FDFAF5" opacity={0.6} />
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
                  <span style={{ color: "#E8B84B" }} className="italic">{word}</span>
                ) : word === "Strength" ? (
                  <span style={{ color: "#E8B84B" }}>{word}</span>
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
              href="https://wa.me/96178936862"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05, boxShadow: "0 20px 40px rgba(232, 184, 75, 0.35)" }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-2 px-8 py-4 text-white font-body font-semibold rounded-full text-base shadow-lg"
              style={{ backgroundColor: "#E8B84B", boxShadow: "0 8px 24px rgba(232, 184, 75, 0.3)" }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="white">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              Book a Consultation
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
                <span className="font-display text-3xl font-bold" style={{ color: "#E8B84B" }}>{stat.number}</span>
                <span className="font-body text-sm text-white/70 leading-tight">{stat.label}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
