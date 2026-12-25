
"use client";

import { motion } from "framer-motion";
import { Activity, HeartHandshake, Users } from "lucide-react";

const team = [
  {
    name: "Emma Wilson",
    role: "Clinic Director",
    specialism: "Sports Physiotherapy",
    description:
      "Leading MoveWell with a focus on helping people understand their injuries, improve movement and return to the activities they enjoy.",
    icon: Activity,
    number: "01",
    image:
      "https://images.squarespace-cdn.com/content/v1/63a5722937eea87c30e29495/99c120e8-de6d-436f-a990-e8e710a4a4b8/Rebekka%2BStotz.jpg?format=2500w",
  },
  {
    name: "James Carter",
    role: "Physiotherapy Team",
    specialism: "Sports Rehabilitation",
    description:
      "Supporting recovery through practical guidance, progressive rehabilitation and movement-focused recovery goals.",
    icon: HeartHandshake,
    number: "02",
    image: "https://www.reliefphysio.in/assets/dr-sachin.png",
  },
  {
    name: "Priya Shah",
    role: "Physiotherapy Team",
    specialism: "Rehabilitation Support",
    description:
      "Helping patients feel supported throughout their recovery, with a focus on individual needs and steady progress.",
    icon: Users,
    number: "03",
    image: "https://www.curis360.com/image/physiotherapist_jayanagar.webp",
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
            Meet the team focused on understanding your needs,
            supporting your recovery and helping you move forward.
          </p>
        </motion.div>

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
                className="group relative overflow-hidden rounded-3xl border border-[#173D39]/[0.07] bg-white p-5 shadow-[0_8px_30px_rgba(23,61,57,0.035)] transition-shadow duration-300 hover:shadow-[0_18px_45px_rgba(23,61,57,0.09)] sm:p-6"
              >
                <div className="absolute right-7 top-7 z-10 rounded-full bg-white/90 px-3 py-1 text-xs font-bold tracking-widest text-[#0E4F4A]">
                  {member.number}
                </div>

                <motion.div
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.3 }}
                  className="relative h-64 overflow-hidden rounded-2xl bg-[#E8EFEB]"
                >
                  <img
                    src={member.image}
                    alt={`Illustrative physiotherapist portrait for ${member.name}`}
                    loading="lazy"
                    className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                  />
                </motion.div>

                <div className="mt-7">
                  <span className="text-xs font-bold uppercase tracking-[0.13em] text-[#0E4F4A]">
                    {member.role}
                  </span>

                  <h3 className="mt-2 text-2xl font-extrabold tracking-tight text-[#173D39]">
                    {member.name}
                  </h3>

                  <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#B7E26B]/20 px-3 py-2 text-xs font-bold text-[#0E4F4A]">
                    <Icon size={15} />
                    {member.specialism}
                  </div>

                  <p className="mt-5 text-sm leading-7 text-[#64736F]">
                    {member.description}
                  </p>
                </div>

                <div className="mt-7 border-t border-[#173D39]/10 pt-5">
                  <span className="text-xs font-semibold text-[#64736F]">
                    MoveWell Physiotherapy
                  </span>
                </div>
              </motion.article>
            );
          })}
        </motion.div>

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
