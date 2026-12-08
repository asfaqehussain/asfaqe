import { awards, experience, personalInfo, projects } from './portfolioData';

const award = awards[0];
const current = experience.find((job) => job.current);
const projectByTitle = (title) => projects.find((project) => project.title === title);
const hasProject = (title) => Boolean(projectByTitle(title));
const titles = (list) => list.filter(hasProject);

// Every answer must be traceable to portfolioData.js or public/resume.pdf. Do not add claims that are not there.
export const topics = [
    {
        id: 'react-native',
        keywords: ['react native', 'rn', 'mobile', 'ios', 'android', 'expo', 'cross platform', 'cross-platform', 'typescript'],
        answer: `Asfaqe has ${personalInfo.yearsExperience}+ years of React Native and TypeScript experience building apps for Android and iOS. He is currently a ${current.role} at ${current.company}, where he owns end-to-end React Native delivery, contributes to architecture decisions, and manages Android and iOS releases. Shipped apps include Collabstr (100K+ downloads), Site Service Mobile, Total Service Mobile, Gold Bank Driver, and warpSpeed.`,
        sources: titles(['Collabstr', 'Site Service Mobile', 'Total Service Mobile', 'Gold Bank Driver', 'warpSpeed']),
    },
    {
        id: 'offline',
        keywords: ['offline', 'sqlite', 'sync', 'local', 'connectivity', 'persistence', 'network'],
        answer: 'Yes. On Total Service Mobile he designed an offline-first data architecture with SQLite and React Query, including NetInfo-aware sync, retries, and reliable local persistence. Site Service Mobile is an offline-first inspections app that syncs with Site Service Cloud. Earlier, he added offline support to a Hotel Management App and offline access to the Dosage app.',
        sources: titles(['Total Service Mobile', 'Site Service Mobile', 'Hotel Management App', 'Dosage']),
    },
    {
        id: 'ai',
        keywords: ['ai', 'llm', 'gpt', 'openai', 'intelligent', 'summary', 'summarization', 'smart', 'machine learning', 'ml', 'agent', 'agentic', 'automation', 'chatbot', 'mcp'],
        answer: 'His hands-on AI work is on warpSpeed, an AI productivity platform, where he built AI-powered workflows for content summarization, smart replies, and generating tasks and events from unstructured input. Agentic AI and tool-based workflows are areas he is currently exploring; he has not shipped agentic AI to production.',
        sources: titles(['warpSpeed']),
    },
    {
        id: 'realtime',
        keywords: ['websocket', 'socket', 'socket.io', 'realtime', 'chat', 'live', 'messaging', 'reconnect'],
        answer: 'Yes, in several apps. Collabstr has real-time WebSocket chat between creators and brands. warpSpeed has WebSocket chat and notifications with auto-reconnect and React Query cache sync. Gold Bank Driver streams low-latency driver locations over WebSockets with resilient reconnects. OtterBoutMyDay uses Socket.IO.',
        sources: titles(['Collabstr', 'warpSpeed', 'Gold Bank Driver', 'OtterBoutMyDay']),
    },
    {
        id: 'payments',
        keywords: ['payment', 'stripe', 'revenuecat', 'iap', 'in-app purchase', 'subscription', 'purchase', 'billing', 'checkout'],
        answer: 'He has worked with Stripe (creator-brand payments in Collabstr), React Native IAP (subscription in-app purchases in OtterBoutMyDay), and RevenueCat (subscription management in Neta App).',
        sources: titles(['Collabstr', 'OtterBoutMyDay', 'Neta App']),
    },
    {
        id: 'location',
        keywords: ['map', 'maps', 'location', 'gps', 'geofence', 'geofencing', 'geolocation', 'tracking', 'route', 'routing', 'driver'],
        answer: 'On Gold Bank Driver he built real-time driver tracking, background location, map-based workflows with multi-stop routing, geofencing, and trip lifecycle management. On Total Service Mobile he built GPS-based field workflows that link geo-stamped actions to work-order events.',
        sources: titles(['Gold Bank Driver', 'Total Service Mobile']),
    },
    {
        id: 'web',
        keywords: ['next.js', 'nextjs', 'react.js', 'reactjs', 'web', 'frontend', 'website', 'tailwind', 'chart'],
        answer: 'Besides mobile, he builds for the web with React.js and Next.js. On Sugar Wallet he built reward and referral modules in Next.js and Tailwind CSS, real-time gold price charts, and OTP authentication with JWT sessions. He also built the Vivjoa product site.',
        sources: titles(['Sugar Wallet', 'Vivjoa']),
    },
    {
        id: 'backend',
        keywords: ['node', 'node.js', 'express', 'backend', 'server', 'firebase', 'supabase', 'graphql', 'rest', 'database'],
        answer: 'He works with Node.js and Express, Firebase, Supabase, REST APIs, and GraphQL. On Total Service Mobile he developed Node.js and Express APIs and resolved data consistency issues through database-level debugging.',
        sources: titles(['Total Service Mobile']),
    },
    {
        id: 'state',
        keywords: ['redux', 'zustand', 'react query', 'tanstack', 'saga', 'state management'],
        answer: 'He uses Redux, Redux-Saga, Zustand, and TanStack Query (React Query). Examples: Redux in Collabstr, React Query cache sync in warpSpeed and Total Service Mobile, and Redux-Saga with React Query in Sugar Wallet.',
        sources: titles(['Collabstr', 'warpSpeed', 'Total Service Mobile', 'Sugar Wallet']),
    },
    {
        id: 'performance',
        keywords: ['performance', 'optimization', 'optimize', 'load time', 'speed', 'fast', 'render'],
        answer: 'At WeblineIndia he cut application load times by 30% through better rendering, API usage, and cleaner code. On OtterBoutMyDay he improved API and render performance by 30%, and on Neta App he improved performance by 40% through refactoring and reusable components.',
        sources: titles(['OtterBoutMyDay', 'Neta App']),
    },
    {
        id: 'testing',
        keywords: ['test', 'testing', 'jest', 'sentry', 'ci', 'cd', 'ci/cd', 'tools', 'nx', 'monorepo', 'git'],
        answer: 'His testing and tooling stack includes Jest, Sentry, Postman, Git, Android Studio, Xcode, CI/CD, and Nx monorepos.',
        sources: [],
    },
    {
        id: 'releases',
        keywords: ['release', 'deploy', 'deployment', 'app store', 'play store', 'google play', 'publish', 'signing'],
        answer: 'He manages Android and iOS release workflows at Bacancy, including build configuration, signing, deployment, and resolving App Store and Google Play review issues. At WebMavericks he coordinated 4+ app deployments to both stores.',
        sources: [],
    },
    {
        id: 'leadership',
        keywords: ['lead', 'leadership', 'team', 'client', 'estimate', 'estimation', 'architecture', 'standards', 'ownership', 'collaboration'],
        answer: 'At Bacancy he owns end-to-end delivery, contributes to architecture decisions, and drives technical discussions and engineering standards. At WebMavericks he led and collaborated with teams across 6+ mobile projects, wrote technical estimates, and managed direct client communication.',
        sources: [],
    },
    {
        id: 'experience',
        keywords: ['experience', 'career', 'company', 'companies', 'job', 'history', 'years', 'bacancy', 'webmavericks', 'webline', 'employment'],
        answer: `${personalInfo.yearsExperience}+ years in total. ${experience.map((job) => `${job.role} at ${job.company} (${job.duration})`).join('; ')}.`,
        sources: [],
    },
    {
        id: 'education',
        keywords: ['education', 'degree', 'college', 'university', 'btech', 'b.tech', 'study', 'studied'],
        answer: `He holds a ${personalInfo.education}.`,
        sources: [],
    },
    {
        id: 'awards',
        keywords: ['award', 'recognition', 'recognized', 'employee', 'quarter', 'achievement'],
        answer: award ? `He was named ${award.title} for ${award.year} at ${award.org}, ${award.description.charAt(0).toLowerCase()}${award.description.slice(1)}` : '',
        sources: [],
    },
    {
        id: 'contact',
        keywords: ['contact', 'email', 'hire', 'available', 'availability', 'phone', 'linkedin', 'github', 'resume', 'cv', 'location', 'where', 'based', 'relocate', 'remote'],
        answer: `He is available for opportunities and based in ${personalInfo.location}. You can email him at ${personalInfo.email}, or find his resume, LinkedIn, and GitHub at the top of this page.`,
        sources: [],
    },
];

export const suggestedQuestions = [
    "What is Asfaqe's React Native experience?",
    'Has he worked on offline-first applications?',
    'Which projects involve AI integration?',
    'Has he implemented WebSockets?',
    'What payment integrations has he worked with?',
];

export const fallbackAnswer = `I don't have verified information on that. The resume has the full details, or you can email Asfaqe at ${personalInfo.email}.`;
