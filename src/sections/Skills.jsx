import { motion } from 'framer-motion';
import AnimatedSectionHeading from '../components/AnimatedSectionHeading';
import TechIcon from '../components/TechIcon';
import { portfolioData } from '../data/portfolio';
import { useReducedMotionSafe } from '../hooks/useReducedMotionSafe';

export default function Skills() {
  const prefersReduced = useReducedMotionSafe();
  const { skills } = portfolioData;

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <AnimatedSectionHeading
          id="skills-heading"
          eyebrow={skills.eyebrow}
          title={skills.title}
          subtitle={skills.subtitle}
        />

        {/* Grouped Skill Cards */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {skills.groups.map((group, idx) => (
            <motion.article
              key={group.id}
              initial={prefersReduced ? false : { opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.48, delay: idx * 0.08 }}
              whileHover={prefersReduced ? undefined : { y: -5 }}
              className="rounded-2xl border border-white/[0.08] bg-[#141820] p-6 shadow-red-soft transition-all duration-200 hover:border-[#EB3B4E]/40 hover:shadow-red-glow"
            >
              <div className="flex items-center justify-between gap-3">
                <h3 className="font-display text-xl font-bold text-[#F8FAFC]">
                  {group.title}
                </h3>
                <span className="rounded-full border border-[#EB3B4E]/25 bg-[#EB3B4E]/12 px-2.5 py-0.5 font-mono text-xs font-medium text-[#F25C54]">
                  {group.items.length} skills
                </span>
              </div>
              <p className="mt-1.5 text-sm text-[#94A3B8]">{group.description}</p>

              <ul className="mt-5 flex flex-wrap gap-2.5">
                {group.items.map((item) => (
                  <li
                    key={item.name}
                    className="inline-flex items-center gap-2 rounded-xl border border-white/[0.08] bg-[#0B0D11]/80 px-3.5 py-2 text-sm font-medium text-[#F8FAFC] transition-colors duration-150 hover:border-[#EB3B4E]/45 hover:bg-[#1B202B]"
                  >
                    <TechIcon iconKey={item.iconKey} className="h-4 w-4 shrink-0" />
                    <span>{item.name}</span>
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>

        {/* Infinite Tech Marquee */}
        <div
          aria-label="Technologies marquee"
          className="marquee-wrapper relative mt-12 overflow-hidden rounded-2xl border border-white/[0.08] bg-[#141820] py-4 shadow-red-soft"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-[#141820] to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-[#141820] to-transparent"
          />

          <div className="animate-marquee items-center gap-4 px-4">
            {skills.marquee.map((tech) => (
              <div
                key={`a-${tech.name}`}
                className="flex shrink-0 items-center gap-2.5 rounded-xl border border-white/[0.08] bg-[#0B0D11]/85 px-4 py-2"
              >
                <TechIcon iconKey={tech.iconKey} className="h-4 w-4" />
                <span className="font-mono text-xs font-semibold text-[#F8FAFC]">
                  {tech.name}
                </span>
              </div>
            ))}
            {!prefersReduced &&
              skills.marquee.map((tech) => (
                <div
                  key={`b-${tech.name}`}
                  aria-hidden="true"
                  className="flex shrink-0 items-center gap-2.5 rounded-xl border border-white/[0.08] bg-[#0B0D11]/85 px-4 py-2"
                >
                  <TechIcon iconKey={tech.iconKey} className="h-4 w-4" />
                  <span className="font-mono text-xs font-semibold text-[#F8FAFC]">
                    {tech.name}
                  </span>
                </div>
              ))}
          </div>
        </div>
      </div>
    </section>
  );
}
