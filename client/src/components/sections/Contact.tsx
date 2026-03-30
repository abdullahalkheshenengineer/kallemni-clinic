/*
 * Design: Organic Warmth — Contact Section
 * Two-column: Contact form left, info + map right.
 * Warm ivory background. Organic decorations.
 */
import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { fadeUp, slideInLeft, slideInRight } from "@/hooks/useAnimations";
import { MapPin, Phone, Clock, Instagram, Mail } from "lucide-react";
import { toast } from "sonner";

export default function Contact() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Thank you for your message! We'll get back to you soon via WhatsApp.");
    setFormData({ name: "", email: "", phone: "", message: "" });
  };

  return (
    <section id="contact" ref={ref} className="relative py-24 lg:py-32 overflow-hidden" style={{ backgroundColor: "#FFF8F0" }}>
      {/* Decorative blobs */}
      <div className="absolute top-20 left-0 w-80 h-80 rounded-full bg-teal/5 blur-3xl" />
      <div className="absolute bottom-20 right-0 w-72 h-72 rounded-full bg-terracotta/5 blur-3xl" />

      <div className="container relative z-10">
        {/* Section header */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          custom={0}
          className="text-center mb-16 max-w-2xl mx-auto"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-terracotta/10 text-terracotta text-sm font-body font-medium tracking-wide mb-4">
            Get in Touch
          </span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-teal-dark leading-tight mb-4">
            Start Your{" "}
            <span className="text-terracotta italic">Journey Today</span>
          </h2>
          <p className="font-body text-foreground/65 text-base leading-relaxed">
            Ready to take the first step? Reach out for a consultation — we're here to listen and help.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Contact form */}
          <motion.div
            variants={slideInLeft}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            custom={0.1}
          >
            <form onSubmit={handleSubmit} className="bg-white rounded-2xl p-8 shadow-sm border border-sand/50 space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="block font-body text-sm font-medium text-teal-dark mb-2">Full Name</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Your name"
                    required
                    className="w-full px-4 py-3 rounded-xl border border-sand bg-ivory/50 font-body text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-teal/30 focus:border-teal transition-all duration-300"
                  />
                </div>
                <div>
                  <label className="block font-body text-sm font-medium text-teal-dark mb-2">Email</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="your@email.com"
                    className="w-full px-4 py-3 rounded-xl border border-sand bg-ivory/50 font-body text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-teal/30 focus:border-teal transition-all duration-300"
                  />
                </div>
              </div>
              <div>
                <label className="block font-body text-sm font-medium text-teal-dark mb-2">Phone Number</label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="+961 XX XXX XXX"
                  className="w-full px-4 py-3 rounded-xl border border-sand bg-ivory/50 font-body text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-teal/30 focus:border-teal transition-all duration-300"
                />
              </div>
              <div>
                <label className="block font-body text-sm font-medium text-teal-dark mb-2">Message</label>
                <textarea
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Tell us about your concerns or questions..."
                  rows={4}
                  required
                  className="w-full px-4 py-3 rounded-xl border border-sand bg-ivory/50 font-body text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-teal/30 focus:border-teal transition-all duration-300 resize-none"
                />
              </div>
              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full py-3.5 bg-teal text-white font-body font-semibold rounded-xl hover:bg-teal-dark transition-colors duration-300 shadow-md shadow-teal/20"
              >
                Send Message
              </motion.button>
              <p className="text-center font-body text-xs text-muted-foreground">
                Or reach us directly via WhatsApp for faster response
              </p>
            </form>
          </motion.div>

          {/* Contact info */}
          <motion.div
            variants={slideInRight}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            custom={0.2}
            className="space-y-6"
          >
            {/* Info cards */}
            <div className="space-y-4">
              {[
                {
                  icon: MapPin,
                  title: "Visit Us",
                  details: ["Al-Mushrefiyeh, Choueifat", "Lebanon"],
                  color: "bg-teal/10 text-teal",
                },
                {
                  icon: Phone,
                  title: "WhatsApp",
                  details: ["Book via WhatsApp", "Tap the green button below"],
                  color: "bg-terracotta/10 text-terracotta",
                },
                {
                  icon: Clock,
                  title: "Working Hours",
                  details: ["Mon - Fri: 9:00 AM - 6:00 PM", "Sat: 9:00 AM - 2:00 PM"],
                  color: "bg-sage/20 text-teal-dark",
                },
                {
                  icon: Instagram,
                  title: "Follow Us",
                  details: ["@kallemniclinic"],
                  link: "https://www.instagram.com/kallemniclinic/",
                  color: "bg-terracotta/10 text-terracotta",
                },
              ].map((item, i) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: 20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 0.4 + i * 0.1, duration: 0.5 }}
                    className="flex items-start gap-4 p-4 bg-white rounded-xl border border-sand/50 hover:shadow-md transition-all duration-300 group"
                  >
                    <div className={`w-12 h-12 rounded-xl ${item.color} flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300`}>
                      <Icon size={22} />
                    </div>
                    <div>
                      <p className="font-body font-semibold text-sm text-teal-dark">{item.title}</p>
                      {item.details.map((d, j) => (
                        item.link ? (
                          <a
                            key={j}
                            href={item.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-body text-sm text-terracotta hover:underline"
                          >
                            {d}
                          </a>
                        ) : (
                          <p key={j} className="font-body text-sm text-foreground/60">{d}</p>
                        )
                      ))}
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Map placeholder */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.8, duration: 0.6 }}
              className="rounded-2xl overflow-hidden border border-sand/50 shadow-sm h-48"
            >
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d13258.74!2d35.49!3d33.82!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x151f3d0b0b0b0b0b%3A0x0!2sChoueifat%2C%20Lebanon!5e0!3m2!1sen!2slb!4v1"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Kallemni Clinic Location"
              />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
