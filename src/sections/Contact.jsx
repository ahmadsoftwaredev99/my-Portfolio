import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Briefcase,
  CheckCircle2,
  Mail,
  MessageCircle,
  Send,
} from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import AnimatedSectionHeading from '../components/AnimatedSectionHeading';
import { portfolioData } from '../data/portfolio';
import { useReducedMotionSafe } from '../hooks/useReducedMotionSafe';

const SOCIAL_ICONS = {
  Mail,
  MessageCircle,
  Linkedin: FaLinkedin,
  Github: FaGithub,
  Briefcase,
};

export default function Contact() {
  const prefersReduced = useReducedMotionSafe();
  const { contact } = portfolioData;

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (submitted) setSubmitted(false);
  };

  const buildMailtoHref = () => {
    const subjectText = encodeURIComponent(
      formData.subject.trim() || `Portfolio Inquiry from ${formData.name || 'Visitor'}`,
    );
    const bodyText = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`,
    );
    return `mailto:${contact.email}?subject=${subjectText}&body=${bodyText}`;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitted(true);
    window.location.href = buildMailtoHref();
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative py-20 sm:py-24"
    >
      {/* Soft ambient radial crimson glow behind Contact section */}
      <div
        aria-hidden="true"
        className="ambient-crimson-glow pointer-events-none absolute top-24 right-1/4 -z-10 h-[420px] w-[420px] max-w-full rounded-full blur-2xl"
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <AnimatedSectionHeading
          id="contact-heading"
          eyebrow={contact.eyebrow}
          title={contact.title}
          subtitle={contact.subtitle}
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          {/* Contact Form (Frontend-only with mailto fallback) */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="rounded-2xl border border-white/[0.08] bg-[#141820] p-6 shadow-red-soft sm:p-8 lg:col-span-7"
          >
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-sm font-semibold text-[#F8FAFC]"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="John Doe"
                    className="mt-2 w-full rounded-xl border border-white/[0.12] bg-[#0B0D11] px-4 py-3 text-sm text-[#F8FAFC] placeholder:text-[#64748B] transition-colors focus:border-[#EB3B4E] focus:ring-1 focus:ring-[#EB3B4E] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-sm font-semibold text-[#F8FAFC]"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className="mt-2 w-full rounded-xl border border-white/[0.12] bg-[#0B0D11] px-4 py-3 text-sm text-[#F8FAFC] placeholder:text-[#64748B] transition-colors focus:border-[#EB3B4E] focus:ring-1 focus:ring-[#EB3B4E] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-sm font-semibold text-[#F8FAFC]"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Full-stack web app / API development"
                  className="mt-2 w-full rounded-xl border border-white/[0.12] bg-[#0B0D11] px-4 py-3 text-sm text-[#F8FAFC] placeholder:text-[#64748B] transition-colors focus:border-[#EB3B4E] focus:ring-1 focus:ring-[#EB3B4E] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-sm font-semibold text-[#F8FAFC]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell me briefly about your project scope, timeline, or role..."
                  className="mt-2 w-full resize-y rounded-xl border border-white/[0.12] bg-[#0B0D11] px-4 py-3 text-sm text-[#F8FAFC] placeholder:text-[#64748B] transition-colors focus:border-[#EB3B4E] focus:ring-1 focus:ring-[#EB3B4E] focus:outline-none"
                />
              </div>

              {submitted && (
                <div
                  role="status"
                  className="flex items-start gap-2.5 rounded-xl border border-[#EB3B4E]/35 bg-[#EB3B4E]/12 px-4 py-3 text-sm text-[#F8FAFC]"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#EB3B4E]" aria-hidden="true" />
                  <span>
                    Opening your email client with a pre-filled draft to{' '}
                    <strong className="font-semibold text-white">{contact.email}</strong>. If it
                    didn’t open,{' '}
                    <a
                      href={buildMailtoHref()}
                      className="font-semibold text-[#F25C54] underline underline-offset-2"
                    >
                      click here
                    </a>
                    .
                  </span>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                <motion.button
                  whileHover={prefersReduced ? undefined : { y: -2 }}
                  whileTap={prefersReduced ? undefined : { scale: 0.98 }}
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-full bg-[#EB3B4E] px-6 py-3.5 text-sm font-semibold text-white shadow-red-soft transition-all hover:bg-[#F25C54] hover:shadow-red-glow"
                >
                  <span>Send Message</span>
                  <Send className="h-4 w-4" aria-hidden="true" />
                </motion.button>

                <span className="font-mono text-xs text-[#94A3B8]">
                  Direct mailto fallback &bull; No spam
                </span>
              </div>
            </form>
          </motion.div>

          {/* Direct Channels & Social Links */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="space-y-3.5 lg:col-span-5"
          >
            {contact.socials.map((item) => {
              const Icon = SOCIAL_ICONS[item.iconKey] || Mail;
              const isExternal = item.href.startsWith('http');
              return (
                <a
                  key={item.id}
                  href={item.href}
                  target={isExternal ? '_blank' : undefined}
                  rel={isExternal ? 'noopener noreferrer' : undefined}
                  className="group flex items-center justify-between gap-4 rounded-2xl border border-white/[0.08] bg-[#141820] p-4 shadow-red-soft transition-all duration-200 hover:-translate-y-0.5 hover:border-[#EB3B4E]/45 hover:shadow-red-glow"
                >
                  <div className="flex min-w-0 items-center gap-3.5">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#EB3B4E]/20 bg-[#EB3B4E]/12 text-[#EB3B4E] transition-colors duration-200 group-hover:bg-[#EB3B4E] group-hover:text-white">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <p className="font-display text-sm font-bold text-[#F8FAFC]">
                        {item.label}
                      </p>
                      <p className="truncate font-mono text-xs text-[#94A3B8]">
                        {item.value}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 text-[#94A3B8] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#EB3B4E]"
                    aria-hidden="true"
                  />
                </a>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
