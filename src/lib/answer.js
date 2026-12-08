import { fallbackAnswer, topics } from '../data/assistantKnowledge';

const MAX_ANSWERS = 2;

function normalize(text) {
    return ` ${text
        .toLowerCase()
        .replace(/real[\s-]time/g, 'realtime')
        .replace(/web\s+sockets?/g, 'websocket')
        .replace(/offline[\s-]first/g, 'offline')
        .replace(/[^a-z0-9./\s-]/g, ' ')
        .replace(/\s+/g, ' ')
        .trim()} `;
}

function scoreTopic(topic, text, tokens) {
    let score = 0;
    for (const keyword of topic.keywords) {
        if (keyword.includes(' ')) {
            if (text.includes(` ${keyword} `)) score += 2;
            continue;
        }
        // Prefix match so plurals and suffixes ("payments", "websockets") still count; short keywords must match exactly.
        const hit = tokens.some((token) => token === keyword || (keyword.length >= 4 && token.startsWith(keyword)));
        if (hit) score += 1;
    }
    return score;
}

export function answerQuestion(question) {
    const text = normalize(question);
    const tokens = text.trim().split(' ');

    const ranked = topics
        .filter((topic) => topic.answer)
        .map((topic) => ({ topic, score: scoreTopic(topic, text, tokens) }))
        .filter((entry) => entry.score > 0)
        .sort((a, b) => b.score - a.score);

    if (!ranked.length) {
        return { found: false, answers: [{ text: fallbackAnswer, sources: [] }] };
    }

    const top = ranked[0].score;
    const answers = ranked
        .filter((entry) => entry.score >= Math.max(1, top * 0.75))
        .slice(0, MAX_ANSWERS)
        .map(({ topic }) => ({ text: topic.answer, sources: topic.sources }));

    return { found: true, answers };
}
