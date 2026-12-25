
"use client";

import { motion } from "framer-motion";
import {
  ClipboardList,
  Search,
  Activity,
  Target,
  CalendarCheck,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

const steps = [
  {
    number: "01",
    icon: ClipboardList,
    title: "Tell us what's going on",
    description:
      "We'll start by understanding your symptoms, training routine and what you want to get back to doing.",
    detail: "Your story comes first",
  },
  {
    number: "02",
    icon: Search,
    title: "Understand the problem",
    description:
      "Your physiotherapist will assess your movement, mobility and strength to understand what's contributing to your injury.",
    detail: "A focused physical assessment",
  },
  {
    number: "03",
    icon: Activity,
    title: "Get a clear explanation",
    description:
      "We'll explain our findings in straightforward language so you understand what's happening and why.",
    detail: "No confusing medical jargon",
  },
  {
    number: "04",
    icon: Target,
    title: "Build your recovery plan",
    description:
      "You'll receive a personalised plan with practical exercises and clear steps based on your goals.",
    detail: "A plan built around you",
  },
  {
    number: "05",
    icon: CalendarCheck,
    title: "Move forward with confidence",
    description:
      "We'll discuss your next steps and how to progress safely towards the activities you enjoy.",
    detail: "Your next steps, made clear",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: {
    opacity: 0,
    y: 35,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: "easeOut" as const,
    },
  },
};

export default function Assessment() {
  return (
    <section
      id="assessment"
      className="relative overflow-hidden bg-[#0E4F4A] px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24"
    >
      {/* Background decoration */}
      <div className="pointer-events-none absolute -right-40 -top-40 h-[450px] w-[450px] rounded-full border border-white/[0.07]" />
      <div className="pointer-events-none absolute -right-20 -top-20 h-[300px] w-[300px] rounded-full border border-white/[0.07]" />
      <div className="pointer-events-none absolute -bottom-48 -left-40 h-[400px] w-[400px] rounded-full bg-[#B7E26B]/[0.04] blur-3xl" />

      <div className="relative mx-auto max-w-7xl">
        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="mx-auto mb-12 max-w-2xl text-center sm:mb-14 lg:mb-16"
        >
          <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#B7E26B]/30 bg-[#B7E26B]/10 px-4 py-2 text-xs font-bold tracking-[0.16em] text-[#B7E26B]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#B7E26B]" />
            YOUR ASSESSMENT
          </span>

          <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
            Your roadmap to{" "}
            <span className="text-[#B7E26B]">recovery.</span>
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-base leading-8 text-white/65 sm:mt-6 sm:text-lg">
            Knowing where to start can be difficult. We make the process
            simple, with a clear assessment and a plan built around your goals.
          </p>
        </motion.div>

        {/* Timeline */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="relative mx-auto max-w-5xl"
        >
          {/* Desktop connecting line */}
          <div className="absolute bottom-10 left-[35px] top-10 hidden w-px bg-white/15 md:block lg:left-1/2 lg:-translate-x-1/2" />

          <div className="space-y-6 md:space-y-8">
            {steps.map((step, index) => {
              const Icon = step.icon;
              const isLeft = index % 2 === 0;

              return (
                <motion.div
                  key={step.number}
                  variants={itemVariants}
                  className="relative grid grid-cols-1 items-center gap-5 md:grid-cols-[1fr_70px_1fr] md:gap-5 lg:grid-cols-[1fr_90px_1fr] lg:gap-8"
                >
                  {/* Left content */}
                  <div
                    className={`${
                      isLeft ? "md:order-1" : "md:order-3"
                    }`}
                  >
                    <motion.div
                      whileHover={{ y: -5 }}
                      transition={{ duration: 0.25 }}
                      className={`group rounded-2xl border border-white/10 bg-white/[0.06] p-6 backdrop-blur-sm transition-colors duration-300 hover:border-[#B7E26B]/40 hover:bg-white/[0.09] sm:p-7 ${
                        isLeft ? "md:text-right" : "md:text-left"
                      }`}
                    >
                      <div
                        className={`mb-5 flex items-center gap-3 ${
                          isLeft ? "md:flex-row-reverse" : ""
                        }`}
                      >
                        <span className="text-sm font-extrabold tracking-widest text-[#B7E26B]">
                          STEP {step.number}
                        </span>
                        <span className="h-px w-10 bg-[#B7E26B]/40" />
                      </div>

                      <h3 className="text-xl font-bold text-white sm:text-2xl">
                        {step.title}
                      </h3>

                      <p className="mt-3 text-sm leading-7 text-white/60 sm:text-base">
                        {step.description}
                      </p>

                      <div
                        className={`mt-5 flex items-center gap-2 text-xs font-semibold text-[#B7E26B] ${
                          isLeft ? "md:justify-end" : ""
                        }`}
                      >
                        <CheckCircle2 size={15} />
                        {step.detail}
                      </div>
                    </motion.div>
                  </div>

                  {/* Center timeline icon */}
                  <div className="hidden items-center justify-center md:order-2 md:flex">
                    <motion.div
                      whileHover={{ scale: 1.12, rotate: 8 }}
                      transition={{ type: "spring", stiffness: 300 }}
                      className="relative z-10 flex h-16 w-16 items-center justify-center rounded-2xl border border-[#B7E26B]/40 bg-[#0E4F4A] text-[#B7E26B] shadow-[0_0_25px_rgba(183,226,107,0.12)]"
                    >
                      <Icon size={25} strokeWidth={1.8} />
                    </motion.div>
                  </div>

                  {/* Right side visual number */}
                  <div
                    className={`hidden md:order-${
                      isLeft ? "3" : "1"
                    } md:flex ${
                      isLeft ? "md:justify-start" : "md:justify-end"
                    }`}
                  >
                    <span className="select-none text-7xl font-black tracking-tighter text-white/[0.07] lg:text-8xl">
                      {step.number}
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-12 flex flex-col items-center justify-between gap-6 rounded-2xl border border-white/10 bg-white/[0.06] p-6 sm:mt-14 sm:flex-row sm:p-9 lg:mt-16"
        >
          <div className="text-center sm:text-left">
            <h3 className="text-xl font-bold text-white sm:text-2xl">
              Ready to take the first step?
            </h3>
            <p className="mt-2 text-sm leading-6 text-white/60">
              Start with an assessment and get a clearer path forward.
            </p>
          </div>

          <motion.a
            href="#booking"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            className="inline-flex shrink-0 items-center gap-3 rounded-full bg-[#B7E26B] px-7 py-4 text-sm font-extrabold text-[#173D39] shadow-lg shadow-black/10 transition-colors hover:bg-[#C8ED86]"
          >
            Book Assessment
            <ArrowRight size={18} />
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
