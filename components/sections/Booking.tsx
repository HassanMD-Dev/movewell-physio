
"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  Clock3,
  MapPin,
  CheckCircle2,
  ClipboardCheck,
  ShieldCheck,
} from "lucide-react";

interface FormState {
  fullName: string;
  email: string;
  phone: string;
  reason: string;
  preferredDay: string;
  message: string;
  consent: boolean;
}

const initialForm: FormState = {
  fullName: "",
  email: "",
  phone: "",
  reason: "",
  preferredDay: "",
  message: "",
  consent: false,
};

export default function Booking() {
  const [form, setForm] = useState<FormState>(initialForm);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value, type } = e.target;

    if (type === "checkbox") {
      const checked = (e.target as HTMLInputElement).checked;
      setForm((prev) => ({ ...prev, [name]: checked }));
    } else {
      setForm((prev) => ({ ...prev, [name]: value }));
    }

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!form.fullName.trim()) {
      newErrors.fullName = "Please enter your full name.";
    }

    if (!form.email.trim()) {
      newErrors.email = "Please enter your email address.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = "Please enter a valid email address.";
    }

    if (!form.phone.trim()) {
      newErrors.phone = "Please enter your phone number.";
    } else if (!/^[+()\d\s-]{7,20}$/.test(form.phone)) {
      newErrors.phone = "Please enter a valid phone number.";
    }

    if (!form.reason) {
      newErrors.reason = "Please select an assessment reason.";
    }

    if (!form.preferredDay) {
      newErrors.preferredDay = "Please select your preferred day.";
    }

    if (!form.consent) {
      newErrors.consent =
        "Please confirm your consent before submitting.";
    }

    return newErrors;
  };

  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    const validationErrors = validateForm();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) return;

    setIsSubmitting(true);

    // Frontend-only demonstration.
    // No real appointment or enquiry is sent.
    await new Promise((resolve) => setTimeout(resolve, 1200));

    setIsSubmitting(false);
    setIsSuccess(true);
  };

  const handleReset = () => {
    setForm(initialForm);
    setErrors({});
    setIsSuccess(false);
  };

  return (
    <section
      id="booking"
      className="relative overflow-hidden bg-[#0E4F4A] px-5 pt-16 pb-24 sm:px-8 sm:pt-20 sm:pb-28 lg:px-12 lg:py-32"
    >
      {/* Background decoration */}
      <div className="pointer-events-none absolute -right-40 -top-40 h-[450px] w-[450px] rounded-full border border-white/[0.07]" />
      <div className="pointer-events-none absolute -right-20 -top-20 h-[300px] w-[300px] rounded-full border border-white/[0.07]" />
      <div className="pointer-events-none absolute -bottom-40 -left-40 h-[400px] w-[400px] rounded-full bg-[#B7E26B]/[0.05] blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl items-start gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        {/* Left content */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="lg:sticky lg:top-32"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-[#B7E26B]/30 bg-[#B7E26B]/10 px-4 py-2 text-xs font-bold tracking-[0.15em] text-[#B7E26B]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#B7E26B]" />
            TAKE THE FIRST STEP
          </span>

          <h2 className="mt-6 text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
            Let's get you moving{" "}
            <span className="text-[#B7E26B]">forward.</span>
          </h2>

          <p className="mt-6 max-w-lg text-base leading-8 text-white/65 sm:text-lg">
            Tell us a little about what's holding you back. We'll use
            your enquiry to understand your needs and discuss the next step.
          </p>

          <div className="mt-10 space-y-6">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#B7E26B]">
                <Clock3 size={22} />
              </div>

              <div>
                <h3 className="font-bold text-white">
                  45-minute assessment
                </h3>
                <p className="mt-1 text-sm leading-6 text-white/55">
                  Time to understand your concerns and discuss a recovery plan.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#B7E26B]">
                <ClipboardCheck size={22} />
              </div>

              <div>
                <h3 className="font-bold text-white">
                  Personalised approach
                </h3>
                <p className="mt-1 text-sm leading-6 text-white/55">
                  Guidance shaped around your injury and activity goals.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#B7E26B]">
                <MapPin size={22} />
              </div>

              <div>
                <h3 className="font-bold text-white">
                  Islington, London
                </h3>
                <p className="mt-1 text-sm leading-6 text-white/55">
                  MoveWell Physiotherapy.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-10 flex items-center gap-3 border-t border-white/10 pt-7">
            <ShieldCheck size={20} className="shrink-0 text-[#B7E26B]" />
            <p className="text-xs leading-6 text-white/50">
              Your information is used for this enquiry demonstration only.
            </p>
          </div>
        </motion.div>

        {/* Form card */}
        <motion.div
          initial={{ opacity: 0, x: 30, y: 15 }}
          whileInView={{ opacity: 1, x: 0, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.7 }}
          className="rounded-3xl bg-white p-6 pb-10 shadow-[0_25px_70px_rgba(0,0,0,0.16)] sm:p-9 sm:pb-12 lg:p-10"
        >
          <AnimatePresence mode="wait">
            {isSuccess ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.95, y: 15 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4 }}
                className="flex min-h-[520px] flex-col items-center justify-center text-center"
              >
                <div className="flex h-20 w-20 items-center justify-center rounded-full bg-[#B7E26B]/25 text-[#0E4F4A]">
                  <CheckCircle2 size={40} />
                </div>

                <h3 className="mt-7 text-2xl font-extrabold text-[#173D39] sm:text-3xl">
                  Enquiry completed!
                </h3>

                <p className="mt-4 max-w-sm text-sm leading-7 text-[#64736F]">
                  Your form demonstration is complete. No information has
                  been sent and no appointment has been booked.
                </p>

                <button
                  onClick={handleReset}
                  className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#0E4F4A] px-7 py-4 text-sm font-bold text-white transition hover:bg-[#173D39]"
                >
                  Submit another enquiry
                  <ArrowRight size={17} />
                </button>
              </motion.div>
            ) : (
              <motion.div
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <div className="mb-8">
                  <p className="text-xs font-bold tracking-[0.15em] text-[#0E4F4A]">
                    BOOK YOUR ASSESSMENT
                  </p>

                  <h3 className="mt-3 text-2xl font-extrabold tracking-tight text-[#173D39] sm:text-3xl">
                    Tell us about yourself.
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-[#64736F]">
                    Fill in the details below to complete the enquiry form.
                  </p>
                </div>

                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  {/* Full name */}
                  <div>
                    <label htmlFor="fullName" className="mb-2 block text-sm font-bold text-[#173D39]">
                      Full name <span className="text-red-500">*</span>
                    </label>

                    <input
                      id="fullName"
                      name="fullName"
                      type="text"
                      autoComplete="name"
                      value={form.fullName}
                      onChange={handleChange}
                      placeholder="Your full name"
                      aria-invalid={!!errors.fullName}
                      aria-describedby={errors.fullName ? "fullName-error" : undefined}
                      className={`w-full rounded-xl border bg-[#F7F5EF]/60 px-4 py-3.5 text-sm text-[#173D39] outline-none transition placeholder:text-[#64736F]/60 focus:border-[#0E4F4A] focus:ring-4 focus:ring-[#0E4F4A]/10 ${
                        errors.fullName ? "border-red-400" : "border-[#173D39]/10"
                      }`}
                    />

                    {errors.fullName && (
                      <p id="fullName-error" role="alert" className="mt-2 text-xs text-red-500">
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  {/* Email and phone */}
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="email" className="mb-2 block text-sm font-bold text-[#173D39]">
                        Email address <span className="text-red-500">*</span>
                      </label>

                      <input
                        id="email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="you@example.com"
                        aria-invalid={!!errors.email}
                        aria-describedby={errors.email ? "email-error" : undefined}
                        className={`w-full rounded-xl border bg-[#F7F5EF]/60 px-4 py-3.5 text-sm text-[#173D39] outline-none transition placeholder:text-[#64736F]/60 focus:border-[#0E4F4A] focus:ring-4 focus:ring-[#0E4F4A]/10 ${
                          errors.email ? "border-red-400" : "border-[#173D39]/10"
                        }`}
                      />

                      {errors.email && (
                        <p id="email-error" role="alert" className="mt-2 text-xs text-red-500">
                          {errors.email}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="phone" className="mb-2 block text-sm font-bold text-[#173D39]">
                        Phone number <span className="text-red-500">*</span>
                      </label>

                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        autoComplete="tel"
                        value={form.phone}
                        onChange={handleChange}
                        placeholder="+44 7XXX XXXXXX"
                        aria-invalid={!!errors.phone}
                        aria-describedby={errors.phone ? "phone-error" : undefined}
                        className={`w-full rounded-xl border bg-[#F7F5EF]/60 px-4 py-3.5 text-sm text-[#173D39] outline-none transition placeholder:text-[#64736F]/60 focus:border-[#0E4F4A] focus:ring-4 focus:ring-[#0E4F4A]/10 ${
                          errors.phone ? "border-red-400" : "border-[#173D39]/10"
                        }`}
                      />

                      {errors.phone && (
                        <p id="phone-error" role="alert" className="mt-2 text-xs text-red-500">
                          {errors.phone}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Assessment reason */}
                  <div>
                    <label htmlFor="reason" className="mb-2 block text-sm font-bold text-[#173D39]">
                      What brings you here? <span className="text-red-500">*</span>
                    </label>

                    <select
                      id="reason"
                      name="reason"
                      value={form.reason}
                      onChange={handleChange}
                      aria-invalid={!!errors.reason}
                      aria-describedby={errors.reason ? "reason-error" : undefined}
                      className={`w-full appearance-none rounded-xl border bg-[#F7F5EF]/60 px-4 py-3.5 text-sm text-[#173D39] outline-none transition focus:border-[#0E4F4A] focus:ring-4 focus:ring-[#0E4F4A]/10 ${
                        errors.reason ? "border-red-400" : "border-[#173D39]/10"
                      }`}
                    >
                      <option value="">Select an option</option>
                      <option value="Running injury">Running injury</option>
                      <option value="Gym or training injury">Gym or training injury</option>
                      <option value="Knee pain">Knee pain</option>
                      <option value="Back or neck pain">Back or neck pain</option>
                      <option value="Shoulder pain">Shoulder pain</option>
                      <option value="Muscle or joint injury">Muscle or joint injury</option>
                      <option value="Other">Something else</option>
                    </select>

                    {errors.reason && (
                      <p id="reason-error" role="alert" className="mt-2 text-xs text-red-500">
                        {errors.reason}
                      </p>
                    )}
                  </div>

                  {/* Preferred day */}
                  <div>
                    <label htmlFor="preferredDay" className="mb-2 block text-sm font-bold text-[#173D39]">
                      Preferred day <span className="text-red-500">*</span>
                    </label>

                    <select
                      id="preferredDay"
                      name="preferredDay"
                      value={form.preferredDay}
                      onChange={handleChange}
                      aria-invalid={!!errors.preferredDay}
                      aria-describedby={errors.preferredDay ? "preferredDay-error" : undefined}
                      className={`w-full appearance-none rounded-xl border bg-[#F7F5EF]/60 px-4 py-3.5 text-sm text-[#173D39] outline-none transition focus:border-[#0E4F4A] focus:ring-4 focus:ring-[#0E4F4A]/10 ${
                        errors.preferredDay ? "border-red-400" : "border-[#173D39]/10"
                      }`}
                    >
                      <option value="">Choose your preferred day</option>
                      <option value="Monday">Monday</option>
                      <option value="Tuesday">Tuesday</option>
                      <option value="Wednesday">Wednesday</option>
                      <option value="Thursday">Thursday</option>
                      <option value="Friday">Friday</option>
                      <option value="Saturday">Saturday</option>
                    </select>

                    {errors.preferredDay && (
                      <p id="preferredDay-error" role="alert" className="mt-2 text-xs text-red-500">
                        {errors.preferredDay}
                      </p>
                    )}
                  </div>

                  {/* Optional message */}
                  <div>
                    <label htmlFor="message" className="mb-2 block text-sm font-bold text-[#173D39]">
                      Tell us a little more{" "}
                      <span className="font-normal text-[#64736F]">(optional)</span>
                    </label>

                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      maxLength={1000}
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Briefly describe what's bothering you..."
                      className="w-full resize-none rounded-xl border border-[#173D39]/10 bg-[#F7F5EF]/60 px-4 py-3.5 text-sm text-[#173D39] outline-none transition placeholder:text-[#64736F]/60 focus:border-[#0E4F4A] focus:ring-4 focus:ring-[#0E4F4A]/10"
                    />
                  </div>

                  {/* Required consent */}
                  <div>
                    <label
                      htmlFor="consent"
                      className="flex cursor-pointer items-start gap-3 rounded-xl border border-[#173D39]/10 bg-[#F7F5EF]/50 p-4"
                    >
                      <input
                        id="consent"
                        name="consent"
                        type="checkbox"
                        checked={form.consent}
                        onChange={handleChange}
                        aria-invalid={!!errors.consent}
                        aria-describedby={errors.consent ? "consent-error" : "consent-description"}
                        className="mt-1 h-4 w-4 shrink-0 accent-[#0E4F4A]"
                      />

                      <span className="text-xs leading-6 text-[#64736F]">
                        I agree that MoveWell Physiotherapy may use the
                        information I provide to respond to my enquiry.
                        <span className="ml-1 font-bold text-red-500">*</span>
                      </span>
                    </label>

                    {errors.consent ? (
                      <p id="consent-error" role="alert" className="mt-2 text-xs text-red-500">
                        {errors.consent}
                      </p>
                    ) : (
                      <p id="consent-description" className="mt-2 text-xs text-[#64736F]">
                        Required before submitting this enquiry.
                      </p>
                    )}
                  </div>

                  {/* Submit */}
                  <motion.button
                    type="submit"
                    disabled={isSubmitting}
                    whileHover={!isSubmitting ? { scale: 1.02 } : {}}
                    whileTap={!isSubmitting ? { scale: 0.98 } : {}}
                    className="flex w-full items-center justify-center gap-3 rounded-full bg-[#B7E26B] px-7 py-4 text-sm font-extrabold text-[#173D39] shadow-lg shadow-[#0E4F4A]/10 transition hover:bg-[#C8ED86] disabled:cursor-not-allowed disabled:opacity-70"
                  >
                    {isSubmitting ? (
                      <>
                        <span className="h-4 w-4 animate-spin rounded-full border-2 border-[#173D39]/30 border-t-[#173D39]" />
                        Processing...
                      </>
                    ) : (
                      <>
                        Complete Enquiry
                        <ArrowRight size={18} />
                      </>
                    )}
                  </motion.button>

                  <p className="text-center text-xs leading-6 text-[#64736F]">
                    * Required fields. This demonstration does not send or store your information.
                  </p>
                </form>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
