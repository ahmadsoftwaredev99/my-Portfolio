import { motion } from 'framer-motion';
import { ArrowRight, Check, Database, Layers, Zap } from 'lucide-react';
import AnimatedSectionHeading from '../components/AnimatedSectionHeading';
import { portfolioData } from '../data/portfolio';
import { useReducedMotionSafe } from '../hooks/useReducedMotionSafe';

const SERVICE_ICONS = {
  Layers,
  Zap,
  Database,
};

export default function Services() {
  const prefersReduced = useReducedMotionSafe();
  const { services } = portfolioData;

  return (
    <section id="services" aria-labelledby="services-heading" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <AnimatedSectionHeading
          id="services-heading"
          eyebrow={services.eyebrow}
          title={services.title}
          subtitle={services.subtitle}
        />

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {services.items.map((service, idx) => {
            const Icon = SERVICE_ICONS[service.iconKey] || Layers;
            return (
              <motion.article
                key={service.title}
                initial={prefersReduced ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.48, delay: idx * 0.09 }}
                whileHover={prefersReduced ? undefined : { y: -6 }}
                className="group flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#141820] p-6 shadow-red-soft transition-all duration-200 hover:border-[#EB3B4E]/40 hover:shadow-red-glow sm:p-7"
              >
                <div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#EB3B4E]/20 bg-[#EB3B4E]/12 text-[#EB3B4E] transition-colors duration-200 group-hover:bg-[#EB3B4E] group-hover:text-white">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </div>

                  <h3 className="mt-5 font-display text-xl font-bold text-[#F8FAFC]">
                    {service.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-[#94A3B8] sm:text-base">
                    {service.description}
                  </p>
                </div>

                <ul className="mt-6 space-y-2 border-t border-white/[0.08] pt-4">
                  {service.highlights.map((point) => (
                    <li
                      key={point}
                      className="flex items-center gap-2 text-sm font-medium text-[#F8FAFC]"
                    >
                      <Check className="h-4 w-4 shrink-0 text-[#EB3B4E]" aria-hidden="true" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </motion.article>
            );
          })}
        </div>

        {/* Dark Crimson-Tinted Glass CTA Banner */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="cta-crimson-glass mt-10 flex flex-col items-start justify-between gap-5 rounded-2xl px-6 py-7 shadow-red-soft sm:flex-row sm:items-center sm:px-8"
        >
          <div>
            <h3 className="font-display text-xl font-bold text-[#F8FAFC]">
              Need a reliable developer for your next build?
            </h3>
            <p className="mt-1 text-sm text-[#94A3B8] sm:text-base">
              {services.cta.subtext}
            </p>
          </div>
          <a
            href="#contact"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#EB3B4E] px-6 py-3 text-sm font-semibold text-white shadow-red-soft transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#F25C54] hover:shadow-red-glow"
          >
            <span>{services.cta.label}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
