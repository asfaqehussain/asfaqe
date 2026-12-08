import { useId, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { FiChevronDown } from 'react-icons/fi';
import { projects } from '../data/portfolioData';
import MaskText from './MaskText';
import Reveal from './Reveal';
import { easeOut, popIn, staggerParent, useMediaQuery } from './motion';

const featured = projects.filter((project) => project.featured);
const secondary = projects.filter((project) => !project.featured);

function ProjectLinks({ links, className = '' }) {
    if (!links?.length) return null;

    return (
        <div className={`flex flex-wrap gap-x-4 ${className}`}>
            {links.map((link) => (
                <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-11 items-center gap-1 text-sm text-fg transition-colors duration-150 hover:text-signal"
                >
                    {link.label}
                    <span className="link-arrow" aria-hidden="true">→</span>
                </a>
            ))}
        </div>
    );
}

function Tags({ tags, reduceMotion }) {
    return (
        <motion.ul
            className="flex flex-wrap gap-2"
            variants={staggerParent(0.05, 0.15)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.5 }}
        >
            {tags.map((tag) => (
                <motion.li
                    key={tag}
                    variants={popIn(reduceMotion)}
                    className="rounded-full border border-line px-2.5 py-1 text-xs text-muted"
                >
                    {tag}
                </motion.li>
            ))}
        </motion.ul>
    );
}

function CaseStudy({ project, reduceMotion }) {
    const [open, setOpen] = useState(false);
    const panelId = useId();

    return (
        <div className="mt-5 border-t border-line pt-2">
            <button
                type="button"
                onClick={() => setOpen((value) => !value)}
                aria-expanded={open}
                aria-controls={panelId}
                className="press inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-fg transition-colors duration-150 hover:text-signal"
            >
                {open ? 'Hide case study' : 'Read case study'}
                <FiChevronDown
                    aria-hidden="true"
                    className={`h-4 w-4 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
                />
            </button>
            <AnimatePresence initial={false}>
                {open && (
                    <motion.div
                        id={panelId}
                        key="case-study"
                        initial={reduceMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                        animate={reduceMotion ? { opacity: 1 } : { height: 'auto', opacity: 1 }}
                        exit={reduceMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                        transition={{ duration: reduceMotion ? 0.15 : 0.3, ease: easeOut }}
                        className="overflow-hidden"
                    >
                        <div className="pb-1 pt-2">
                            <p className="text-sm leading-relaxed text-muted">{project.caseStudy.overview}</p>
                            <ul className="mt-3 space-y-2">
                                {project.caseStudy.highlights.map((point) => (
                                    <li key={point} className="flex gap-2 text-sm leading-relaxed text-muted">
                                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-signal" aria-hidden="true" />
                                        {point}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}

function FeaturedBody({ project, reduceMotion }) {
    return (
        <article className="project-card panel group relative grid h-full overflow-hidden md:grid-cols-[0.8fr_1.2fr]">
            <div
                className="shot relative flex h-56 items-center justify-center overflow-hidden md:h-full md:min-h-[360px]"
                style={project.wash ? { background: project.wash } : undefined}
            >
                <img
                    src={project.image}
                    alt={`${project.title} app icon`}
                    width="512"
                    height="512"
                    loading="lazy"
                    decoding="async"
                    className="h-auto max-h-[55%] w-auto max-w-[55%] rounded-[22%] object-contain shadow-2xl"
                />
            </div>

            <div className="flex flex-col justify-center p-5 md:p-8">
                <h3 className="font-display text-2xl font-semibold tracking-tight">{project.title}</h3>
                <ProjectLinks links={project.links} className="mt-1" />
                <p className="mt-3 text-sm leading-relaxed text-muted md:text-base">{project.problem}</p>

                {project.contribution?.length > 0 && (
                    <div className="mt-5">
                        <p className="text-xs font-semibold uppercase tracking-wider text-muted">My contribution</p>
                        <ul className="mt-2 space-y-2">
                            {project.contribution.map((point) => (
                                <li key={point} className="flex gap-2 text-sm leading-relaxed">
                                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-signal" aria-hidden="true" />
                                    {point}
                                </li>
                            ))}
                        </ul>
                    </div>
                )}

                <div className="mt-5">
                    <Tags tags={project.tags} reduceMotion={reduceMotion} />
                </div>

                {project.caseStudy && <CaseStudy project={project} reduceMotion={reduceMotion} />}
            </div>
        </article>
    );
}

// One card in the sticky stack: it pins near the top, then shrinks and dims as the next card slides over it.
function StackCard({ project, index, total, progress, reduceMotion }) {
    const start = index / total;
    const behind = total - index - 1;
    const scale = useTransform(progress, [start, 1], [1, 1 - behind * 0.02]);
    const shade = useTransform(progress, [start, 1], [0, Math.min(behind * 0.05, 0.45)]);

    return (
        <li className="stack-card sticky" style={{ top: `calc(88px + ${Math.min(index, 8) * 12}px)` }}>
            <motion.div
                style={{ scale, transformOrigin: 'top center' }}
                initial={{ opacity: 0, y: 80, rotateX: -12 }}
                whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.8, ease: easeOut }}
                className="relative shadow-[0_-20px_60px_-30px_rgba(0,0,0,0.45)] [border-radius:1.25rem]"
            >
                <FeaturedBody project={project} reduceMotion={reduceMotion} />
                <motion.div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 rounded-[1.25rem] bg-black"
                    style={{ opacity: shade }}
                />
            </motion.div>
        </li>
    );
}

function SecondaryCard({ project, reduceMotion }) {
    return (
        <article className="project-card panel flex h-full flex-col overflow-hidden">
            {project.screenshot && (
                <div className="shot flex h-56 items-end justify-center overflow-hidden border-b border-line bg-[color-mix(in_srgb,var(--fg)_4%,transparent)] px-6 pt-6">
                    <img
                        src={project.screenshot}
                        alt={project.screenshotAlt}
                        width="300"
                        height="533"
                        loading="lazy"
                        decoding="async"
                        className="h-full w-auto rounded-t-xl object-cover object-top shadow-xl"
                    />
                </div>
            )}
            <div className="flex flex-1 flex-col p-5">
                <div className="flex items-center gap-3">
                    {project.image ? (
                        <img
                            src={project.image}
                            alt=""
                            width="40"
                            height="40"
                            loading="lazy"
                            decoding="async"
                            className="h-10 w-10 shrink-0 rounded-xl bg-white object-contain p-0.5"
                        />
                    ) : (
                        <span
                            aria-hidden="true"
                            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-line text-sm font-semibold text-muted"
                        >
                            {project.title.charAt(0)}
                        </span>
                    )}
                    <h4 className="text-lg font-semibold tracking-tight">{project.title}</h4>
                </div>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{project.description}</p>
                <div className="mt-4">
                    <Tags tags={project.tags} reduceMotion={reduceMotion} />
                </div>
                {project.links?.length > 0 ? (
                    <ProjectLinks links={project.links} className="mt-2" />
                ) : (
                    <p className="mt-4 text-xs text-muted">Private client app, no public link</p>
                )}
            </div>
        </article>
    );
}

export default function Projects() {
    const reduceMotion = useReducedMotion();
    const wide = useMediaQuery('(min-width: 768px)');
    const stack = wide && !reduceMotion;
    const listRef = useRef(null);
    const { scrollYProgress } = useScroll({ target: listRef, offset: ['start 88px', 'end end'] });

    return (
        <section id="projects" className="scroll-mt-20 py-16 md:py-24">
            <div className="shell">
                <Reveal>
                    <p className="text-sm text-signal">Selected work</p>
                </Reveal>
                <MaskText className="mt-2 font-display text-3xl font-semibold leading-[1.15] md:text-4xl">
                    Apps in the wild
                </MaskText>

                {stack ? (
                    <ul ref={listRef} className="relative mt-10 flex flex-col gap-[14vh] pb-[6vh] [perspective:1200px]">
                        {featured.map((project, index) => (
                            <StackCard
                                key={project.id}
                                project={project}
                                index={index}
                                total={featured.length}
                                progress={scrollYProgress}
                                reduceMotion={reduceMotion}
                            />
                        ))}
                    </ul>
                ) : (
                    <ul ref={listRef} className="mt-10 grid gap-6">
                        {featured.map((project) => (
                            <li key={project.id}>
                                <Reveal from="scale" once>
                                    <FeaturedBody project={project} reduceMotion={reduceMotion} />
                                </Reveal>
                            </li>
                        ))}
                    </ul>
                )}

                <div className="mt-16 md:mt-20">
                    <Reveal>
                        <h3 className="font-display text-2xl font-semibold tracking-tight">More projects</h3>
                        <p className="mt-2 text-sm text-muted">Other apps and sites I have built or contributed to.</p>
                    </Reveal>
                    <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                        {secondary.map((project, index) => (
                            <li key={project.id}>
                                <Reveal from="scale" once delay={(index % 3) * 0.06} className="h-full">
                                    <SecondaryCard project={project} reduceMotion={reduceMotion} />
                                </Reveal>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </section>
    );
}
