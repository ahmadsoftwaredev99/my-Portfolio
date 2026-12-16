import { motion } from 'framer-motion';
import { Code2, GraduationCap, Server, Sparkles } from 'lucide-react';
import AnimatedSectionHeading from '../components/AnimatedSectionHeading';
import { portfolioData } from '../data/portfolio';
import { useReducedMotionSafe } from '../hooks/useReducedMotionSafe';

const HIGHLIGHT_ICONS = {
  Code2,
  Server,
  Sparkles,
};

export default function About() {
  const prefersReduced = useReducedMotionSafe();
  const { about } = portfolioData;

  return (
    <section id="about" aria-labelledby="about-heading" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left Story + Education */}
          <div className="lg:col-span-6">
            <AnimatedSectionHeading
              id="about-heading"
              eyebrow={about.eyebrow}
              title={about.title}
            />

            <div className="mt-6 space-y-4">
              {about.paragraphs.map((paragraph, index) => (
                <motion.p
                  key={index}
                  initial={prefersReduced ? false : { opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.48, delay: index * 0.08 }}
                  className="text-base leading-relaxed text-[#94A3B8]"
                >
                  {paragraph}
                </motion.p>
              ))}
            </div>

            {/* Education Card */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.5, delay: 0.14 }}
              className="mt-8 rounded-2xl border border-white/[0.08] bg-[#141820] p-5 shadow-red-soft"
            >
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#EB3B4E]/20 bg-[#EB3B4E]/12 text-[#EB3B4E]">
                  <GraduationCap className="h-6 w-6" aria-hidden="true" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-display text-lg font-bold text-[#F8FAFC]">
                      {about.education.degree}
                    </h3>
                    <span className="rounded-full border border-[#EB3B4E]/25 bg-[#EB3B4E]/12 px-3 py-0.5 font-mono text-xs font-medium text-[#F25C54]">
                      {about.education.period}
                    </span>
                  </div>
                  <p className="mt-1 text-sm font-semibold text-[#F25C54]">
                    {about.education.institution}
                  </p>
                  <p className="mt-1.5 text-sm text-[#94A3B8]">
                    {about.education.focus}
                  </p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Highlight Cards */}
          <div className="grid gap-4 sm:grid-cols-1 lg:col-span-6">
            {about.highlights.map((item, idx) => {
              const Icon = HIGHLIGHT_ICONS[item.icon] || Code2;
              return (
                <motion.article
                  key={item.title}
                  initial={prefersReduced ? false : { opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.35 }}
                  transition={{ duration: 0.48, delay: idx * 0.09 }}
                  whileHover={prefersReduced ? undefined : { y: -4 }}
                  className="group rounded-2xl border border-white/[0.08] bg-[#141820] p-6 shadow-red-soft transition-all duration-200 hover:border-[#EB3B4E]/40 hover:shadow-red-glow"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#EB3B4E]/20 bg-[#EB3B4E]/12 text-[#EB3B4E] transition-colors duration-200 group-hover:bg-[#EB3B4E] group-hover:text-white">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-display text-lg font-bold text-[#F8FAFC]">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#94A3B8]">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
