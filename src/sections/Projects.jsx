import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Briefcase,
  ExternalLink,
  GraduationCap,
  PackageCheck,
  Sparkles,
  Store,
  X,
  ZoomIn,
} from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import AnimatedSectionHeading from '../components/AnimatedSectionHeading';
import TiltCard from '../components/TiltCard';
import { portfolioData } from '../data/portfolio';
import { useReducedMotionSafe } from '../hooks/useReducedMotionSafe';

const PROJECT_ICONS = {
  GraduationCap,
  Store,
  PackageCheck,
  Briefcase,
};

export default function Projects() {
  const prefersReduced = useReducedMotionSafe();
  const { projects } = portfolioData;
  const [selectedImage, setSelectedImage] = useState(null);

  useEffect(() => {
    if (!selectedImage) return;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setSelectedImage(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedImage]);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative py-20 sm:py-24"
    >
      {/* Soft ambient radial crimson glow behind Featured Project */}
      <div
        aria-hidden="true"
        className="ambient-crimson-glow pointer-events-none absolute top-32 left-1/2 -z-10 h-[440px] w-[560px] max-w-full -translate-x-1/2 rounded-full blur-2xl"
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <AnimatedSectionHeading
          id="projects-heading"
          eyebrow={projects.eyebrow}
          title={projects.title}
          subtitle={projects.subtitle}
        />

        <div className="mt-12 grid items-stretch gap-6 md:grid-cols-2 lg:grid-cols-12">
          {projects.items.map((project, idx) => {
            const Icon = PROJECT_ICONS[project.iconKey] || Briefcase;
            const isFeatured = Boolean(project.featured);

            return (
              <motion.div
                key={project.id}
                initial={prefersReduced ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className={
                  isFeatured
                    ? 'flex md:col-span-2 lg:col-span-12'
                    : 'flex md:col-span-1 lg:col-span-4'
                }
              >
                <TiltCard
                  maxTilt={isFeatured ? 2.5 : 4.5}
                  className="group flex h-full w-full flex-col rounded-2xl border border-white/[0.08] bg-[#141820] p-5 shadow-red-soft transition-all duration-300 hover:border-[#EB3B4E]/45 hover:shadow-red-glow sm:p-6"
                >
                  <article
                    className={`flex h-full flex-col ${isFeatured ? 'lg:grid lg:grid-cols-12 lg:items-center lg:gap-8' : ''
                      }`}
                  >
                    {/* Thumbnail: uniform 16:9 aspect-video across all cards */}
                    <div
                      className={`relative aspect-video w-full overflow-hidden rounded-xl ${isFeatured ? 'lg:col-span-5' : ''
                        } ${project.image
                          ? 'border border-white/[0.06] bg-[#0B0D11]'
                          : `bg-gradient-to-br ${project.gradient} p-6 text-white`
                        }`}
                    >
                      {project.image ? (
                        <button
                          type="button"
                          onClick={() =>
                            setSelectedImage({
                              src: project.image,
                              alt: project.imageAlt || project.title,
                              title: project.title,
                            })
                          }
                          aria-label={`Preview ${project.title} screenshot`}
                          className="group/img relative block h-full w-full cursor-pointer focus:outline-none"
                        >
                          <img
                            src={project.image}
                            alt={project.imageAlt || project.title}
                            loading="lazy"
                            decoding="async"
                            className="h-full w-full object-contain transition-transform duration-500 ease-out group-hover/img:scale-[1.03]"
                          />
                          <span
                            aria-hidden="true"
                            className="pointer-events-none absolute right-2.5 bottom-2.5 inline-flex items-center gap-1.5 rounded-full border border-white/[0.15] bg-[#141820]/85 px-2.5 py-1 font-mono text-[11px] font-medium text-[#F8FAFC] opacity-0 backdrop-blur-sm transition-opacity duration-200 group-hover/img:opacity-100 group-focus-visible/img:opacity-100"
                          >
                            <ZoomIn className="h-3.5 w-3.5 text-[#EB3B4E]" />
                            <span>Preview</span>
                          </span>
                        </button>
                      ) : (
                        <>
                          <div
                            aria-hidden="true"
                            className="absolute -right-8 -bottom-8 h-36 w-36 rounded-full bg-white/15 blur-xl transition-transform duration-500 group-hover:scale-125"
                          />
                          <div
                            aria-hidden="true"
                            className="absolute top-4 right-4 font-mono text-[11px] font-medium tracking-wider uppercase text-white/80"
                          >
                            {project.category}
                          </div>

                          <div className="relative flex h-full flex-col justify-between">
                            {isFeatured ? (
                              <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-white/20 px-3 py-1 font-mono text-xs font-semibold backdrop-blur-sm">
                                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                                Featured
                              </span>
                            ) : (
                              <span />
                            )}

                            <div className="flex items-center gap-3">
                              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/20 backdrop-blur-sm transition-transform duration-300 group-hover:scale-110">
                                <Icon className="h-6 w-6 text-white" aria-hidden="true" />
                              </div>
                              <span className="font-mono text-xs text-white/90">
                                {project.tags[0]} &bull; {project.tags[1]}
                              </span>
                            </div>
                          </div>
                        </>
                      )}
                    </div>

                    {/* Content */}
                    <div
                      className={`flex flex-1 flex-col ${isFeatured ? 'mt-5 lg:col-span-7 lg:mt-0' : 'mt-5'
                        }`}
                    >
                      <div className="flex-1 space-y-3">
                        <h3
                          className={`font-display font-bold text-[#F8FAFC] ${isFeatured ? 'text-2xl sm:text-3xl' : 'text-xl'
                            }`}
                        >
                          {project.title}
                        </h3>

                        <p className="text-sm leading-relaxed text-[#94A3B8] sm:text-base">
                          {project.description}
                        </p>

                        {/* Tech Tags */}
                        <div className="flex flex-wrap gap-2 pt-1">
                          {project.tags.map((tag) => (
                            <span
                              key={tag}
                              className="rounded-lg border border-[#EB3B4E]/20 bg-[#EB3B4E]/12 px-2.5 py-1 font-mono text-xs font-medium text-[#F25C54]"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Action Buttons */}
                      <div className="mt-auto flex flex-wrap items-center gap-3 pt-4">
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full bg-[#EB3B4E] px-4 py-2 text-xs font-semibold text-white shadow-red-soft transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#F25C54] sm:text-sm"
                        >
                          <span>Live Demo</span>
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>

                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.15] bg-[#0B0D11]/70 px-4 py-2 text-xs font-semibold text-[#F8FAFC] transition-colors duration-200 hover:border-[#EB3B4E]/50 hover:bg-[#1B202B] sm:text-sm"
                        >
                          <FaGithub className="h-3.5 w-3.5 text-[#EB3B4E]" aria-hidden="true" />
                          <span>GitHub</span>
                        </a>
                      </div>
                    </div>
                  </article>
                </TiltCard>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Image Lightbox Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={selectedImage.title}
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setSelectedImage(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B0D11]/90 p-4 backdrop-blur-md sm:p-8"
          >
            <button
              type="button"
              onClick={() => setSelectedImage(null)}
              aria-label="Close image preview"
              className="fixed top-4 right-4 z-10 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/[0.15] bg-[#141820] text-[#F8FAFC] transition-colors hover:border-[#EB3B4E] hover:bg-[#EB3B4E] hover:text-white sm:top-6 sm:right-6"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>

            <div
              onClick={(event) => event.stopPropagation()}
              className="flex max-h-[90vh] max-w-[94vw] flex-col items-center gap-3"
            >
              <motion.img
                src={selectedImage.src}
                alt={selectedImage.alt}
                initial={prefersReduced ? false : { scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={prefersReduced ? undefined : { scale: 0.95, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="max-h-[82vh] max-w-full rounded-2xl border border-white/[0.12] bg-[#0B0D11] object-contain shadow-red-glow"
              />
              <p className="font-mono text-xs text-[#94A3B8]">
                {selectedImage.title}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
