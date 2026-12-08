import { lazy, Suspense, useRef, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { FiMessageSquare } from 'react-icons/fi';

const AskPanel = lazy(() => import('./AskPanel'));

export default function AskAssistant() {
    const [open, setOpen] = useState(false);
    const triggerRef = useRef(null);

    const close = () => {
        setOpen(false);
        triggerRef.current?.focus();
    };

    return (
        <>
            <button
                ref={triggerRef}
                type="button"
                onClick={() => setOpen(true)}
                aria-haspopup="dialog"
                aria-expanded={open}
                className={`press fixed bottom-4 right-4 z-40 inline-flex min-h-11 items-center gap-2 rounded-full border border-line bg-[color-mix(in_srgb,var(--bg)_85%,transparent)] px-4 text-sm font-medium text-fg shadow-lg backdrop-blur-md transition-[opacity,border-color] duration-150 hover:border-signal md:bottom-6 md:right-6 ${
                    open ? 'pointer-events-none opacity-0' : 'opacity-100'
                }`}
            >
                <FiMessageSquare className="h-4 w-4 text-signal" aria-hidden="true" />
                Ask about my work
            </button>

            <Suspense fallback={null}>
                <AnimatePresence>{open && <AskPanel key="ask-panel" onClose={close} />}</AnimatePresence>
            </Suspense>
        </>
    );
}
