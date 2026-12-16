/*
 * Kallemni Clinic — Contact Section
 * Cohesive palette: sky blue + amber/gold
 * Background: warm sand (#F5EDE0) for rhythm before footer.
 * WhatsApp-only contact. Two locations. No form.
 */
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { fadeUp, slideInLeft, slideInRight } from "@/hooks/useAnimations";
import { MapPin, Clock, Instagram } from "lucide-react";

const WHATSAPP_URL = "https://wa.me/96178936862?text=%D9%85%D8%B1%D8%AD%D8%A8%D9%8B%D8%A7!%20%D8%A3%D9%88%D8%AF%D9%91%20%D8%AD%D8%AC%D8%B2%20%D8%A7%D8%B3%D8%AA%D8%B4%D8%A7%D8%B1%D8%A9%20%D9%81%D9%8A%20%D8%B9%D9%8A%D8%A7%D8%AF%D8%A9%20%D9%83%D9%84%D9%91%D9%85%D9%86%D9%8A.";

export default function Contact() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="contact" ref={ref} className="relative py-24 lg:py-32 overflow-hidden" style={{ backgroundColor: "#F5EDE0" }}>
      {/* Smooth wave from cream above */}
      <div className="absolute top-0 left-0 right-0 -translate-y-[1px]">
        <svg viewBox="0 0 1440 60" preserveAspectRatio="none" className="w-full h-12 lg:h-16">
          <path d="M0,60 C360,20 720,50 1080,10 C1260,0 1380,30 1440,20 L1440,0 L0,0 Z" fill="#FDFAF5" />
        </svg>
      </div>

      {/* Decorative blobs */}
      <div className="absolute top-20 left-0 w-80 h-80 rounded-full blur-3xl" style={{ backgroundColor: "rgba(58, 124, 165, 0.04)" }} />
      <div className="absolute bottom-20 right-0 w-72 h-72 rounded-full blur-3xl" style={{ backgroundColor: "rgba(232, 184, 75, 0.04)" }} />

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
            Get in Touch
          </span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold leading-tight mb-4" style={{ color: "#2B6E99" }}>
            Start Your{" "}
            <span className="italic" style={{ color: "#E8B84B" }}>Journey Today</span>
          </h2>
          <p className="font-body text-foreground/60 text-base leading-relaxed">
            Ready to take the first step? Reach out for a consultation — we're here to listen and help.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Left: WhatsApp CTA + Info */}
          <motion.div
            variants={slideInLeft}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            custom={0.1}
            className="space-y-8"
          >
            {/* WhatsApp CTA Card */}
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-[#E8D5B8]/30">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-14 h-14 rounded-2xl flex items-center justify-center" style={{ backgroundColor: "rgba(37, 211, 102, 0.1)" }}>
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="#25D366">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-display text-xl font-semibold" style={{ color: "#2B6E99" }}>Book via WhatsApp</h3>
                  <p className="font-body text-sm text-muted-foreground">Fastest way to reach us</p>
                </div>
              </div>
              <p className="font-body text-sm text-foreground/60 leading-relaxed mb-6">
                Send us a message on WhatsApp to book a consultation, ask questions, or learn more about our services. We typically respond within a few hours.
              </p>
              <motion.a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full flex items-center justify-center gap-2 py-3.5 text-white font-body font-semibold rounded-xl transition-colors duration-300 shadow-md"
                style={{ backgroundColor: "#25D366", boxShadow: "0 4px 14px rgba(37, 211, 102, 0.2)" }}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="white">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                Chat on WhatsApp
              </motion.a>
              <p className="text-center font-body text-xs text-muted-foreground mt-3" dir="rtl">
                تواصل معنا عبر واتساب لحجز استشارة
              </p>
            </div>

            {/* Info cards */}
            <div className="space-y-4">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.4, duration: 0.5 }}
                className="flex items-start gap-4 p-4 bg-white rounded-xl border border-[#E8D5B8]/30 hover:shadow-md transition-all duration-300 group"
              >
                <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300" style={{ backgroundColor: "rgba(58, 124, 165, 0.08)", color: "#3A7CA5" }}>
                  <Clock size={22} />
                </div>
                <div>
                  <p className="font-body font-semibold text-sm" style={{ color: "#2B6E99" }}>Working Hours</p>
                  <p className="font-body text-sm text-foreground/55">Mon - Fri: 9:00 AM - 6:00 PM</p>
                  <p className="font-body text-sm text-foreground/55">Sat: 9:00 AM - 2:00 PM</p>
                </div>
              </motion.div>

              <motion.a
                href="https://www.instagram.com/kallemniclinic/"
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, x: -20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.5, duration: 0.5 }}
                className="flex items-start gap-4 p-4 bg-white rounded-xl border border-[#E8D5B8]/30 hover:shadow-md transition-all duration-300 group"
              >
                <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300" style={{ backgroundColor: "rgba(232, 184, 75, 0.1)", color: "#E8B84B" }}>
                  <Instagram size={22} />
                </div>
                <div>
                  <p className="font-body font-semibold text-sm" style={{ color: "#2B6E99" }}>Follow Us</p>
                  <p className="font-body text-sm" style={{ color: "#E8B84B" }}>@kallemniclinic</p>
                </div>
              </motion.a>
            </div>
          </motion.div>

          {/* Right: Locations + Map */}
          <motion.div
            variants={slideInRight}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            custom={0.2}
            className="space-y-6"
          >
            {/* Location cards */}
            <div className="space-y-4">
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.3, duration: 0.5 }}
                className="p-5 bg-white rounded-xl border border-[#E8D5B8]/30 hover:shadow-md transition-all duration-300 group"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300" style={{ backgroundColor: "rgba(58, 124, 165, 0.08)", color: "#3A7CA5" }}>
                    <MapPin size={22} />
                  </div>
                  <div>
                    <p className="font-body font-semibold text-sm" style={{ color: "#2B6E99" }}>المشرفية — Mocharafieh</p>
                    <p className="font-body text-sm text-foreground/55">Beirut, Lebanon</p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.4, duration: 0.5 }}
                className="p-5 bg-white rounded-xl border border-[#E8D5B8]/30 hover:shadow-md transition-all duration-300 group"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300" style={{ backgroundColor: "rgba(232, 184, 75, 0.1)", color: "#E8B84B" }}>
                    <MapPin size={22} />
                  </div>
                  <div>
                    <p className="font-body font-semibold text-sm" style={{ color: "#2B6E99" }}>الشويفات — Choueifat</p>
                    <p className="font-body text-sm text-foreground/55">Mount Lebanon, Lebanon</p>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Map */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.6, duration: 0.6 }}
              className="rounded-2xl overflow-hidden border border-[#E8D5B8]/30 shadow-sm h-64"
            >
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d26517.48!2d35.49!3d33.82!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x151f3d0b0b0b0b0b%3A0x0!2sChoueifat%2C%20Lebanon!5e0!3m2!1sen!2slb!4v1"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Kallemni Clinic Location"
              />
            </motion.div>

            {/* Online sessions note */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.7, duration: 0.5 }}
              className="p-4 rounded-xl text-center" style={{ backgroundColor: "rgba(58, 124, 165, 0.06)" }}
            >
              <p className="font-body text-sm" style={{ color: "#3A7CA5" }}>
                Online consultations available for families everywhere
              </p>
              <p className="font-arabic text-xs mt-1" style={{ color: "#3A7CA5" }} dir="rtl">
                استشارات أونلاين متاحة لجميع العائلات
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
