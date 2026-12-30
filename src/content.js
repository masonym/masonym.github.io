import adaImage from './assets/work-ada.webp';
import mapleImage from './assets/work-maple.webp';
import phaceImage from './assets/work-phace.webp';

// All of the site's copy lives here, so updating it doesn't mean touching components.

export const links = {
    email: 'nosamleitch@gmail.com',
    github: 'https://github.com/masonym',
    linkedin: 'https://www.linkedin.com/in/mason-leitch-78b90a206/',
    resume: '/Mason_Leitch_Resume.pdf',
};

export const work = [
    {
        id: 'ada',
        title: 'Event registration platform',
        context: 'American Defense Alliance. Sole engineer since August 2024.',
        image: adaImage,
        imageAlt: 'American Defense Alliance home page, with links to the next event and the latest event recap',
        summary:
            "The company runs conferences for defense contractors and U.S. government agencies. Its no-code site had stalled, so I replaced it with a custom one in about two weeks. It has since grown into the system the business runs on: paid registration, an admin portal for staff, and recaps after each event.",
        results: [
            'Processes $300K+ a year in registrations',
            'Saves $12K a year in Eventbrite fees',
            'Cut event setup from weeks to hours',
        ],
        detailTitle: 'Making launches safe',
        detail:
            "Launching an event means updating about eight separate data files, and the type system can't tell when one is missing. I wrote a test that checks them all and lists exactly what a new event still needs. Before registration opens, a Playwright suite buys every ticket type with Stripe test cards and checks the attendee rows that come out the other end.",
        stack: 'Next.js, TypeScript, Stripe, DynamoDB, Sanity, Playwright, S3, CloudFront, Cloudflare Workers',
        links: [{ label: 'Visit the site', href: 'https://www.americandefensealliance.org/' }],
    },
    {
        id: 'maple',
        title: 'MapleStory tools and data pipeline',
        context: 'masonym.dev. My own project, since 2024.',
        image: mapleImage,
        imageAlt: 'Upcoming in-game shop sales on masonym.dev, grouped by date',
        summary:
            'Calculators, item databases and sale previews for players of an online game, used by about 15,000 people a month. The data comes straight out of the game client, through a pipeline I wrote.',
        pipeline: [
            { name: 'Steam', does: 'checked every hour for a new build' },
            { name: 'C# extractor', does: 'reads the game client files' },
            { name: 'Python parser', does: 'works out items, sales and images' },
            { name: 'DynamoDB and S3', does: 'store the results' },
            { name: 'Lambda API', does: 'serves them to the Next.js site' },
        ],
        detailTitle: 'Taking myself out of patch day',
        detail:
            "I used to run each step by hand whenever the game updated. Now a scheduled job spots the new build, extracts it, uploads what changed and publishes, and skips builds that don't affect the shop. It also archives every build's raw data, so the sales database can be rebuilt from scratch.",
        stack: 'Next.js, JavaScript, C#, Python, AWS Lambda, API Gateway, DynamoDB, S3, CloudFront',
        links: [
            { label: 'Visit the site', href: 'https://masonym.dev/' },
            { label: 'Parser source on GitHub', href: 'https://github.com/masonym/maple-cs-parser' },
        ],
    },
    {
        id: 'phace',
        title: 'Clinic booking and online store',
        context: 'Phace Medical Aesthetics, Chilliwack, BC.',
        image: phaceImage,
        imageAlt: 'Phace home page, with buttons to book a treatment or arrange financing',
        summary:
            'The clinic was using Wix and Acuity. I built one site where clients book treatments with add-ons and buy products, tied into the Square system the clinic already uses in person. Staff get an admin side for the calendar, orders and consent forms.',
        detailTitle: 'The hour that went missing',
        detail:
            "In March 2026 BC stopped changing its clocks, but Node's timezone data didn't know that yet. I traced a provider's missing availability to appointment times running an hour off, then moved all clinic time through one module that follows the new rule.",
        stack: 'Next.js, TypeScript, Square APIs, Cognito, DynamoDB, SES, AWS CDK, Jest, Cloudflare Workers',
        links: [
            { label: 'Visit the site', href: 'https://www.phace.ca/' },
            { label: 'Source on GitHub', href: 'https://github.com/masonym/phace-website' },
        ],
    },
];

export const experience = [
    {
        dates: 'Aug 2025 to present',
        role: 'Application Support Specialist, System Administration',
        org: 'SelfDesign, contract',
        note: 'Started as a Technical Support Analyst and moved to the infrastructure team in August 2026.',
        points: [
            'Built browser automation for learner enrolments that saves about 200 hours a year.',
            'Automated a weekly data sync between internal apps that used to be done by hand.',
            'Co-administer 60+ containerized services on Linux, deployed through GitLab CI/CD.',
        ],
    },
    {
        dates: 'Aug 2024 to present',
        role: 'Software Developer',
        org: 'American Defense Alliance, contract, remote',
        points: [
            'Own the event platform end to end: code, payments, hosting and support.',
            'Built the admin tools that let non-technical staff manage speakers, sponsors, schedules and promo codes themselves.',
            'Moved hosting from Vercel to Cloudflare Workers, with deploys running through GitHub Actions.',
        ],
    },
    {
        dates: 'Jun 2024 to Oct 2025',
        role: 'Software Developer',
        org: 'Modulo Software, contract',
        points: [
            'Built a Django app with structural engineers that cut drafting time from hours to minutes.',
            'Wrote a Python tool that reads CAD plans, finds structural supports and calculates tributary areas.',
            'Designed and deployed 36 structural engineering calculators in PHP.',
        ],
    },
];

export const education = {
    dates: '2024',
    role: 'BSc, Computing Science',
    org: 'University of the Fraser Valley, GPA 3.63',
};

export const skills = [
    { area: 'Languages', items: 'TypeScript, JavaScript, Python, C#, PHP, SQL' },
    { area: 'Web', items: 'React, Next.js, Node.js, Django, Tailwind CSS, REST APIs' },
    { area: 'Payments and content', items: 'Stripe, Square, Sanity' },
    { area: 'Cloud', items: 'AWS (Lambda, API Gateway, DynamoDB, S3, CloudFront, CDK), Cloudflare Workers, Vercel' },
    { area: 'Operations', items: 'Linux, NixOS, Docker, GitLab CI/CD, GitHub Actions, Grafana, Prometheus' },
    { area: 'Testing and automation', items: 'Playwright, Jest' },
];

export const homelab =
    'At home I run a small server with Home Assistant, a Matrix chat server and my own fork of the open-source workout tracker Liftosaur. I replaced its AWS back end with one that runs locally, and added nutrition tracking and an MCP server so Claude can analyze the data.';
