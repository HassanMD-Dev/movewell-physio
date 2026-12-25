
"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, ArrowRight } from "lucide-react";

const faqs = [
  {
    question: "What happens during a sports injury assessment?",
    answer:
      "We'll discuss your symptoms, activity levels and goals, then assess relevant movement, strength and mobility. We'll explain our findings and discuss suitable next steps.",
  },
  {
    question: "How long does an assessment take?",
    answer:
      "The planned assessment duration is 45 minutes. This gives us time to understand your concerns, assess your movement and discuss a way forward.",
  },
  {
    question: "Do I need a referral to book?",
    answer:
      "You can enquire directly about an assessment. If you have a referral or relevant medical information, bring it along so it can be considered during your appointment.",
  },
  {
    question: "What should I bring to my appointment?",
    answer:
      "Wear comfortable clothing that allows you to move easily. You can also bring any relevant scan reports, referral letters or previous treatment information.",
  },
  {
    question: "Can I continue exercising while recovering?",
    answer:
      "This depends on your symptoms and the nature of your injury. Your physiotherapist can discuss appropriate activity modifications and progression based on your assessment.",
  },
  {
    question: "How do I book an assessment?",
    answer:
      "Use the Book Assessment button on this page to send an enquiry. The clinic can then confirm appointment details and availability.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="bg-[#F7F5EF] px-5 py-24 sm:px-8 lg:px-12 lg:py-32"
    >
      <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        {/* Left content */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="lg:sticky lg:top-32 lg:h-fit"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-[#0E4F4A]/15 bg-[#0E4F4A]/5 px-4 py-2 text-xs font-bold tracking-[0.15em] text-[#0E4F4A]">
            GOT QUESTIONS?
          </span>

          <h2 className="mt-6 text-3xl font-extrabold leading-tight tracking-tight text-[#173D39] sm:text-4xl lg:text-5xl">
            Things you might{" "}
            <span className="text-[#0E4F4A]">want to know.</span>
          </h2>

          <p className="mt-6 max-w-md text-base leading-8 text-[#64736F]">
            Starting your recovery journey can bring questions. Here are
            some answers to help you feel more prepared.
          </p>

          <div className="mt-9">
            <a
              href="#booking"
              className="group inline-flex items-center gap-3 rounded-full bg-[#A6DB49] px-7 py-4 text-sm font-bold text-white transition-all duration-300 hover:bg-[#A4DF3B] hover:shadow-lg hover:shadow-[#0E4F4A]/15"
            >
              Still have questions?
              <ArrowRight
                size={18}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </a>
          </div>

          <p className="mt-5 text-xs text-[#64736F]">
            We're here to help you take the next step.
          </p>
        </motion.div>

        {/* FAQ accordion */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.7 }}
          className="space-y-3"
        >
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;

            return (
              <motion.div
                key={faq.question}
                layout
                className={`overflow-hidden rounded-2xl border transition-colors duration-300 ${
                  isOpen
                    ? "border-[#0E4F4A]/20 bg-white shadow-[0_8px_25px_rgba(23,61,57,0.05)]"
                    : "border-[#173D39]/10 bg-white/60 hover:bg-white"
                }`}
              >
                <button
                  type="button"
                  onClick={() =>
                    setOpenIndex(isOpen ? null : index)
                  }
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${index}`}
                  id={`faq-question-${index}`}
                  className="flex w-full items-center justify-between gap-5 p-5 text-left sm:p-6"
                >
                  <span className="flex items-start gap-4">
                    <span className="mt-0.5 text-xs font-bold tracking-widest text-[#0E4F4A]/45">
                      0{index + 1}
                    </span>

                    <span className="text-sm font-bold leading-7 text-[#173D39] sm:text-base">
                      {faq.question}
                    </span>
                  </span>

                  <motion.span
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    transition={{ duration: 0.25 }}
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${
                      isOpen
                        ? "bg-[#B7E26B] text-[#173D39]"
                        : "bg-[#0E4F4A]/5 text-[#0E4F4A]"
                    }`}
                  >
                    <Plus size={19} />
                  </motion.span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-answer-${index}`}
                      role="region"
                      aria-labelledby={`faq-question-${index}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <div className="pb-6 pl-14 pr-6 sm:pl-16">
                        <p className="text-sm leading-7 text-[#64736F]">
                          {faq.answer}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
