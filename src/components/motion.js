import { useEffect, useState } from 'react';

export const easeOut = [0.23, 1, 0.32, 1];

// Parent that staggers its children in (and back out when it leaves the viewport).
export const staggerParent = (stagger = 0.06, delayChildren = 0) => ({
    hidden: {},
    show: { transition: { staggerChildren: stagger, delayChildren } },
});

export const fadeUp = (reduceMotion, distance = 18) => ({
    hidden: reduceMotion ? { opacity: 0 } : { opacity: 0, y: distance, filter: 'blur(6px)' },
    show: reduceMotion
        ? { opacity: 1, transition: { duration: 0.2 } }
        : { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.6, ease: easeOut } },
});

export const popIn = (reduceMotion) => ({
    hidden: reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.85, y: 6 },
    show: reduceMotion
        ? { opacity: 1, transition: { duration: 0.2 } }
        : { opacity: 1, scale: 1, y: 0, transition: { type: 'spring', stiffness: 420, damping: 26 } },
});

export function useMediaQuery(query) {
    const [matches, setMatches] = useState(() =>
        typeof window === 'undefined' ? false : window.matchMedia(query).matches
    );

    useEffect(() => {
        const media = window.matchMedia(query);
        const onChange = () => setMatches(media.matches);
        onChange();
        media.addEventListener('change', onChange);
        return () => media.removeEventListener('change', onChange);
    }, [query]);

    return matches;
}
