
"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, HeartHandshake, Activity, Users } from "lucide-react";

const team = [
  {
    initials: "SP",
    title: "Sports Physiotherapy",
    description:
      "Focused support to help you understand your injury and work towards returning to the activities you enjoy.",
    icon: Activity,
    number: "01",
  },
  {
    initials: "RH",
    title: "Rehabilitation Support",
    description:
      "Practical guidance and progressive exercises designed around your movement and recovery goals.",
    icon: HeartHandshake,
    number: "02",
  },
  {
    initials: "PC",
    title: "Patient Care",
    description:
      "A supportive experience from your first enquiry through your assessment and next steps.",
    icon: Users,
    number: "03",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.16 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 35 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: "easeOut" as const },
  },
};

export default function Team() {
  return (
    <section
      id="team"
      className="bg-[#F7F5EF] px-5 py-24 sm:px-8 lg:px-12 lg:py-32"
    >
      <div className="mx-auto max-w-7xl">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="mx-auto mb-16 max-w-2xl text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-[#0E4F4A]/15 bg-[#0E4F4A]/5 px-4 py-2 text-xs font-bold tracking-[0.15em] text-[#0E4F4A]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#B7E26B]" />
            THE PEOPLE BEHIND MOVEWELL
          </span>

          <h2 className="mt-6 text-3xl font-extrabold leading-tight tracking-tight text-[#173D39] sm:text-4xl lg:text-5xl">
            Meet the people behind{" "}
            <span className="text-[#0E4F4A]">your recovery.</span>
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-base leading-8 text-[#64736F] sm:text-lg">
            Good recovery starts with the right support. Our approach puts
            your needs, goals and progress at the centre.
          </p>
        </motion.div>

        {/* Team cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid gap-6 md:grid-cols-3"
        >
          {team.map((member) => {
            const Icon = member.icon;

            return (
              <motion.article
                key={member.number}
                variants={cardVariants}
                whileHover={{ y: -8 }}
                transition={{ duration: 0.25 }}
                className="group relative overflow-hidden rounded-3xl border border-[#173D39]/[0.07] bg-white p-7 shadow-[0_8px_30px_rgba(23,61,57,0.035)] transition-shadow duration-300 hover:shadow-[0_18px_45px_rgba(23,61,57,0.09)] sm:p-8"
              >
                <div className="absolute right-7 top-7 text-xs font-bold tracking-widest text-[#173D39]/25">
                  {member.number}
                </div>

                {/* Initial avatar */}
                <motion.div
                  whileHover={{ rotate: 6, scale: 1.06 }}
                  transition={{ type: "spring", stiffness: 300 }}
                  className="flex h-20 w-20 items-center justify-center rounded-full bg-[#0E4F4A] text-xl font-extrabold tracking-wide text-[#B7E26B] shadow-lg shadow-[#0E4F4A]/15"
                >
                  {member.initials}
                </motion.div>

                <div className="mt-9">
                  <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-[#B7E26B]/20 text-[#0E4F4A]">
                    <Icon size={20} strokeWidth={1.8} />
                  </div>

                  <h3 className="text-xl font-extrabold tracking-tight text-[#173D39]">
                    {member.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-[#64736F]">
                    {member.description}
                  </p>
                </div>

                <div className="mt-7 flex items-center justify-between border-t border-[#173D39]/10 pt-5">
                  <span className="text-xs font-semibold text-[#64736F]">
                    MoveWell Physiotherapy
                  </span>

                  <motion.div
                    whileHover={{ rotate: 45 }}
                    className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F7F5EF] text-[#0E4F4A] transition-colors group-hover:bg-[#B7E26B]"
                  >
                    <ArrowUpRight size={18} />
                  </motion.div>
                </div>
              </motion.article>
            );
          })}
        </motion.div>

        {/* Bottom note */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-10 text-center text-sm leading-7 text-[#64736F]"
        >
          The right support can make every step of recovery clearer.
        </motion.p>
      </div>
    </section>
  );
}
