/*
 * Design: Organic Warmth — FAQ Section
 * Animated accordion with smooth expand/collapse.
 * Two-column layout on desktop.
 */
import { motion, useInView, AnimatePresence } from "framer-motion";
import { useRef, useState } from "react";
import { fadeUp } from "@/hooks/useAnimations";
import { Plus, Minus } from "lucide-react";

const faqs = [
  {
    question: "At what age should I consider speech therapy for my child?",
    answer: "If your child isn't babbling by 12 months, saying single words by 18 months, or combining words by age 2, it may be time for an evaluation. However, every child develops differently. Early intervention is key — the sooner we identify any delays, the better the outcomes. Don't hesitate to reach out if you have any concerns.",
  },
  {
    question: "What does a typical therapy session look like?",
    answer: "Sessions are 30-45 minutes and are tailored to each individual. For children, we use play-based activities, games, and interactive tools to make therapy engaging and fun. For adults, sessions focus on targeted exercises, strategies, and real-world practice. Every session includes parent/caregiver education and home practice recommendations.",
  },
  {
    question: "Do you offer online therapy sessions?",
    answer: "Yes! We offer virtual consultations and therapy sessions via secure video platforms. Online therapy has been shown to be highly effective for many speech and language goals. It's a great option for families who prefer the convenience of home-based sessions or who live outside our immediate area.",
  },
  {
    question: "How long does therapy typically take?",
    answer: "The duration varies depending on the individual's needs, severity of the condition, and consistency of practice. Some clients see significant progress in a few weeks, while others may benefit from several months of therapy. We set clear goals and regularly assess progress to ensure we're on the right track.",
  },
  {
    question: "What conditions do you treat?",
    answer: "We treat a wide range of conditions including speech sound disorders, language delays, stuttering/fluency disorders, voice disorders, swallowing difficulties (dysphagia), autism-related communication challenges, aphasia (post-stroke), and more. We work with both children and adults across all these areas.",
  },
  {
    question: "How can I book a consultation?",
    answer: "You can easily book a consultation through WhatsApp — just click the WhatsApp button on our website or send us a message directly. We'll discuss your concerns, answer any questions, and schedule an initial assessment at a time that works for you, either in-clinic or online.",
  },
];

function FAQItem({ faq, index, isOpen, toggle }: { faq: typeof faqs[0]; index: number; isOpen: boolean; toggle: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 + index * 0.08, duration: 0.5 }}
      className={`border border-sand/60 rounded-xl overflow-hidden transition-all duration-300 ${
        isOpen ? "bg-white shadow-md shadow-teal/5" : "bg-white/50 hover:bg-white"
      }`}
    >
      <button
        onClick={toggle}
        className="w-full flex items-center justify-between p-5 text-left gap-4"
      >
        <span className="font-body font-semibold text-sm md:text-base text-teal-dark leading-snug">
          {faq.question}
        </span>
        <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 ${
          isOpen ? "bg-teal text-white rotate-0" : "bg-sand text-teal-dark"
        }`}>
          {isOpen ? <Minus size={16} /> : <Plus size={16} />}
        </div>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="px-5 pb-5 pt-0">
              <div className="w-12 h-0.5 bg-gradient-to-r from-teal to-terracotta rounded-full mb-3" />
              <p className="font-body text-sm text-foreground/65 leading-relaxed">
                {faq.answer}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function FAQ() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" ref={ref} className="relative py-24 lg:py-32 overflow-hidden" style={{ backgroundColor: "#F5E6D3" }}>
      {/* Top wave */}
      <div className="absolute top-0 left-0 right-0 -translate-y-[1px]">
        <svg viewBox="0 0 1440 60" preserveAspectRatio="none" className="w-full h-12 lg:h-16">
          <path d="M0,60 C480,10 960,50 1440,20 L1440,0 L0,0 Z" fill="#FFF8F0" />
        </svg>
      </div>

      <div className="container relative z-10">
        <div className="grid lg:grid-cols-5 gap-12 lg:gap-16">
          {/* Left: Header */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            custom={0}
            className="lg:col-span-2"
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-teal/10 text-teal text-sm font-body font-medium tracking-wide mb-4">
              FAQ
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-teal-dark leading-tight mb-4">
              Common{" "}
              <span className="text-terracotta italic">Questions</span>
            </h2>
            <p className="font-body text-foreground/65 text-base leading-relaxed mb-6">
              We understand you may have questions about speech therapy. Here are answers to the most frequently asked ones. Don't see your question? Reach out to us directly.
            </p>
            <motion.a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
              }}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-2 px-6 py-3 bg-teal text-white font-body font-medium rounded-full text-sm hover:bg-teal-dark transition-colors duration-300 shadow-md shadow-teal/20"
            >
              Ask a Question
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </motion.a>
          </motion.div>

          {/* Right: Accordion */}
          <div className="lg:col-span-3 space-y-3">
            {faqs.map((faq, i) => (
              <FAQItem
                key={i}
                faq={faq}
                index={i}
                isOpen={openIndex === i}
                toggle={() => setOpenIndex(openIndex === i ? null : i)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
