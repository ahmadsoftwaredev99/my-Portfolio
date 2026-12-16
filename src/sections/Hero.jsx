import { motion } from 'framer-motion';
import {
  ArrowRight,
  Download,
  ExternalLink,
  MapPin,
} from 'lucide-react';
import AnimatedCounter from '../components/AnimatedCounter';
import RoleTypewriter from '../components/RoleTypewriter';
import TechIcon from '../components/TechIcon';
import { portfolioData } from '../data/portfolio';
import { useReducedMotionSafe } from '../hooks/useReducedMotionSafe';

const FLOATING_BADGES = [
  {
    label: 'React',
    iconKey: 'react',
    className: '-top-3 -left-2 sm:-left-6',
    delay: 0,
  },
  {
    label: 'FastAPI',
    iconKey: 'fastapi',
    className: 'top-10 -right-2 sm:-right-6',
    delay: 0.4,
  },
  {
    label: 'Node.js',
    iconKey: 'nodejs',
    className: 'bottom-14 -left-3 sm:-left-7',
    delay: 0.8,
  },
  {
    label: 'MongoDB',
    iconKey: 'mongodb',
    className: '-bottom-3 right-4 sm:right-6',
    delay: 1.2,
  },
];

export default function Hero() {
  const prefersReduced = useReducedMotionSafe();
  const { hero, brand } = portfolioData;

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: prefersReduced ? 0 : 0.08,
      },
    },
  };

  const itemVariants = {
    hidden: prefersReduced ? { opacity: 1 } : { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
    },
  };

  return (
    <section
      id="home"
      aria-label="Introduction"
      className="relative overflow-hidden pt-12 pb-20 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-28"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Left Content */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="lg:col-span-7"
        >
          <motion.div variants={itemVariants} className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-[#141820] px-3.5 py-1.5 text-xs font-medium text-[#F8FAFC] shadow-red-soft">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#EB3B4E] opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#EB3B4E]" />
              </span>
              {brand.availability}
            </span>
            <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#94A3B8]">
              <MapPin className="h-3.5 w-3.5 text-[#EB3B4E]" aria-hidden="true" />
              {brand.location}
            </span>
          </motion.div>

          <motion.h1
            variants={itemVariants}
            className="mt-6 text-4xl font-extrabold leading-[1.12] tracking-tight text-[#F8FAFC] sm:text-5xl lg:text-6xl"
          >
            {hero.greeting}{' '}
            <span className="gradient-text">{hero.name}</span>
          </motion.h1>

          <motion.div
            variants={itemVariants}
            className="mt-4 min-h-[2.25rem] text-xl sm:text-2xl"
          >
            <span className="font-medium text-[#94A3B8]">I’m a </span>
            <RoleTypewriter roles={hero.roles} />
          </motion.div>

          <motion.p
            variants={itemVariants}
            className="mt-5 max-w-xl text-base leading-relaxed text-[#94A3B8] sm:text-lg"
          >
            {hero.tagline}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            variants={itemVariants}
            className="mt-8 flex flex-wrap items-center gap-3.5"
          >
            <motion.a
              whileHover={prefersReduced ? undefined : { y: -2, scale: 1.01 }}
              whileTap={prefersReduced ? undefined : { scale: 0.98 }}
              href="#projects"
              className="inline-flex items-center gap-2 rounded-full bg-[#EB3B4E] px-6 py-3.5 text-sm font-semibold text-white shadow-red-soft transition-all hover:bg-[#F25C54] hover:shadow-red-glow"
            >
              <span>View Projects</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </motion.a>

            <motion.a
              whileHover={prefersReduced ? undefined : { y: -2 }}
              whileTap={prefersReduced ? undefined : { scale: 0.98 }}
              href={hero.cvUrl}
              download="Ahmad-CV.pdf"
              className="inline-flex items-center gap-2 rounded-full border border-white/[0.15] bg-[#141820]/80 px-6 py-3.5 text-sm font-semibold text-[#F8FAFC] transition-colors hover:border-[#EB3B4E]/50 hover:bg-[#1B202B]"
            >
              <Download className="h-4 w-4 text-[#EB3B4E]" aria-hidden="true" />
              <span>Download CV</span>
            </motion.a>

            {/* <motion.a
              whileHover={prefersReduced ? undefined : { y: -2 }}
              whileTap={prefersReduced ? undefined : { scale: 0.98 }}
              href={hero.fiverrUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/[0.15] bg-transparent px-5 py-3.5 text-sm font-semibold text-[#F8FAFC] transition-colors hover:border-[#EB3B4E] hover:bg-[#EB3B4E]/15"
            >
              <span>Hire me on Fiverr</span>
              <ExternalLink className="h-4 w-4 text-[#EB3B4E]" aria-hidden="true" />
            </motion.a> */}
          </motion.div>

          {/* Stat Chips */}
          <motion.div
            variants={itemVariants}
            className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4"
          >
            {hero.stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-white/[0.08] bg-[#141820] px-4 py-3.5 shadow-red-soft"
              >
                <p className="font-display text-xl font-extrabold text-[#F8FAFC] sm:text-2xl">
                  {stat.textValue ? (
                    <span className="gradient-text">{stat.textValue}</span>
                  ) : (
                    <AnimatedCounter
                      value={stat.value}
                      decimals={stat.decimals}
                      suffix={stat.suffix}
                    />
                  )}
                </p>
                <p className="mt-0.5 font-mono text-xs font-medium text-[#94A3B8]">
                  {stat.label}
                </p>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* Right Portrait Frame + Floating Tech Badges */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, scale: 0.94, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-[360px] sm:max-w-[400px] lg:col-span-5"
        >
          {/* Ambient Radial Crimson Glow behind Hero illustration */}
          <div
            aria-hidden="true"
            className="ambient-crimson-glow absolute -inset-12 -z-10 rounded-full blur-2xl"
          />
          <div
            aria-hidden="true"
            className="absolute -right-8 -bottom-8 -z-10 h-52 w-52 rounded-full bg-[#EB3B4E]/15 blur-3xl"
          />

          {/* Sleek Dark Glass Container */}
          <div className="relative rounded-[2.5rem] border border-white/[0.08] bg-[#161922] p-3 shadow-red-glow">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-[2.5rem] bg-[radial-gradient(circle_at_50%_30%,rgba(235,59,78,0.16),transparent_65%)]"
            />
            <div className="relative overflow-hidden rounded-[2rem] border border-white/[0.06] bg-[#0B0D11]">
              <img
                src={hero.avatarUrl}
                alt={hero.avatarAlt}
                width={440}
                height={480}
                decoding="async"
                className="aspect-[11/12] w-full object-cover"
              />
            </div>

            {/* Floating Tech Badges */}
            {FLOATING_BADGES.map((badge) => (
              <motion.div
                key={badge.label}
                animate={
                  prefersReduced
                    ? undefined
                    : { y: [0, -7, 0] }
                }
                transition={
                  prefersReduced
                    ? undefined
                    : {
                      duration: 3.4,
                      delay: badge.delay,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }
                }
                className={`absolute ${badge.className} flex items-center gap-2 rounded-2xl border border-white/[0.08] bg-[#141820]/95 px-3 py-2 shadow-red-soft backdrop-blur-md`}
              >
                <TechIcon iconKey={badge.iconKey} className="h-4 w-4" />
                <span className="font-mono text-xs font-semibold text-[#F8FAFC]">
                  {badge.label}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
