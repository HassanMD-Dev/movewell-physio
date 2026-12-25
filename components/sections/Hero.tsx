
"use client";

import {
  ArrowRight,
  Clock3,
  CalendarCheck,
  ClipboardCheck,
  ShieldCheck,
} from "lucide-react";

import { motion } from "framer-motion";

const trustPoints = [
  {
    icon: Clock3,
    title: "45 minutes",
    description: "Dedicated assessment",
  },
  {
    icon: ClipboardCheck,
    title: "Personalised plan",
    description: "Clear recovery guidance",
  },
  {
    icon: ShieldCheck,
    title: "Sports injury focus",
    description: "Movement-led approach",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.14,
    },
  },
};

const itemVariants = {
  hidden: {
    opacity: 0,
    y: 22,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: "easeOut" as const,
    },
  },
};

export default function Hero() {
  return (
    <section
      id="home"
      className="overflow-hidden bg-[#F7F5EF]"
    >
      <div className="mx-auto max-w-[1440px] px-5 pb-12 pt-10 sm:px-8 sm:pb-16 sm:pt-14 lg:px-16 lg:pb-20 lg:pt-20">

        {/* MAIN HERO GRID */}
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">

          {/* LEFT CONTENT */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="order-1"
          >
            {/* EYEBROW */}
            <motion.div
              variants={itemVariants}
              className="mb-6 flex items-center gap-2"
            >
              <span className="h-2.5 w-2.5 rounded-full bg-[#0E4F4A]" />

              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#0E4F4A] sm:text-xs">
                Sports Injury Assessment · Islington
              </p>
            </motion.div>

            {/* HEADLINE */}
            <motion.h1
              variants={itemVariants}
              className="max-w-[570px] font-[var(--font-manrope)] text-[clamp(2.5rem,4.6vw,4.35rem)] font-extrabold leading-[1.1] tracking-[-0.055em] text-[#173D39]"
            >
              Injured? Get a clear plan to{" "}
              <span className="text-[#0E4F4A]">
                return to training safely.
              </span>
            </motion.h1>

            {/* DESCRIPTION */}
            <motion.p
              variants={itemVariants}
              className="mt-6 max-w-[490px] text-[15px] leading-7 text-[#64736F] sm:text-base sm:leading-8"
            >
              Get to the root of your injury with a personalised
              sports physiotherapy assessment. Understand what's
              happening and take the next step towards confident movement.
            </motion.p>

            {/* CTA BUTTONS */}
            <motion.div
              variants={itemVariants}
              className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4"
            >
              <a
                href="#booking"
                className="group inline-flex w-full items-center justify-center gap-3 rounded-full bg-[#B7E26B] px-7 py-4 text-sm font-bold text-[#173D39] shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_25px_rgba(14,79,74,0.15)] active:translate-y-0 sm:w-auto"
              >
                Book Assessment

                <ArrowRight
                  size={17}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </a>

              <a
                href="#assessment"
                className="group inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#0E4F4A]/25 px-6 py-4 text-sm font-semibold text-[#0E4F4A] transition-all duration-300 hover:border-[#0E4F4A] hover:bg-[#0E4F4A]/5 sm:w-auto"
              >
                See What's Included

                <ArrowRight
                  size={15}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </a>
            </motion.div>

            {/* SUPPORTING CONVERSION MESSAGE */}
            <motion.div
              variants={itemVariants}
              className="mt-5 flex items-center gap-2"
            >
              <CalendarCheck
                size={16}
                className="shrink-0 text-[#0E4F4A]"
              />

              <p className="text-xs font-medium leading-5 text-[#64736F] sm:text-sm">
                Expert-led assessment · Personalised recovery plan
              </p>
            </motion.div>
          </motion.div>

          {/* RIGHT IMAGE */}
          <motion.div
            initial={{ opacity: 0, x: 35 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{
              duration: 0.9,
              delay: 0.2,
              ease: "easeOut",
            }}
            className="relative order-2 pb-5 sm:pb-7"
          >
            <motion.div
              whileHover={{ scale: 1.012 }}
              transition={{ duration: 0.5 }}
              className="relative aspect-[4/3.8] overflow-hidden rounded-[24px] bg-[#E4E9DD] sm:aspect-[5/4.5] lg:aspect-[4/4.5]"
            >
              <img
                src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=1400&q=85"
                alt="Athlete training in a sports fitness environment"
                className="h-full w-full object-cover object-[50%_35%] transition-transform duration-700 hover:scale-105"
                loading="eager"
                fetchPriority="high"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#102F2B]/25 via-transparent to-transparent" />
            </motion.div>

            {/* FLOATING ASSESSMENT CARD */}
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute -bottom-1 left-3 right-3 rounded-2xl border border-[#173D39]/5 bg-white p-4 shadow-[0_12px_35px_rgba(23,61,57,0.12)] sm:-left-7 sm:right-auto sm:w-[285px] sm:p-5"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#B7E26B]/35">
                  <Clock3
                    size={21}
                    className="text-[#0E4F4A]"
                  />
                </div>

                <div>
                  <p className="text-sm font-bold text-[#173D39]">
                    45-minute assessment
                  </p>

                  <p className="mt-1 text-xs text-[#64736F]">
                    Personalised care and guidance
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* TRUST INDICATORS */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="mt-14 grid grid-cols-1 gap-5 border-t border-[#173D39]/15 pt-7 sm:grid-cols-3 sm:gap-8 lg:mt-16"
        >
          {trustPoints.map((point) => {
            const Icon = point.icon;

            return (
              <div
                key={point.title}
                className="flex items-center gap-3"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#0E4F4A]/[0.07]">
                  <Icon
                    size={19}
                    className="text-[#0E4F4A]"
                  />
                </div>

                <div>
                  <p className="text-sm font-bold text-[#173D39]">
                    {point.title}
                  </p>

                  <p className="mt-1 text-xs text-[#64736F]">
                    {point.description}
                  </p>
                </div>
              </div>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
}
