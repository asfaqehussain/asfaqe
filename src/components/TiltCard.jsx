import { motion, useMotionTemplate, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion';

// Card that tilts toward the pointer in 3D and shows a soft spotlight where the pointer is.
export default function TiltCard({ children, className = '', innerClassName = '', max = 8, ...rest }) {
    const reduceMotion = useReducedMotion();
    const px = useMotionValue(0.5);
    const py = useMotionValue(0.5);
    const spring = { stiffness: 260, damping: 22, mass: 0.6 };
    const rotateX = useSpring(useTransform(py, [0, 1], [max, -max]), spring);
    const rotateY = useSpring(useTransform(px, [0, 1], [-max, max]), spring);
    const glowX = useTransform(px, (v) => `${v * 100}%`);
    const glowY = useTransform(py, (v) => `${v * 100}%`);
    const glow = useMotionTemplate`radial-gradient(420px circle at ${glowX} ${glowY}, color-mix(in srgb, var(--signal) 16%, transparent), transparent 60%)`;

    const onMove = (event) => {
        if (event.pointerType !== 'mouse') return;
        const rect = event.currentTarget.getBoundingClientRect();
        px.set((event.clientX - rect.left) / rect.width);
        py.set((event.clientY - rect.top) / rect.height);
    };
    const onLeave = () => {
        px.set(0.5);
        py.set(0.5);
    };

    if (reduceMotion) {
        return (
            <div className={className} {...rest}>
                <div className={innerClassName}>{children}</div>
            </div>
        );
    }

    return (
        <motion.div
            className={`tilt-card group relative ${className}`}
            style={{ rotateX, rotateY, transformPerspective: 900 }}
            onPointerMove={onMove}
            onPointerLeave={onLeave}
            {...rest}
        >
            <motion.div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                style={{ background: glow }}
            />
            <div className={`relative h-full ${innerClassName}`}>{children}</div>
        </motion.div>
    );
}
