import { motion, useReducedMotion } from 'framer-motion';
import { skills } from '../data/portfolioData';
import MaskText from './MaskText';
import Reveal from './Reveal';
import TiltCard from './TiltCard';
import { popIn, staggerParent } from './motion';

export default function Skills() {
    const reduceMotion = useReducedMotion();

    return (
        <section id="skills" className="scroll-mt-20 py-16 md:py-24">
            <div className="shell">
                <Reveal>
                    <p className="text-sm text-signal">Toolkit</p>
                </Reveal>
                <MaskText className="mt-2 font-display text-3xl font-semibold leading-[1.15] md:text-4xl">
                    Skills
                </MaskText>

                <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                    {skills.map((group, index) => {
                        const items = group.items.map((item) => (typeof item === 'string' ? { name: item } : item));
                        const hasExploring = items.some((item) => item.exploring);

                        return (
                            <Reveal key={group.category} delay={(index % 3) * 0.08} from="scale" className="h-full">
                                <TiltCard className="panel h-full p-5">
                                    <h3 className="text-base font-semibold">{group.category}</h3>
                                    <motion.ul
                                        className="mt-4 flex flex-wrap gap-2"
                                        variants={staggerParent(0.04, 0.2)}
                                        initial="hidden"
                                        whileInView="show"
                                        viewport={{ once: true, amount: 0.4 }}
                                    >
                                        {items.map((item) => (
                                            <motion.li
                                                key={item.name}
                                                variants={popIn(reduceMotion)}
                                                className={`chip rounded-full border bg-[color-mix(in_srgb,var(--bg)_55%,transparent)] px-3 py-1.5 text-sm text-muted ${
                                                    item.exploring ? 'border-dashed border-muted' : 'border-line'
                                                }`}
                                            >
                                                {item.name}
                                                {item.exploring && <span className="sr-only"> (currently exploring)</span>}
                                            </motion.li>
                                        ))}
                                    </motion.ul>
                                    {hasExploring && (
                                        <p className="mt-4 flex items-center gap-2 text-xs text-muted">
                                            <span className="inline-block h-3 w-5 rounded-full border border-dashed border-muted" aria-hidden="true" />
                                            Currently exploring
                                        </p>
                                    )}
                                </TiltCard>
                            </Reveal>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
