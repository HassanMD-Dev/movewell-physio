
"use client";

import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";

const testimonials = [
  {
    quote:
      "The assessment helped me understand my running-related knee pain. I left with practical advice and a clearer idea of how to approach recovery.",
    name: "Alex",
    detail: "Runner · Knee pain",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
  },
  {
    quote:
      "I appreciated how clearly everything was explained. The exercises felt manageable and gave me a useful starting point.",
    name: "Sophie",
    detail: "Gym enthusiast · Shoulder injury",
    image: "https://randomuser.me/api/portraits/women/44.jpg",
  },
  {
    quote:
      "I had been struggling with lower back discomfort. The guidance helped me understand what movements to work on and how to progress.",
    name: "Daniel",
    detail: "Desk worker · Lower back pain",
    image: "https://randomuser.me/api/portraits/men/75.jpg",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.15 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" as const },
  },
};

export default function Testimonials() {
  return (
    <section className="bg-white px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
      <div className="mx-auto max-w-7xl">
        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mx-auto mb-12 max-w-2xl text-center sm:mb-14 lg:mb-16"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-[#0E4F4A]/15 bg-[#0E4F4A]/5 px-4 py-2 text-xs font-bold tracking-[0.15em] text-[#0E4F4A]">
            PATIENT EXPERIENCES
          </span>

          <h2 className="mt-6 text-3xl font-extrabold leading-tight tracking-tight text-[#173D39] sm:text-4xl lg:text-5xl">
            Care that puts{" "}
            <span className="text-[#0E4F4A]">you first.</span>
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-base leading-8 text-[#64736F] sm:text-lg">
            Understanding your injury is the first step towards making
            confident decisions about your recovery.
          </p>
        </motion.div>

        {/* Testimonial cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid gap-6 md:grid-cols-3"
        >
          {testimonials.map((item, index) => (
            <motion.article
              key={item.name}
              variants={cardVariants}
              whileHover={{ y: -7 }}
              transition={{ duration: 0.25 }}
              className="relative flex flex-col rounded-3xl border border-[#173D39]/10 bg-[#F7F5EF]/60 p-7 transition-shadow duration-300 hover:shadow-[0_18px_40px_rgba(23,61,57,0.08)] sm:p-8"
            >
              <Quote
                size={36}
                strokeWidth={1.5}
                className="text-[#0E4F4A]/25"
              />

              <p className="mt-7 flex-1 text-base leading-8 text-[#173D39]">
                “{item.quote}”
              </p>

              <div className="mt-8 border-t border-[#173D39]/10 pt-6">
                <div className="flex items-center gap-3">
                  <img
                    src={item.image}
                    alt={`Illustrative profile portrait for ${item.name}`}
                    loading="lazy"
                    className="h-12 w-12 rounded-full border-2 border-white object-cover shadow-sm"
                  />

                  <div>
                    <h3 className="text-sm font-bold text-[#173D39]">
                      {item.name}
                    </h3>
                    <p className="mt-1 text-xs text-[#64736F]">
                      {item.detail}
                    </p>
                  </div>
                </div>
              </div>

              <span className="absolute right-7 top-8 text-xs font-bold tracking-widest text-[#173D39]/20">
                0{index + 1}
              </span>
            </motion.article>
          ))}
        </motion.div>

        {/* Bottom message */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-10 flex items-center justify-center gap-2 text-center text-sm text-[#64736F] sm:mt-12"
        >
          <Star size={16} className="fill-[#B7E26B] text-[#0E4F4A]" />
          Your recovery journey starts with understanding your needs.
        </motion.div>

        <p className="mt-4 text-center text-xs leading-5 text-[#64736F]/80">
          Illustrative sample testimonials and profile images for demonstration purposes.
        </p>
      </div>
    </section>
  );
}
