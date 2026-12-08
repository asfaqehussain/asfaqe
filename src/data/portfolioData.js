export const personalInfo = {
    name: "Asfaqe Hussain",
    title: "Software Engineer",
    headline: "Building intelligent, scalable digital experiences.",
    subtitle: "Software Engineer specializing in React Native, TypeScript, and AI-powered applications.",
    summary: "5+ years of experience building and shipping production applications across mobile and web, with expertise in real-time systems, offline-first architecture, third-party integrations, and AI-powered solutions.",
    tagline: "Building scalable mobile apps with real-time, offline-first & AI-driven systems",
    yearsExperience: 5,
    email: "asfaqeh@gmail.com",
    phone: "+91 7733 9493 69",
    location: "Ahmedabad, Gujarat, India",
    education: "B.Tech Computer Science, Chartered Institute of Technology, RTU Kota, 2017–2021",
    bio: "I'm a Mobile Software Engineer with 5+ years of experience building React Native and TypeScript applications for Android and iOS. My work focuses on scalable mobile architecture, offline-first applications, real-time systems, integrations, and delivering production-ready products. I'm also exploring modern AI capabilities and intelligent application workflows.",
    resumeUrl: "/resume.pdf",
    social: {
        github: "https://github.com/asfaqehussain",
        linkedin: "https://www.linkedin.com/in/asfaqehussain/",
    },
    currentOrg: {
        name: "Bacancy Technology Pvt. Ltd.",
        role: "Senior Software Engineer",
        duration: "Feb 2025 - Present",
        responsibilities: [
            "Owned end-to-end React Native delivery, including architecture decisions.",
            "Set engineering standards across the mobile workflow.",
            "Worked with product, design, backend, and clients through production.",
            "Managed Android and iOS releases, signing, and store reviews.",
        ],
    },
};

export const projects = [
    {
        id: 1,
        featured: true,
        title: "Site Service Mobile",
        description: "Field app for inspectors and technicians. Run building and device inspections, capture violations and photos, manage dispatches, and sync with Site Service Cloud.",
        problem: "Inspectors and technicians work on site, often away from reliable connectivity, but their inspections and dispatches have to end up in Site Service Cloud.",
        contribution: [
            "Built the React Native app for building and device inspections, violations, and photo capture.",
            "Implemented dispatch management and offline-first sync with Site Service Cloud.",
        ],
        image: "/work/ssm-icon.jpg",
        fit: "contain",
        wash: "radial-gradient(circle at 50% 42%, #8fd0ae 0%, #2f8a5e 58%, #1c5c40 100%)",
        tags: ["React Native", "Offline-first", "Inspections", "SQLite"],
        links: [
            { href: "https://apps.apple.com/cm/app/site-service-mobile-ssm/id6761701384", label: "App Store" },
            { href: "https://siteservicesoftware.com", label: "Site" },
        ],
    },
    {
        id: 4,
        featured: true,
        title: "Collabstr",
        description: "Creator marketplace app built from the ground up, with 100K+ downloads. Real-time chat, Stripe payments, and flows for discovery, listings, and ratings.",
        problem: "Brands and creators needed a mobile marketplace to discover each other, talk in real time, and pay securely.",
        contribution: [
            "Built the mobile app from the ground up for a creator marketplace with 100K+ downloads.",
            "Implemented real-time WebSocket chat and Stripe payments for creator-brand transactions.",
            "Developed UI flows for creator discovery, listings, ratings, and media-rich content.",
        ],
        caseStudy: {
            overview: "A ground-up React Native build for an influencer marketing marketplace, covering the whole loop from discovery to payment.",
            highlights: [
                "Real-time chat between creators and brands over WebSockets.",
                "Stripe payments for creator-brand transactions.",
                "Deep links into listings and profiles, with media stored on AWS S3.",
                "State managed with Redux across discovery, listings, and ratings flows.",
            ],
        },
        image: "/work/collabstr.svg",
        fit: "contain",
        wash: "radial-gradient(circle at 50% 45%, #fff1f4 0%, #ffc6d2 58%, #ff9aaf 100%)",
        tags: ["React Native", "Redux", "Stripe", "WebSockets", "Deep links", "AWS S3"],
        links: [
            { href: "https://collabstr.com/", label: "Site" },
            { href: "https://apps.apple.com/us/app/collabstr/id6503245507", label: "App Store" },
        ],
    },
    {
        id: 2,
        featured: true,
        title: "warpSpeed",
        description: "Personal AI workspace for email, calendar, tasks, notes, and messenger. Summaries, smart replies, task generation, and WebSocket chat on iOS and Android.",
        problem: "Email, calendar, tasks, notes, and chat live in separate apps. warpSpeed brings them into one workspace with AI that does the busywork.",
        contribution: [
            "Built AI-powered workflows for content summarization, smart replies, and task and event generation from unstructured input.",
            "Developed real-time chat and notifications over WebSockets with auto-reconnect and React Query cache sync.",
        ],
        caseStudy: {
            overview: "An AI productivity platform on iOS and Android, where AI features sit inside everyday flows rather than in a separate chat screen.",
            highlights: [
                "Summaries of long content and suggested smart replies.",
                "Tasks and calendar events generated from unstructured input.",
                "WebSocket messenger with automatic reconnect.",
                "React Query cache kept in sync with real-time events.",
            ],
        },
        image: "/work/warp.png",
        fit: "contain",
        wash: "radial-gradient(circle at 50% 40%, #7a5cf0 0%, #2a12a8 62%, #16086a 100%)",
        tags: ["React Native", "AI integrations", "WebSockets", "React Query"],
        links: [
            { href: "https://iamwarpspeed.com/", label: "Site" },
        ],
    },
    {
        id: 3,
        featured: true,
        title: "Gold Bank Driver",
        description: "Driver app for Gold Bank’s Premium Collection pickups. Real-time tracking with WebSockets, background location, maps, multi-stop routing, and geofencing.",
        problem: "Premium Collection pickups need drivers tracked live across multi-stop routes, with every trip stage accounted for.",
        contribution: [
            "Built real-time driver tracking over WebSockets with low-latency location updates and resilient auto-reconnect.",
            "Implemented background location and map workflows with multi-stop routing, geofencing, and trip lifecycle management.",
        ],
        caseStudy: {
            overview: "The driver side of a gold trading and delivery platform, where location accuracy and connection resilience matter on every trip.",
            highlights: [
                "Location streamed over WebSockets, recovering automatically from dropped connections.",
                "Background location that keeps tracking while the app is not in the foreground.",
                "Multi-stop routes on maps, with geofences marking arrival at each stop.",
                "Trip lifecycle from assignment to completion.",
            ],
        },
        image: "/work/gold-driver-icon.png",
        fit: "contain",
        wash: "radial-gradient(circle at 50% 42%, #6e6554 0%, #3a3836 55%, #222222 100%)",
        tags: ["React Native", "WebSockets", "Maps", "Background location", "Geofencing"],
        links: [
            { href: "https://goldbank.co.uk/", label: "Site" },
            { href: "https://play.google.com/store/apps/details?id=com.goldbank.premiumcollection.app&hl=en_IN", label: "Google Play" },
        ],
    },
    {
        id: 8,
        title: "Total Service Mobile",
        description: "Offline-first field service app for elevator and HVAC work orders. SQLite sync, GPS-stamped actions, and Node.js APIs.",
        image: "/work/tsm-icon.jpg",
        screenshot: "/work/tsm-1.jpg",
        screenshotAlt: "Total Service Mobile app screen",
        tags: ["React Native", "SQLite", "React Query", "Node.js"],
        links: [
            { href: "https://apps.apple.com/us/app/total-service-mobile-tsm/id6761250341", label: "App Store" },
        ],
    },
    {
        id: 5,
        title: "OtterBoutMyDay",
        description: "Child therapy app for speech, occupational, and physical therapy notes and home exercises. Subscriptions via in-app purchase, with a 30% gain in API and render performance.",
        image: "/work/otter-icon.jpg",
        screenshot: "/work/otter-shot.png",
        screenshotAlt: "OtterBoutMyDay app screen",
        tags: ["React Native", "In-app purchases", "Socket.IO", "Subscriptions"],
        links: [
            { href: "https://apps.apple.com/us/app/otterboutmyday/id6479358174", label: "App Store" },
            { href: "https://otterboutmyday.com/", label: "Site" },
        ],
    },
    {
        id: 9,
        title: "Sugar Wallet",
        description: "Savings app that turns deposits from $1 into 24k gold. Rewards, referrals, live price charts, and OTP sign-in, including screens in the React Native WebView app.",
        image: "/work/sugar-icon.png",
        tags: ["Next.js", "Redux-Saga", "React Query", "Chart.js"],
        links: [
            { href: "https://www.sugarwallet.co.nz/", label: "Site" },
            { href: "https://play.google.com/store/apps/details?id=com.sugar.wallet&hl=en_IN", label: "Google Play" },
        ],
    },
    {
        id: 11,
        title: "Vivjoa",
        description: "Product site for Vivjoa, covering the treatment, the savings program, and how patients start an online visit.",
        image: "/work/vivjoa-logo.png",
        tags: ["Web"],
        links: [
            { href: "https://vivjoa.com/", label: "Site" },
        ],
    },
    {
        id: 6,
        title: "Neta App",
        description: "Social-first mobile app with RevenueCat subscription management, Instagram Stories & WhatsApp sharing, remote config, and rich animations. Improved performance by 40% through refactoring and reusable components.",
        tags: ["React Native", "RevenueCat", "Animations", "Remote Config", "Social Sharing"],
        links: [],
    },
    {
        id: 7,
        title: "Hotel Management App",
        description: "Ticketing workflow for hotel inspection issues, with offline support and push notifications.",
        tags: ["React Native", "Redux", "Firebase", "CryptoJS"],
        links: [],
    },
    {
        id: 10,
        title: "Dosage",
        description: "Medication scheduling and reminders, with offline access and PDF downloads for sharing healthcare information.",
        tags: ["React Native", "Redux", "SQL", "Firebase"],
        links: [],
    },
];

export const experience = [
    {
        id: 1,
        company: "Bacancy Technology Pvt. Ltd.",
        logo: "/brands/bacancy.svg",
        role: "Senior Software Engineer",
        location: "Ahmedabad",
        duration: "Feb 2025 – Present",
        current: true,
        highlights: [
            "Owned end-to-end React Native delivery, contributing to architecture decisions and scalable solutions.",
            "Drove technical discussions, code quality practices, and engineering standards across the mobile workflow.",
            "Collaborated with product, design, backend, and clients from requirements through production.",
            "Managed Android and iOS production releases, including build configuration, signing, and store review issues.",
        ],
    },
    {
        id: 2,
        company: "WebMavericks SoftCoders Pvt. Ltd.",
        logo: "/brands/webmavericks.jpg",
        role: "Frontend Engineer",
        location: "Jaipur",
        duration: "Oct 2023 – Jan 2025",
        current: false,
        highlights: [
            "Led and collaborated with teams across 6+ mobile application projects.",
            "Provided technical estimates and implementation plans from project requirements.",
            "Managed direct client communication, turning business requirements into technical solutions.",
            "Coordinated 4+ app deployments to the App Store and Google Play, including review fixes.",
        ],
    },
    {
        id: 3,
        company: "WeblineIndia Pvt. Ltd.",
        logo: "/brands/webline.svg",
        role: "Junior Software Developer",
        location: "Ahmedabad",
        duration: "Aug 2021 – Sept 2023",
        current: false,
        highlights: [
            "Built cross-platform React Native apps for Android and iOS.",
            "Delivered features with cross-functional teams in an agile setup.",
            "Cut application load times by 30% through rendering, API usage, and cleaner code.",
        ],
    },
];

// Items marked `exploring` are areas being learned, not production experience.
export const skills = [
    { category: "Mobile Engineering", items: ["React Native", "Expo", "React Native Web", "Android", "iOS"] },
    { category: "Frontend Engineering", items: ["React.js", "Next.js", "TypeScript", "JavaScript"] },
    {
        category: "AI & Intelligent Applications",
        items: [
            "AI API Integration",
            "LLM Integration",
            "AI-powered Features",
            "Intelligent Workflows",
            { name: "Agentic AI Concepts", exploring: true },
        ],
    },
    { category: "Architecture & Engineering", items: ["Offline-first Architecture", "Real-time Systems", "Modular Architecture", "API Integration", "Performance Optimization"] },
    { category: "State Management & Data", items: ["Redux", "Zustand", "TanStack Query", "Redux-Saga", "REST APIs", "GraphQL"] },
    { category: "Backend & Integrations", items: ["Node.js", "Express.js", "Firebase", "Supabase", "WebSockets", "Socket.IO"] },
    { category: "Mobile Capabilities", items: ["Background Location", "Maps", "Push Notifications", "Deep Linking", "SQLite"] },
    { category: "Payments & Subscriptions", items: ["Stripe", "RevenueCat", "React Native IAP"] },
    { category: "Testing & Tools", items: ["Jest", "Sentry", "Postman", "Git", "Android Studio", "Xcode", "CI/CD", "Nx"] },
];

export const engineeringFocus = {
    handsOn: [
        { title: "AI-powered mobile applications", note: "Summaries, smart replies, and task generation in warpSpeed." },
        { title: "LLM API integrations", note: "AI features wired into production React Native flows." },
        { title: "Cross-platform development", note: "React Native apps shipped to both the App Store and Google Play." },
        { title: "Real-time communication", note: "WebSocket chat and live tracking in Collabstr, warpSpeed, and Gold Bank." },
        { title: "Offline-first mobile architecture", note: "SQLite-backed sync in Total Service and Site Service, with React Query in Total Service." },
        { title: "Scalable application architecture", note: "Architecture decisions and engineering standards at Bacancy." },
    ],
    exploring: [
        { title: "Intelligent automation workflows", note: "Turning unstructured input into structured actions." },
        { title: "Agentic AI architecture", note: "Tool-based workflows and how agents fit into real products." },
    ],
};

export const awards = [
    {
        title: "Employee of the Quarter",
        org: "Bacancy Technology Pvt. Ltd.",
        year: "Q1 2026",
        description: "Recognized for ownership, performance, and contribution to mobile application development.",
        certificate: "https://drive.google.com/file/d/1Ul_UYmY1TrjxhZiSpTsZ5ox_dtNavkbe/view?usp=drivesdk",
    },
];
