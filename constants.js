// All editable content lives here. Loaded before main.js.
window.SITE = {
    name: 'MONICA · CHÂU · HUỲNH',
    bio: "is a Product Designer based in APAC with experience shipping design and code across consumer, clinical, and enterprise products. She was most recently Founding UX Designer at KindWorks.AI (NextAI Canada '23), designing gamification UX for their AI agent. She holds a Bachelor's degree from The University of British Columbia, Vancouver, Canada.",

    // live clock, bottom-left
    place: { label: 'Sài Gòn', timeZone: 'Asia/Ho_Chi_Minh', locale: 'en-US' },

    copyright: '© 2026 Monica Huynh. All rights reserved.',

    // Hover or focus a case name on the home page to feature it.
    // images: two 4:3 thumbnails per case. src is the file path (leave '' for the grey placeholder); alt describes it.
    cases: [
        {
            slug: 'trackr-web-app', title: 'trackr', type: 'Web app',
            summary: "0→1 product design of trackr, a US-based mentorship platform, for ease of use and informativeness.",
            role: 'Sole product designer', team: 'Engineering', timeline: '10 weeks',
            images: [{ src: '', alt: '' }, { src: '', alt: '' }]
        },
        {
            slug: 'trackr-design-system', title: 'trackr UI', type: 'Design system',
            summary: '0→1 development of trackr Design System, the UI foundation of trackr.',
            role: 'Designer', team: 'Engineering', timeline: 'TODO',
            images: [{ src: '', alt: '' }, { src: '', alt: '' }]
        },
        {
            slug: 'poe-mobile-app', title: 'Poe', type: 'Mobile app',
            summary: 'A research-backed UX redesign of Poe, a mobile AI platform, to improve learnability and discoverability.',
            role: 'Designer', team: 'TODO', timeline: 'TODO',
            images: [{ src: '', alt: '' }, { src: '', alt: '' }]
        },
        {
            slug: 'kindworks-gamification', title: 'KindWorks.AI', type: 'UX strategy',
            summary: 'Gamification UX design for Beni, a conversational AI agent, to improve user engagement.',
            role: 'Founding UX designer', team: 'TODO', timeline: 'TODO',
            images: [{ src: '', alt: '' }, { src: '', alt: '' }]
        }
    ],

    // Playground items preview on hover like cases, but are not links.
    playground: [
        {
            title: 'van-quest', type: 'HACKATHON DEMO',
            summary: 'van-quest earns 2nd place and Best Viability Award at Vancouver Tech Week Hackathon 2024. In less than 8 hours, we shipped a gamified web app that encourages tech workers to engage with the Vancouver tech scene by completing quests and earning points.',
            images: [{ src: '', alt: '' }, { src: '', alt: '' }]
        },
        {
            title: 'data & beyond', type: 'BRANDING',
            summary: 'As Design Director at UBC BizTech, I led the rebranding of our student-run data science conference, Data & Beyond, to improve its visual identity and attract attendance.',
            images: [{ src: '', alt: '' }, { src: '', alt: '' }]
        }
    ],

    elsewhere: [
        { label: 'CV/Resume', href: '#' },
        { label: 'LinkedIn', href: 'https://www.linkedin.com/in/monicachauhuynh/' },
        { label: 'Email', href: 'mailto:monicachauhuynh@gmail.com' },
        { label: 'Substack', href: 'https://cabinofmonica.substack.com/' },
        { label: 'Are.na', href: 'https://www.are.na/monica-huynh' }
    ]
};