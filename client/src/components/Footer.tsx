/*
 * Kallemni Clinic — Footer
 * Cohesive palette: deep sky blue background for authority.
 * Smooth wave transition from sand section above.
 * Real logo. Both locations. WhatsApp link.
 */
import { Instagram, Heart } from "lucide-react";
import SoundWave from "./SoundWave";
import LOGO_URL from "@/assets/logo.webp";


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
    <footer className="relative overflow-hidden" style={{ backgroundColor: "#1E5F85" }}>
      {/* Top wave — smooth transition from sand section */}
      <div className="absolute top-0 left-0 right-0 -translate-y-[1px]">
        <svg viewBox="0 0 1440 60" preserveAspectRatio="none" className="w-full h-12">
          <path d="M0,60 C360,20 720,50 1080,10 C1260,0 1380,30 1440,20 L1440,0 L0,0 Z" fill="#F5EDE0" />
        </svg>
      </div>

      {/* Subtle sound wave */}
      <div className="absolute bottom-0 left-0 right-0 opacity-10">
        <SoundWave color="#FDFAF5" opacity={0.15} />
      </div>

      <div className="container relative z-10 pt-20 pb-8">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <img
                src={LOGO_URL}
                alt="Kallemni Clinic Logo"
                className="w-10 h-10 rounded-full object-cover"
              />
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
                  className="font-body text-sm text-white/50 hover:text-[#E8B84B] transition-colors duration-300"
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
              <div>
                <p className="font-body text-sm text-white/50">
                  المشرفية — Mocharafieh, Beirut
                </p>
                <p className="font-body text-sm text-white/50">
                  الشويفات — Choueifat
                </p>
              </div>
              <p className="font-body text-sm text-white/50">
                Mon - Fri: 9:00 AM - 6:00 PM<br />
                Sat: 9:00 AM - 2:00 PM
              </p>
              <div className="flex items-center gap-4">
                <a
                  href="https://www.instagram.com/kallemniclinic/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-body text-sm text-[#E8B84B] hover:text-white transition-colors duration-300"
                >
                  <Instagram size={16} />
                  @kallemniclinic
                </a>
              </div>
              <a
                href="https://wa.me/96178936862"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-body text-sm text-[#25D366] hover:text-white transition-colors duration-300"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                WhatsApp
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
            Crafted with <Heart size={12} style={{ color: "#E8B84B" }} /> for better communication
          </p>
        </div>
      </div>
    </footer>
  );
}
