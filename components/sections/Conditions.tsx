
"use client";

import { motion } from "framer-motion";
import {
  Activity,
  Footprints,
  Dumbbell,
  Bone,
  PersonStanding,
  HeartPulse,
  ArrowUpRight,
} from "lucide-react";

const conditions = [
  {
    icon: Footprints,
    title: "Running Injuries",
    description:
      "Support with running-related pain and injuries to help you move confidently.",
  },
  {
    icon: Dumbbell,
    title: "Gym & Training Injuries",
    description:
      "Get help with exercise-related pain and a safe return to training.",
  },
  {
    icon: Bone,
    title: "Knee Pain",
    description:
      "Understand knee discomfort and find a suitable path towards recovery.",
  },
  {
    icon: PersonStanding,
    title: "Back & Neck Pain",
    description:
      "Personalised support for everyday discomfort and movement difficulties.",
  },
  {
    icon: Activity,
    title: "Muscle & Joint Injuries",
    description:
      "Assessment and guidance for strains, sprains and joint-related concerns.",
  },
  {
    icon: HeartPulse,
    title: "Shoulder Pain",
    description:
      "Work towards better shoulder movement, strength and everyday function.",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const cardVariants = {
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

export default function Conditions() {
  return (
    <section
      id="conditions"
      className="bg-[#F7F5EF] px-5 py-20 sm:px-8 lg:px-16 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px]">
        {/* SECTION INTRO */}
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7 }}
            className="max-w-[650px]"
          >
            <p className="mb-4 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#0E4F4A]">
              <span className="h-2 w-2 rounded-full bg-[#B7E26B]" />
              How We Can Help
            </p>

            <h2 className="font-[var(--font-manrope)] text-3xl font-extrabold leading-tight tracking-[-0.045em] text-[#173D39] sm:text-4xl lg:text-5xl">
              Get support for the injuries holding you back.
            </h2>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="max-w-[390px] text-sm leading-7 text-[#64736F] sm:text-base"
          >
            From running injuries to everyday aches, understand
            your symptoms and explore the right next steps with
            a personalised assessment.
          </motion.p>
        </div>

        {/* CONDITIONS GRID */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.12 }}
          className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {conditions.map((condition, index) => {
            const Icon = condition.icon;

            return (
              <motion.a
                key={condition.title}
                href="#booking"
                variants={cardVariants}
                whileHover={{
                  y: -6,
                  transition: { duration: 0.25 },
                }}
                whileTap={{ scale: 0.985 }}
                aria-label={`Book an assessment for ${condition.title}`}
                className="group block rounded-[20px] border border-[#173D39]/[0.07] bg-white p-6 shadow-[0_5px_22px_rgba(23,61,57,0.035)] transition-all duration-300 hover:border-[#0E4F4A]/20 hover:shadow-[0_16px_35px_rgba(23,61,57,0.09)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E4F4A] focus-visible:ring-offset-4 sm:p-7"
              >
                {/* CARD ICON */}
                <div className="mb-5 flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#0E4F4A]/[0.07] transition-colors duration-300 group-hover:bg-[#B7E26B]/40">
                    <Icon
                      size={23}
                      strokeWidth={1.8}
                      className="text-[#0E4F4A]"
                    />
                  </div>

                  <span className="text-xs font-semibold tracking-wider text-[#A0AAA2]">
                    0{index + 1}
                  </span>
                </div>

                {/* CARD CONTENT */}
                <h3 className="font-[var(--font-manrope)] text-xl font-bold tracking-tight text-[#173D39]">
                  {condition.title}
                </h3>

                <p className="mt-2 text-sm leading-6 text-[#64736F]">
                  {condition.description}
                </p>

                {/* CLICKABLE ARROW */}
                <div className="mt-5 flex items-center justify-between">
                  <span className="text-xs font-semibold text-[#0E4F4A] opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    Book an assessment
                  </span>

                  <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#0E4F4A]/15 text-[#0E4F4A] transition-all duration-300 group-hover:rotate-45 group-hover:border-[#B7E26B] group-hover:bg-[#B7E26B]">
                    <ArrowUpRight size={17} />
                  </span>
                </div>
              </motion.a>
            );
          })}
        </motion.div>

        {/* BOTTOM CTA */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
          className="mt-10 flex flex-col items-start justify-between gap-5 rounded-[20px] bg-[#EDEFE5] p-6 sm:flex-row sm:items-center sm:p-8"
        >
          <div>
            <h3 className="font-[var(--font-manrope)] text-lg font-bold text-[#173D39]">
              Not sure what's causing your pain?
            </h3>

            <p className="mt-2 text-sm text-[#64736F]">
              Start with an assessment and get a clearer picture.
            </p>
          </div>

          <motion.a
            href="#booking"
            whileHover={{ y: -4, scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#B7E26B] px-6 py-3.5 text-sm font-bold text-[#173D39] shadow-sm transition-shadow duration-300 hover:shadow-lg"
          >
            Book Assessment
            <ArrowUpRight size={17} />
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
