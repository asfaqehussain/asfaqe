import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll } from 'framer-motion';
import { FiMenu, FiX } from 'react-icons/fi';
import ThemeToggle from './ThemeToggle';

const navLinks = [
    { name: 'Experience', href: '#experience', id: 'experience' },
    { name: 'Skills', href: '#skills', id: 'skills' },
    { name: 'Focus', href: '#focus', id: 'focus' },
    { name: 'Work', href: '#projects', id: 'projects' },
    { name: 'About', href: '#about', id: 'about' },
];

const easeOut = [0.23, 1, 0.32, 1];

export default function Header() {
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const [active, setActive] = useState('');
    const [hidden, setHidden] = useState(false);
    const reduceMotion = useReducedMotion();
    const { scrollY } = useScroll();
    const headerRef = useRef(null);
    const menuButtonRef = useRef(null);

    useEffect(() => {
        if (!menuOpen) return undefined;

        const onKeyDown = (event) => {
            if (event.key !== 'Escape') return;
            setMenuOpen(false);
            menuButtonRef.current?.focus();
        };
        const onPointerDown = (event) => {
            if (!headerRef.current?.contains(event.target)) setMenuOpen(false);
        };
        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        document.addEventListener('keydown', onKeyDown);
        document.addEventListener('pointerdown', onPointerDown);
        return () => {
            document.body.style.overflow = previousOverflow;
            document.removeEventListener('keydown', onKeyDown);
            document.removeEventListener('pointerdown', onPointerDown);
        };
    }, [menuOpen]);

    useEffect(() => {
        const media = window.matchMedia('(min-width: 768px)');
        const onChange = () => media.matches && setMenuOpen(false);
        media.addEventListener('change', onChange);
        return () => media.removeEventListener('change', onChange);
    }, []);

    // Slide away while scrolling down, come back on any scroll up.
    useMotionValueEvent(scrollY, 'change', (current) => {
        const previous = scrollY.getPrevious() ?? 0;
        setHidden(current > previous && current > 160 && !menuOpen);
    });

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 8);
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    useEffect(() => {
        const nodes = navLinks
            .map((link) => document.getElementById(link.id))
            .filter(Boolean);

        const observer = new IntersectionObserver(
            (entries) => {
                const visible = entries
                    .filter((entry) => entry.isIntersecting)
                    .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
                if (visible) setActive(visible.target.id);
            },
            { rootMargin: '-40% 0px -55% 0px', threshold: 0 }
        );

        nodes.forEach((node) => observer.observe(node));
        return () => observer.disconnect();
    }, []);

    const linkClass = (id, desktop = false) =>
        `inline-flex min-h-11 items-center text-sm transition-colors duration-150 ${desktop ? 'nav-link' : ''} ${
            active === id ? 'text-fg' : 'text-muted hover:text-fg'
        }`;

    return (
        <motion.header
            ref={headerRef}
            initial={reduceMotion ? false : { y: -80, opacity: 0 }}
            animate={{ y: hidden && !reduceMotion ? '-100%' : '0%', opacity: 1 }}
            transition={{ duration: 0.35, ease: easeOut }}
            className={`fixed top-0 left-0 right-0 z-50 ${
                scrolled
                    ? 'border-b border-line bg-[color-mix(in_srgb,var(--bg)_78%,transparent)] backdrop-blur-xl'
                    : 'bg-transparent'
            }`}
        >
            <a
                href="#main"
                className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-[60] focus:rounded-full focus:bg-signal focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-ink"
            >
                Skip to content
            </a>
            <nav className="shell flex h-16 items-center justify-between" aria-label="Main">
                <a href="#home" className="inline-flex min-h-11 items-center text-base font-semibold tracking-tight">
                    Asfaqe
                </a>

                <ul className="hidden items-center gap-6 md:flex">
                    {navLinks.map((link) => (
                        <li key={link.id}>
                            <a href={link.href} className={linkClass(link.id, true)} aria-current={active === link.id ? 'true' : undefined}>
                                {link.name}
                            </a>
                        </li>
                    ))}
                </ul>

                <div className="flex items-center gap-1">
                    <ThemeToggle />
                    <button
                        ref={menuButtonRef}
                        type="button"
                        onClick={() => setMenuOpen((open) => !open)}
                        aria-controls="mobile-menu"
                        className="press inline-flex h-11 w-11 items-center justify-center text-fg md:hidden"
                        aria-expanded={menuOpen}
                        aria-label={menuOpen ? 'Close menu' : 'Open menu'}
                    >
                        {menuOpen ? <FiX className="h-5 w-5" /> : <FiMenu className="h-5 w-5" />}
                    </button>
                </div>
            </nav>

            <AnimatePresence>
            {menuOpen && (
                <motion.div
                    id="mobile-menu"
                    initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -12, filter: 'blur(4px)' }}
                    animate={reduceMotion ? { opacity: 1 } : { opacity: 1, y: 0, filter: 'blur(0px)' }}
                    exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -8, filter: 'blur(4px)' }}
                    transition={{ duration: 0.25, ease: easeOut }}
                    className="shell origin-top pb-4 md:hidden"
                    style={{ transformOrigin: 'top' }}
                >
                    <ul className="border-t border-line pt-2">
                        {navLinks.map((link) => (
                            <li key={link.id}>
                                <a
                                    href={link.href}
                                    onClick={() => setMenuOpen(false)}
                                    className={`${linkClass(link.id)} w-full`}
                                    aria-current={active === link.id ? 'true' : undefined}
                                >
                                    {link.name}
                                </a>
                            </li>
                        ))}
                    </ul>
                </motion.div>
            )}
            </AnimatePresence>
        </motion.header>
    );
}
