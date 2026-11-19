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
                    {skills.map((group, index) => (
                        <Reveal key={group.category} delay={(index % 3) * 0.08} from="scale" className="h-full">
                            <TiltCard className="panel h-full p-5">
                                <h3 className="text-base font-semibold">{group.category}</h3>
                                <motion.ul
                                    className="mt-4 flex flex-wrap gap-2"
                                    variants={staggerParent(0.04, 0.2)}
                                    initial="hidden"
                                    whileInView="show"
                                    viewport={{ once: false, amount: 0.4 }}
                                >
                                    {group.items.map((item) => (
                                        <motion.li
                                            key={item}
                                            variants={popIn(reduceMotion)}
                                            className="chip rounded-full border border-line bg-[color-mix(in_srgb,var(--bg)_55%,transparent)] px-3 py-1.5 text-sm text-muted"
                                        >
                                            {item}
                                        </motion.li>
                                    ))}
                                </motion.ul>
                            </TiltCard>
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    );
}
