import { useRef } from 'react';
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import { personalInfo } from '../data/portfolioData';
import CountUp from './CountUp';
import MaskText from './MaskText';
import { easeOut, fadeUp, popIn, staggerParent } from './motion';

const textLinks = [
    { label: 'LinkedIn', href: personalInfo.social.linkedin, external: true },
    { label: 'GitHub', href: personalInfo.social.github, external: true },
    { label: 'Email', href: `mailto:${personalInfo.email}`, external: false },
];

const facts = [
    { id: 'years', label: 'Experience' },
    { id: 'stack', value: 'React Native', label: 'TypeScript' },
    { id: 'location', value: 'Ahmedabad', label: 'India' },
];

export default function Hero() {
    const reduceMotion = useReducedMotion();
    const sectionRef = useRef(null);

    // Scroll-out: content drifts up and fades, art drifts slower for depth.
    const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end start'] });
    const textY = useTransform(scrollYProgress, [0, 1], [0, -120]);
    const artY = useTransform(scrollYProgress, [0, 1], [0, -40]);
    const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

    // Mouse parallax on the art.
    const mx = useMotionValue(0);
    const my = useMotionValue(0);
    const spring = { stiffness: 120, damping: 18 };
    const artX = useSpring(useTransform(mx, [-0.5, 0.5], [-18, 18]), spring);
    const artTiltY = useSpring(useTransform(mx, [-0.5, 0.5], [-6, 6]), spring);
    const artTiltX = useSpring(useTransform(my, [-0.5, 0.5], [6, -6]), spring);

    const onMove = (event) => {
        if (reduceMotion || event.pointerType !== 'mouse') return;
        const rect = event.currentTarget.getBoundingClientRect();
        mx.set((event.clientX - rect.left) / rect.width - 0.5);
        my.set((event.clientY - rect.top) / rect.height - 0.5);
    };

    const item = fadeUp(reduceMotion);

    return (
        <section
            ref={sectionRef}
            id="home"
            onPointerMove={onMove}
            className="shell grid items-center gap-12 pb-20 pt-28 md:grid-cols-[1.1fr_0.9fr] md:pb-28 md:pt-36"
        >
            <motion.div
                variants={staggerParent(0.12, 0.1)}
                initial="hidden"
                animate="show"
                style={reduceMotion ? undefined : { y: textY, opacity: fade }}
            >
                <motion.div variants={item}>
                    <p className="inline-flex items-center gap-2 rounded-full border border-line bg-[color-mix(in_srgb,var(--bg)_70%,transparent)] px-3 py-1.5 text-sm text-muted backdrop-blur-md">
                        <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
                            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-signal opacity-75 motion-reduce:hidden" />
                            <span className="relative h-1.5 w-1.5 rounded-full bg-signal" />
                        </span>
                        Available for opportunities
                    </p>
                </motion.div>

                <motion.p variants={item} className="mt-6 text-base font-semibold tracking-tight">
                    {personalInfo.name}
                </motion.p>

                <MaskText as="h1" onLoad className="mt-2 max-w-xl font-display text-4xl font-semibold leading-[1.12] sm:text-5xl md:text-6xl">
                    {personalInfo.headline}
                </MaskText>

                <motion.p variants={item} className="mt-6 max-w-xl text-lg leading-relaxed">
                    {personalInfo.subtitle}
                </motion.p>
                <motion.p variants={item} className="mt-3 max-w-xl text-base leading-relaxed text-muted">
                    {personalInfo.summary}
                </motion.p>

                <motion.div variants={item} className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-1">
                    <motion.a
                        href={personalInfo.resumeUrl}
                        target="_blank"
                        rel="noreferrer"
                        whileHover={reduceMotion ? undefined : { scale: 1.05, y: -2 }}
                        whileTap={reduceMotion ? undefined : { scale: 0.96 }}
                        transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                        className="btn-shine relative inline-flex min-h-11 items-center overflow-hidden rounded-full bg-signal px-5 text-sm font-semibold text-ink shadow-[0_8px_30px_-8px_var(--signal)]"
                    >
                        Read resume
                    </motion.a>
                    {textLinks.map((link) => (
                        <a
                            key={link.label}
                            href={link.href}
                            {...(link.external ? { target: '_blank', rel: 'noreferrer' } : {})}
                            className="nav-link inline-flex min-h-11 items-center text-sm text-muted transition-colors duration-150 hover:text-fg"
                        >
                            {link.label}
                        </a>
                    ))}
                </motion.div>

                <motion.dl variants={staggerParent(0.08)} className="mt-10 grid max-w-lg grid-cols-3 gap-3">
                    {facts.map((fact) => (
                        <motion.div
                            key={fact.id}
                            variants={popIn(reduceMotion)}
                            whileHover={reduceMotion ? undefined : { y: -4 }}
                            className="panel px-3 py-3"
                        >
                            <dt className="text-sm font-semibold">
                                {fact.id === 'years' ? <CountUp to={personalInfo.yearsExperience} suffix="+ yrs" /> : fact.value}
                            </dt>
                            <dd className="mt-1 text-xs text-muted">{fact.label}</dd>
                        </motion.div>
                    ))}
                </motion.dl>
            </motion.div>

            <motion.div
                className="mx-auto w-full min-w-0 max-w-md md:max-w-none [perspective:1000px]"
                aria-hidden="true"
                initial={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.9, y: 30 }}
                animate={reduceMotion ? { opacity: 1 } : { opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: reduceMotion ? 0.2 : 1, delay: reduceMotion ? 0 : 0.3, ease: easeOut }}
                style={reduceMotion ? undefined : { y: artY, opacity: fade }}
            >
                <motion.div
                    className="hero-float"
                    style={reduceMotion ? undefined : { x: artX, rotateX: artTiltX, rotateY: artTiltY }}
                >
                    <img src="/hero/developer-art-light.png?v=4" alt="" width="944" height="686" decoding="async" fetchpriority="high" className="h-auto w-full dark:hidden" />
                    <img src="/hero/developer-art.png?v=4" alt="" width="944" height="686" decoding="async" fetchpriority="high" className="hidden h-auto w-full dark:block" />
                </motion.div>
            </motion.div>
        </section>
    );
}
