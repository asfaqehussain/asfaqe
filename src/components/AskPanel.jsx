import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { FiArrowUp, FiX } from 'react-icons/fi';
import { suggestedQuestions } from '../data/assistantKnowledge';
import { answerQuestion } from '../lib/answer';
import { easeOut } from './motion';

const FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])';

export default function AskPanel({ onClose }) {
    const reduceMotion = useReducedMotion();
    const panelRef = useRef(null);
    const inputRef = useRef(null);
    const logRef = useRef(null);
    const [question, setQuestion] = useState('');
    const [history, setHistory] = useState([]);

    useEffect(() => {
        inputRef.current?.focus();
    }, []);

    useEffect(() => {
        const log = logRef.current;
        if (log) log.scrollTop = log.scrollHeight;
    }, [history]);

    const ask = (text) => {
        const trimmed = text.trim();
        if (!trimmed) return;
        setHistory((items) => [...items, { id: items.length, question: trimmed, ...answerQuestion(trimmed) }]);
        setQuestion('');
        inputRef.current?.focus();
    };

    const onKeyDown = (event) => {
        if (event.key === 'Escape') {
            event.stopPropagation();
            onClose();
            return;
        }
        if (event.key !== 'Tab') return;

        const nodes = [...panelRef.current.querySelectorAll(FOCUSABLE)];
        if (!nodes.length) return;
        const first = nodes[0];
        const last = nodes[nodes.length - 1];
        if (event.shiftKey && document.activeElement === first) {
            event.preventDefault();
            last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
            event.preventDefault();
            first.focus();
        }
    };

    return (
        <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="ask-title"
            onKeyDown={onKeyDown}
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.98 }}
            animate={reduceMotion ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: reduceMotion ? 0.15 : 0.25, ease: easeOut }}
            style={{ transformOrigin: 'bottom right' }}
            className="fixed inset-x-3 bottom-3 z-50 flex max-h-[min(640px,calc(100dvh-1.5rem))] flex-col overflow-hidden rounded-[1.25rem] border border-line bg-[var(--bg)] shadow-2xl sm:inset-x-auto sm:right-6 sm:bottom-6 sm:w-[400px]"
        >
            <div className="flex items-start justify-between gap-4 border-b border-line px-5 py-4">
                <div>
                    <h2 id="ask-title" className="text-base font-semibold">Ask about my work</h2>
                    <p className="mt-0.5 text-xs text-muted">Answers come only from Asfaqe&apos;s portfolio and resume.</p>
                </div>
                <button
                    type="button"
                    onClick={onClose}
                    aria-label="Close"
                    className="press -mr-2 -mt-1 inline-flex h-11 w-11 shrink-0 items-center justify-center text-muted transition-colors duration-150 hover:text-fg"
                >
                    <FiX className="h-5 w-5" aria-hidden="true" />
                </button>
            </div>

            <div ref={logRef} className="flex-1 space-y-5 overflow-y-auto px-5 py-4" aria-live="polite">
                {history.length === 0 && (
                    <div>
                        <p className="text-sm text-muted">Try one of these:</p>
                        <ul className="mt-3 flex flex-col items-start gap-2">
                            {suggestedQuestions.map((item) => (
                                <li key={item}>
                                    <button
                                        type="button"
                                        onClick={() => ask(item)}
                                        className="chip rounded-full border border-line px-3 py-1.5 text-left text-sm text-fg hover:border-signal"
                                    >
                                        {item}
                                    </button>
                                </li>
                            ))}
                        </ul>
                    </div>
                )}

                {history.map((entry) => (
                    <div key={entry.id}>
                        <p className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-md bg-[color-mix(in_srgb,var(--fg)_8%,transparent)] px-3.5 py-2 text-sm">
                            {entry.question}
                        </p>
                        <div className="mt-3 space-y-3">
                            {entry.answers.map((answer) => (
                                <div key={answer.text}>
                                    <p className={`text-sm leading-relaxed ${entry.found ? 'text-fg' : 'text-muted'}`}>{answer.text}</p>
                                    {answer.sources.length > 0 && (
                                        <p className="mt-1.5 text-xs text-muted">
                                            Projects: {answer.sources.join(', ')}
                                        </p>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>

            <form
                className="flex items-center gap-2 border-t border-line p-3"
                onSubmit={(event) => {
                    event.preventDefault();
                    ask(question);
                }}
            >
                <label htmlFor="ask-input" className="sr-only">Your question</label>
                <input
                    id="ask-input"
                    ref={inputRef}
                    type="text"
                    value={question}
                    onChange={(event) => setQuestion(event.target.value)}
                    placeholder="e.g. Has he used Stripe?"
                    autoComplete="off"
                    className="min-h-11 flex-1 rounded-full border border-line bg-transparent px-4 text-sm text-fg placeholder:text-muted focus:border-signal focus:outline-none"
                />
                <button
                    type="submit"
                    aria-label="Ask"
                    disabled={!question.trim()}
                    className="press inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-signal text-ink transition-opacity duration-150 disabled:opacity-40"
                >
                    <FiArrowUp className="h-4 w-4" aria-hidden="true" />
                </button>
            </form>
        </motion.div>
    );
}
