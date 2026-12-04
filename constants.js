// All editable content lives here. Loaded before main.js.
window.SITE = {
    name: 'Monica · Châu · Huỳnh',
    bio: "is a Product Designer based in APAC with experience shipping design and code across consumer, clinical, and enterprise products. She was most recently Founding UX Designer at KindWorks.AI (NextAI Canada '23), designing gamification UX for their AI agent. She holds a Bachelor's degree from The University of British Columbia, Vancouver, Canada.",

    // live clock, bottom-left
    place: { label: 'Sài Gòn', timeZone: 'Asia/Ho_Chi_Minh', locale: 'en-US' },

    copyright: '© 2026 Monica Huynh. All rights reserved.',

    // Hover or focus a case name on the home page to feature it.
    // images: two 4:3 thumbnails per case. src is the file path (leave '' for the grey placeholder); alt describes it.
    cases: [
        {
            slug: 'trackr-web-app', title: 'trackr', type: 'Web app',
            summary: "0→1 product design for trackr, a mentorship platform based in US/Canada, allowing mentors and mentees to efficiently manage the job search process and leverage community insights. I owned trackr's end-to-end product design as its sole product designer, driving user research initiatives, and collaborating cross-functionally with engineering.",
            role: 'Sole product designer', team: 'Engineering', timeline: '10 weeks',
            images: [{ src: '', alt: '' }, { src: '', alt: '' }]
        },
        {
            slug: 'trackr-design-system', title: 'trackr Design System', type: 'Design system',
            summary: 'TODO: two or three sentences on the problem, my role, and what changed because of my work.',
            role: 'Designer', team: 'Engineering', timeline: 'TODO',
            images: [{ src: '', alt: '' }, { src: '', alt: '' }]
        },
        {
            slug: 'poe-mobile-app', title: 'Poe Mobile App', type: 'Mobile app',
            summary: 'TODO: two or three sentences on the problem, my role, and what changed because of my work.',
            role: 'Designer', team: 'TODO', timeline: 'TODO',
            images: [{ src: '', alt: '' }, { src: '', alt: '' }]
        },
        {
            slug: 'kindworks-gamification', title: 'KindWorks.AI Gamification', type: 'Gamification',
            summary: 'TODO: two or three sentences on the problem, my role, and what changed because of my work.',
            role: 'Founding UX designer', team: 'TODO', timeline: 'TODO',
            images: [{ src: '', alt: '' }, { src: '', alt: '' }]
        }
    ],

    // Playground items preview on hover like cases, but are not links.
    playground: [
        {
            title: 'sincerelymonica.xyz', type: 'Website',
            summary: 'TODO: one or two sentences about this project.',
            images: [{ src: '', alt: '' }, { src: '', alt: '' }]
        },
        {
            title: '[van]quest', type: 'Project',
            summary: 'TODO: one or two sentences about this project.',
            images: [{ src: '', alt: '' }, { src: '', alt: '' }]
        },
        {
            title: 'data & beyond', type: 'Project',
            summary: 'TODO: one or two sentences about this project.',
            images: [{ src: '', alt: '' }, { src: '', alt: '' }]
        }
    ],

    elsewhere: [
        { label: 'LinkedIn', href: '#' },
        { label: 'Email', href: 'mailto:hello@example.com' },
        { label: 'CV/Resume', href: '#' },
        { label: 'Substack', href: '#' },
        { label: 'Are.na', href: '#' }
    ]
};