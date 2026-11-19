import { motion, useReducedMotion } from 'framer-motion';
import { easeOut } from './motion';

const offsets = {
    up: { y: 28 },
    left: { x: -40 },
    right: { x: 40 },
    scale: { scale: 0.92 },
};

// Animates in when scrolled into view and back out when scrolled away (set once to keep it).
export default function Reveal({ children, className, delay = 0, from = 'up', once = false, as = 'div' }) {
    const reduceMotion = useReducedMotion();
    const Tag = motion[as];

    const hidden = reduceMotion
        ? { opacity: 0 }
        : { opacity: 0, filter: 'blur(8px)', ...offsets[from] };
    const shown = reduceMotion
        ? { opacity: 1 }
        : { opacity: 1, filter: 'blur(0px)', x: 0, y: 0, scale: 1 };

    return (
        <Tag
            className={className}
            initial={hidden}
            whileInView={shown}
            viewport={{ once, amount: 0.2 }}
            transition={{
                duration: reduceMotion ? 0.2 : 0.7,
                delay: reduceMotion ? 0 : delay,
                ease: easeOut,
            }}
        >
            {children}
        </Tag>
    );
}
