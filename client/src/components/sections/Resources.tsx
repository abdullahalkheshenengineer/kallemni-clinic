/*
 * Kallemni Clinic — Resources/Blog Section
 * Cohesive palette: sky blue + amber/gold
 * Background: warm sand (#F5EDE0) for rhythm variation.
 * Card grid with hover effects. Educational content previews.
 */
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { fadeUp, staggerContainer, staggerItem } from "@/hooks/useAnimations";
import { BookOpen, ExternalLink } from "lucide-react";
import { toast } from "sonner";

const resources = [
  {
    title: "Signs Your Child May Need Speech Therapy",
    category: "Parent Guide",
    description: "Learn the key developmental milestones and warning signs that indicate your child might benefit from a speech-language evaluation.",
    readTime: "5 min read",
    accentFrom: "#3A7CA5",
    accentTo: "#5A9BC7",
  },
  {
    title: "Understanding Dysphagia: When Swallowing Becomes Difficult",
    category: "Health Education",
    description: "A comprehensive guide to swallowing disorders, their causes, symptoms, and how speech therapy can help improve quality of life.",
    readTime: "7 min read",
    accentFrom: "#E8B84B",
    accentTo: "#F0D080",
  },
  {
    title: "5 Activities to Boost Your Child's Language at Home",
    category: "Tips & Activities",
    description: "Simple, fun, and effective activities that parents can do at home to support their child's speech and language development every day.",
    readTime: "4 min read",
    accentFrom: "#C23B4F",
    accentTo: "#E06070",
  },
];

export default function Resources() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className="relative py-24 lg:py-32 overflow-hidden" style={{ backgroundColor: "#F5EDE0" }}>
      {/* Smooth wave from cream above */}
      <div className="absolute top-0 left-0 right-0 -translate-y-[1px]">
        <svg viewBox="0 0 1440 60" preserveAspectRatio="none" className="w-full h-12 lg:h-16">
          <path d="M0,60 C240,10 480,50 720,20 C960,0 1200,40 1440,10 L1440,0 L0,0 Z" fill="#FDFAF5" />
        </svg>
      </div>

      <div className="container relative z-10">
        {/* Section header */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          custom={0}
          className="text-center mb-16 max-w-2xl mx-auto"
        >
          <span className="inline-block px-4 py-1.5 rounded-full text-sm font-body font-medium tracking-wide mb-4" style={{ backgroundColor: "rgba(58, 124, 165, 0.08)", color: "#3A7CA5" }}>
            Resources
          </span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold leading-tight mb-4" style={{ color: "#2B6E99" }}>
            Knowledge &{" "}
            <span className="italic" style={{ color: "#E8B84B" }}>Guidance</span>
          </h2>
          <p className="font-body text-foreground/60 text-base leading-relaxed">
            Educational resources to help you understand speech-language development and support your loved ones.
          </p>
        </motion.div>

        {/* Resource cards */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid md:grid-cols-3 gap-6"
        >
          {resources.map((resource, i) => (
            <motion.div
              key={i}
              variants={staggerItem}
              whileHover={{ y: -6, transition: { duration: 0.3 } }}
              className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-500 border border-[#E8D5B8]/30 cursor-pointer"
              onClick={() => {
                toast.info("Blog articles coming soon! Follow us on Instagram for the latest updates.");
              }}
            >
              {/* Gradient header */}
              <div className="h-32 flex items-center justify-center relative overflow-hidden" style={{ background: `linear-gradient(135deg, ${resource.accentFrom}12, ${resource.accentTo}18)` }}>
                <BookOpen size={40} style={{ color: `${resource.accentFrom}25` }} />
                <div className="absolute -top-8 -right-8 w-24 h-24 rounded-full" style={{ backgroundColor: `${resource.accentFrom}08` }} />
                <div className="absolute -bottom-4 -left-4 w-16 h-16 rounded-full" style={{ backgroundColor: `${resource.accentTo}08` }} />
              </div>

              <div className="p-6">
                {/* Category & read time */}
                <div className="flex items-center justify-between mb-3">
                  <span className="font-body text-xs font-semibold uppercase tracking-wider" style={{ color: resource.accentFrom }}>
                    {resource.category}
                  </span>
                  <span className="font-body text-xs text-muted-foreground">
                    {resource.readTime}
                  </span>
                </div>

                {/* Title */}
                <h3 className="font-display text-lg font-semibold mb-2 leading-snug transition-colors duration-300" style={{ color: "#2B6E99" }}>
                  {resource.title}
                </h3>

                {/* Description */}
                <p className="font-body text-sm text-foreground/55 leading-relaxed mb-4">
                  {resource.description}
                </p>

                {/* Read more link */}
                <div className="flex items-center gap-1 font-body text-sm font-medium transition-colors duration-300" style={{ color: "#3A7CA5" }}>
                  <span>Coming Soon</span>
                  <ExternalLink size={14} className="group-hover:translate-x-1 transition-transform duration-300" />
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Instagram CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="text-center mt-12"
        >
          <p className="font-body text-sm text-foreground/45 mb-3">
            Follow us on Instagram for daily tips and educational content
          </p>
          <motion.a
            href="https://www.instagram.com/kallemniclinic/"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-[#833AB4] via-[#FD1D1D] to-[#F77737] text-white font-body font-medium rounded-full text-sm shadow-md hover:shadow-lg transition-shadow duration-300"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="white">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
            </svg>
            Follow @kallemniclinic
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
