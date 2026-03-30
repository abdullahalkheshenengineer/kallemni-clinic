/*
 * Design: Organic Warmth — Footer
 * Dark teal background. Minimal, elegant layout.
 * Sound wave decoration at top.
 */
import { motion } from "framer-motion";
import { Instagram, Heart } from "lucide-react";
import SoundWave from "./SoundWave";

const footerLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Approach", href: "#approach" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  const handleClick = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="relative overflow-hidden" style={{ backgroundColor: "#1B4D4A" }}>
      {/* Top wave */}
      <div className="absolute top-0 left-0 right-0 -translate-y-[1px]">
        <svg viewBox="0 0 1440 60" preserveAspectRatio="none" className="w-full h-12">
          <path d="M0,60 C360,20 720,50 1080,10 C1260,0 1380,30 1440,20 L1440,0 L0,0 Z" fill="#FFF8F0" />
        </svg>
      </div>

      {/* Subtle sound wave */}
      <div className="absolute bottom-0 left-0 right-0 opacity-10">
        <SoundWave color="#FFF8F0" opacity={0.15} />
      </div>

      <div className="container relative z-10 pt-20 pb-8">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-full flex items-center justify-center bg-white/10 text-white font-display text-lg font-bold">
                K
              </div>
              <div>
                <span className="font-display text-xl font-semibold text-white tracking-tight">
                  Kallemni
                </span>
                <span className="block text-[10px] font-body text-white/50 tracking-widest uppercase">
                  Speech Therapy
                </span>
              </div>
            </div>
            <p className="font-body text-sm text-white/50 leading-relaxed max-w-xs">
              Expert speech-language pathology for children and adults. Helping families communicate with confidence.
            </p>
            <p className="font-arabic text-sm text-white/40 mt-3" dir="rtl">
              كلّمني — عيادة النّطق واللّغة
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="font-body font-semibold text-white text-sm mb-4 tracking-wide uppercase">Quick Links</h4>
            <div className="grid grid-cols-2 gap-2">
              {footerLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => { e.preventDefault(); handleClick(link.href); }}
                  className="font-body text-sm text-white/50 hover:text-terracotta-light transition-colors duration-300"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {/* Contact info */}
          <div>
            <h4 className="font-body font-semibold text-white text-sm mb-4 tracking-wide uppercase">Contact</h4>
            <div className="space-y-3">
              <p className="font-body text-sm text-white/50">
                Al-Mushrefiyeh, Choueifat<br />Lebanon
              </p>
              <p className="font-body text-sm text-white/50">
                Mon - Fri: 9:00 AM - 6:00 PM<br />
                Sat: 9:00 AM - 2:00 PM
              </p>
              <a
                href="https://www.instagram.com/kallemniclinic/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-body text-sm text-terracotta-light hover:text-white transition-colors duration-300"
              >
                <Instagram size={16} />
                @kallemniclinic
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-body text-xs text-white/30">
            &copy; {new Date().getFullYear()} Kallemni Clinic. All rights reserved.
          </p>
          <p className="font-body text-xs text-white/30 flex items-center gap-1">
            Crafted with <Heart size={12} className="text-terracotta-light" /> for better communication
          </p>
        </div>
      </div>
    </footer>
  );
}
