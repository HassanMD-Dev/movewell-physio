
"use client";

import { motion } from "framer-motion";
import {
  Activity,
  ArrowUpRight,
  MapPin,
  Mail,
  Phone,
  ArrowRight,
  Share2,
  Globe,
  MessageCircle,
} from "lucide-react";

const quickLinks = [
  { label: "Conditions", href: "#conditions" },
  { label: "Assessment", href: "#assessment" },
  { label: "Our Team", href: "#team" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "FAQ", href: "#faq" },
];

const services = [
  "Sports Injury Assessment",
  "Running Injuries",
  "Gym & Training Injuries",
  "Knee & Joint Pain",
  "Back & Neck Pain",
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#0E4F4A] px-5 pb-8 pt-20 sm:px-8 lg:px-12 lg:pt-24">
      {/* Background decoration */}
      <div className="pointer-events-none absolute -right-32 -top-40 h-[400px] w-[400px] rounded-full border border-white/[0.08]" />
      <div className="pointer-events-none absolute -right-16 -top-24 h-[280px] w-[280px] rounded-full border border-white/[0.08]" />

      <div className="relative mx-auto max-w-7xl">
        {/* Top CTA */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-16 flex flex-col items-start justify-between gap-6 rounded-3xl border border-white/15 bg-white/[0.07] p-7 sm:p-10 lg:flex-row lg:items-center"
        >
          <div>
            <span className="text-xs font-bold tracking-[0.15em] text-[#B7E26B]">
              YOUR NEXT STEP STARTS HERE
            </span>

            <h2 className="mt-3 text-2xl font-extrabold text-white sm:text-3xl">
              Ready to move forward?
            </h2>

            <p className="mt-3 max-w-lg text-sm leading-7 text-[#D1E2DD]">
              Take the first step towards understanding your injury
              and planning your recovery.
            </p>
          </div>

          <motion.a
            href="#booking"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            className="inline-flex shrink-0 items-center gap-3 rounded-full bg-[#B7E26B] px-7 py-4 text-sm font-extrabold text-[#173D39] transition-colors hover:bg-[#C8ED86]"
          >
            Book Assessment
            <ArrowRight size={18} />
          </motion.a>
        </motion.div>

        {/* Footer columns */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="grid gap-12 border-b border-white/15 pb-14 sm:grid-cols-2 lg:grid-cols-[1.3fr_0.8fr_1fr_1fr] lg:gap-10"
        >
          {/* Brand */}
          <div>
            <a href="#home" className="inline-flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#B7E26B] text-[#173D39]">
                <Activity size={24} strokeWidth={2.2} />
              </div>

              <span className="text-2xl font-extrabold tracking-tight text-white">
                MoveWell<span className="text-[#B7E26B]">.</span>
              </span>
            </a>

            <p className="mt-6 max-w-xs text-sm leading-7 text-[#D1E2DD]">
              Helping you understand your injury, move with confidence
              and work towards the activities you love.
            </p>

            {/* Social / contact icons */}
            <div className="mt-7 flex items-center gap-3">
              {[
                { icon: Globe, label: "Website" },
                { icon: Share2, label: "Social Media" },
                { icon: MessageCircle, label: "Contact" },
              ].map(({ icon: Icon, label }) => (
                <motion.a
                  key={label}
                  href="#booking"
                  aria-label={label}
                  whileHover={{ y: -4, backgroundColor: "#B7E26B" }}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 text-[#D1E2DD] transition-colors hover:text-[#173D39]"
                >
                  <Icon size={17} />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="text-sm font-extrabold text-white">
              Quick Links
            </h3>

            <ul className="mt-6 space-y-4">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="group inline-flex items-center gap-2 text-sm font-medium text-white transition-colors duration-200 hover:text-[#B7E26B]"
                  >
                    {link.label}
                    <ArrowUpRight
                      size={13}
                      className="opacity-0 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-sm font-extrabold text-white">
              Our Focus
            </h3>

            <ul className="mt-6 space-y-4">
              {services.map((service) => (
                <li key={service}>
                  <a
                    href="#conditions"
                    className="text-sm font-medium text-white transition-colors duration-200 hover:text-[#B7E26B]"
                  >
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-extrabold text-white">
              Get in Touch
            </h3>

            <div className="mt-6 space-y-5">
              <div className="flex items-start gap-3">
                <MapPin size={18} className="mt-0.5 shrink-0 text-[#B7E26B]" />
                <p className="text-sm leading-6 text-[#D1E2DD]">
                  Islington,
                  <br />
                  London, United Kingdom
                </p>
              </div>

              <a
                href="mailto:hello@movewell.example"
                className="flex items-center gap-3 text-sm text-[#D1E2DD] transition-colors hover:text-[#B7E26B]"
              >
                <Mail size={17} className="shrink-0 text-[#B7E26B]" />
                Email the clinic
              </a>

              <a
                href="tel:+440000000000"
                className="flex items-center gap-3 text-sm text-[#D1E2DD] transition-colors hover:text-[#B7E26B]"
              >
                <Phone size={17} className="shrink-0 text-[#B7E26B]" />
                Contact the clinic
              </a>
            </div>
          </div>
        </motion.div>

        {/* Bottom bar */}
        <div className="flex flex-col items-center justify-between gap-4 pt-7 text-center sm:flex-row sm:text-left">
          <p className="text-xs text-[#B8CEC7]">
            © 2026 MoveWell Physiotherapy. All rights reserved.
          </p>

          <a
            href="#home"
            className="text-xs font-semibold text-[#D1E2DD] transition-colors hover:text-[#B7E26B]"
          >
            Back to top ↑
          </a>

          <p className="text-xs text-[#B8CEC7]">
            Move better. Recover stronger.
          </p>
        </div>
      </div>
    </footer>
  );
}
