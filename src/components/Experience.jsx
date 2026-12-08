import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { experience } from '../data/portfolioData';
import MaskText from './MaskText';
import Reveal from './Reveal';
import TiltCard from './TiltCard';
import { fadeUp, staggerParent } from './motion';

export default function Experience() {
    const listRef = useRef(null);
    const reduceMotion = useReducedMotion();
    const { scrollYProgress } = useScroll({
        target: listRef,
        offset: ['start 80%', 'end 40%'],
    });
    const scale = useTransform(scrollYProgress, [0, 1], ['scaleY(0)', 'scaleY(1)']);

    return (
        <section id="experience" className="scroll-mt-20 py-16 md:py-24">
            <div className="shell">
                <Reveal>
                    <p className="text-sm text-signal">Career</p>
                </Reveal>
                <MaskText className="mt-2 font-display text-3xl font-semibold leading-[1.15] md:text-4xl">
                    Experience
                </MaskText>

                <ol ref={listRef} className="relative mt-10 space-y-4">
                    <motion.div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-y-0 left-0 w-0.5 origin-top bg-gradient-to-b from-signal via-signal to-line"
                        style={{ transform: reduceMotion ? 'scaleY(1)' : scale, transformOrigin: 'top' }}
                    />
                    {experience.map((job, index) => (
                        <li key={job.id}>
                            <Reveal from={index % 2 ? 'right' : 'left'} className="relative pl-6 md:pl-8">
                            <span
                                aria-hidden="true"
                                className="absolute left-0 top-9 h-3 w-3 -translate-x-1/2 rounded-full border-2 border-signal bg-[var(--bg)] shadow-[0_0_0_4px_color-mix(in_srgb,var(--signal)_18%,transparent)]"
                            />
                            <TiltCard max={4} className="panel p-5 md:p-7" innerClassName="grid gap-4 md:grid-cols-[auto_1fr]">
                            <div className="flex h-16 w-40 items-center justify-center rounded-xl bg-white px-3 transition-transform duration-300 group-hover:scale-105">
                                <img
                                    src={job.logo}
                                    alt={`${job.company} logo`}
                                    loading="lazy"
                                    decoding="async"
                                    className="max-h-12 max-w-full object-contain"
                                />
                            </div>
                            <div>
                                <div className="flex flex-wrap items-start justify-between gap-3">
                                    <div>
                                        <h3 className="text-xl font-semibold tracking-tight">{job.company}</h3>
                                        <p className="mt-1 flex items-center gap-2 text-base">
                                            {job.current && (
                                                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-signal" aria-hidden="true" />
                                            )}
                                            {job.role}
                                        </p>
                                    </div>
                                    <p className="text-sm text-muted">
                                        {job.duration}, {job.location}
                                    </p>
                                </div>
                                <motion.ul
                                    className="mt-4 space-y-2"
                                    variants={staggerParent(0.07, 0.25)}
                                    initial="hidden"
                                    whileInView="show"
                                    viewport={{ once: false, amount: 0.3 }}
                                >
                                    {job.highlights.map((point) => (
                                        <motion.li key={point} variants={fadeUp(reduceMotion, 10)} className="text-sm leading-relaxed text-muted">
                                            {point}
                                        </motion.li>
                                    ))}
                                </motion.ul>
                            </div>
                            </TiltCard>
                            </Reveal>
                        </li>
                    ))}
                </ol>
            </div>
        </section>
    );
}
