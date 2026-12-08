import { motion, useReducedMotion } from 'framer-motion';
import { engineeringFocus } from '../data/portfolioData';
import MaskText from './MaskText';
import Reveal from './Reveal';
import { fadeUp, staggerParent } from './motion';

function FocusList({ title, description, items, exploring = false }) {
    const reduceMotion = useReducedMotion();

    return (
        <div className="panel h-full p-6 md:p-8">
            <div className="flex items-center gap-2">
                <span
                    aria-hidden="true"
                    className={`h-2 w-2 rounded-full ${exploring ? 'border border-dashed border-muted' : 'bg-signal'}`}
                />
                <h3 className="text-base font-semibold">{title}</h3>
            </div>
            <p className="mt-1 text-sm text-muted">{description}</p>
            <motion.ul
                className="mt-6 space-y-4"
                variants={staggerParent(0.06, 0.1)}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.3 }}
            >
                {items.map((item) => (
                    <motion.li key={item.title} variants={fadeUp(reduceMotion, 10)} className="border-t border-line pt-4 first:border-t-0 first:pt-0">
                        <p className="text-sm font-semibold md:text-base">{item.title}</p>
                        <p className="mt-1 text-sm leading-relaxed text-muted">{item.note}</p>
                    </motion.li>
                ))}
            </motion.ul>
        </div>
    );
}

export default function EngineeringFocus() {
    return (
        <section id="focus" className="scroll-mt-20 py-16 md:py-24">
            <div className="shell">
                <Reveal>
                    <p className="text-sm text-signal">What I work on</p>
                </Reveal>
                <MaskText className="mt-2 font-display text-3xl font-semibold leading-[1.15] md:text-4xl">
                    Engineering Focus
                </MaskText>

                <div className="mt-10 grid gap-4 lg:grid-cols-[1.4fr_1fr]">
                    <Reveal from="scale" className="h-full">
                        <FocusList
                            title="Hands-on"
                            description="Work I have shipped in production apps."
                            items={engineeringFocus.handsOn}
                        />
                    </Reveal>
                    <Reveal from="scale" delay={0.08} className="h-full">
                        <FocusList
                            title="Currently exploring"
                            description="Areas I am learning and experimenting with, not yet in production."
                            items={engineeringFocus.exploring}
                            exploring
                        />
                    </Reveal>
                </div>
            </div>
        </section>
    );
}
