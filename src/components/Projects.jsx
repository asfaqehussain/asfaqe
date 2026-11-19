import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { projects } from '../data/portfolioData';
import MaskText from './MaskText';
import Reveal from './Reveal';
import { popIn, staggerParent, useMediaQuery } from './motion';

function ProjectBody({ project, reduceMotion }) {
    const contain = project.fit === 'contain';

    return (
        <div className="project-card panel group relative grid h-full overflow-hidden md:grid-cols-[0.9fr_1.1fr]">
            {project.image ? (
                <div
                    className="shot relative flex h-56 items-center justify-center overflow-hidden md:h-full md:min-h-[320px]"
                    style={contain && project.wash ? { background: project.wash } : undefined}
                >
                    <img
                        src={project.image}
                        alt=""
                        loading="lazy"
                        className={contain ? 'max-h-[60%] max-w-[60%] rounded-[22%] object-contain shadow-2xl' : 'h-full w-full object-cover object-top'}
                    />
                </div>
            ) : (
                <div className="flex h-40 items-end border-b border-line px-6 pb-5 md:h-full md:border-b-0 md:border-r">
                    <p className="text-sm text-muted">Screenshot not public yet</p>
                </div>
            )}

            <div className="flex flex-col justify-center p-5 md:p-8">
                <div className="flex items-start gap-3">
                    {project.icon && project.icon !== project.image && (
                        <img src={project.icon} alt="" className="h-12 w-12 shrink-0 rounded-xl bg-white object-contain p-0.5" />
                    )}
                    <div className="min-w-0 flex-1">
                        <h3 className="font-display text-2xl font-semibold tracking-tight">{project.title}</h3>
                        {project.links?.length > 0 && (
                            <div className="mt-1 flex flex-wrap gap-x-4">
                                {project.links.map((link) => (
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
                        )}
                    </div>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-muted md:text-base">{project.description}</p>
                <motion.ul
                    className="mt-5 flex flex-wrap gap-2"
                    variants={staggerParent(0.05, 0.15)}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: false, amount: 0.5 }}
                >
                    {project.tags.map((tag) => (
                        <motion.li
                            key={tag}
                            variants={popIn(reduceMotion)}
                            className="rounded-full border border-line px-2.5 py-1 text-xs text-muted"
                        >
                            {tag}
                        </motion.li>
                    ))}
                </motion.ul>
            </div>
        </div>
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
                transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
                className="relative shadow-[0_-20px_60px_-30px_rgba(0,0,0,0.45)] [border-radius:1.25rem]"
            >
                <ProjectBody project={project} reduceMotion={reduceMotion} />
                <motion.div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 rounded-[1.25rem] bg-black"
                    style={{ opacity: shade }}
                />
            </motion.div>
        </li>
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
                        {projects.map((project, index) => (
                            <StackCard
                                key={project.id}
                                project={project}
                                index={index}
                                total={projects.length}
                                progress={scrollYProgress}
                                reduceMotion={reduceMotion}
                            />
                        ))}
                    </ul>
                ) : (
                    <ul ref={listRef} className="mt-10 grid gap-6">
                        {projects.map((project) => (
                            <li key={project.id}>
                                <Reveal from="scale">
                                    <ProjectBody project={project} reduceMotion={reduceMotion} />
                                </Reveal>
                            </li>
                        ))}
                    </ul>
                )}
            </div>
        </section>
    );
}
