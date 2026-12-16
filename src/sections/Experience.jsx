import { motion } from 'framer-motion';
import { Briefcase, Calendar } from 'lucide-react';
import AnimatedSectionHeading from '../components/AnimatedSectionHeading';
import { portfolioData } from '../data/portfolio';
import { useReducedMotionSafe } from '../hooks/useReducedMotionSafe';

export default function Experience() {
  const prefersReduced = useReducedMotionSafe();
  const { experience } = portfolioData;

  return (
    <section id="experience" aria-labelledby="experience-heading" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <AnimatedSectionHeading
          id="experience-heading"
          eyebrow={experience.eyebrow}
          title={experience.title}
          subtitle={experience.subtitle}
        />

        <div className="relative mt-12 pl-7 sm:pl-10">
          {/* Vertical Animated Timeline Line */}
          <motion.div
            aria-hidden="true"
            initial={prefersReduced ? { scaleY: 1 } : { scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="absolute top-2 bottom-2 left-2.5 w-0.5 origin-top rounded-full bg-gradient-to-b from-[#EB3B4E] via-[#F25C54] to-white/10 sm:left-4"
          />

          <div className="space-y-8">
            {experience.items.map((item, idx) => (
              <motion.article
                key={item.id}
                initial={prefersReduced ? false : { opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="relative rounded-2xl border border-white/[0.08] bg-[#141820] p-6 shadow-red-soft transition-all duration-200 hover:border-[#EB3B4E]/40 hover:shadow-red-glow sm:p-7"
              >
                {/* Timeline Dot */}
                <span
                  aria-hidden="true"
                  className="absolute top-7 -left-[25px] flex h-4 w-4 items-center justify-center rounded-full border-2 border-[#EB3B4E] bg-[#0B0D11] sm:-left-[31px]"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#EB3B4E]" />
                </span>

                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h3 className="font-display text-xl font-bold text-[#F8FAFC]">
                        {item.role}
                      </h3>
                      <span className="rounded-full border border-[#EB3B4E]/25 bg-[#EB3B4E]/12 px-3 py-0.5 font-mono text-xs font-medium text-[#F25C54]">
                        {item.type}
                      </span>
                    </div>
                    <p className="mt-1 inline-flex items-center gap-1.5 text-sm font-semibold text-[#F25C54]">
                      <Briefcase className="h-4 w-4 text-[#EB3B4E]" aria-hidden="true" />
                      {item.organization}
                    </p>
                  </div>

                  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.08] bg-[#0B0D11] px-3 py-1 font-mono text-xs text-[#94A3B8]">
                    <Calendar className="h-3.5 w-3.5 text-[#EB3B4E]" aria-hidden="true" />
                    {item.period}
                  </span>
                </div>

                <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#94A3B8] sm:text-base">
                  {item.bullets.map((bullet, bIndex) => (
                    <li key={bIndex} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#EB3B4E]"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                {item.tags?.length > 0 && (
                  <div className="mt-5 flex flex-wrap gap-2">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-lg border border-[#EB3B4E]/20 bg-[#EB3B4E]/12 px-2.5 py-1 font-mono text-xs font-medium text-[#F25C54]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
