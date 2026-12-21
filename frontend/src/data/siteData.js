// Single source of truth for mKavs Global Tech content
// Grounded in: BRAND IDENTITY.pdf (v1.0, Sep 2026), Website content Phase 1 - Draft.pdf, and verified old site data.

export const BRAND = {
  name: 'mKavs Global Tech',
  shortName: 'mKavs',
  tagline: 'From Vision To Visibility',
  positioning: 'One partner. Multiple capabilities.',
  manifesto: 'Your business evolves. So should your technology.',
  email: 'support@mkavs.com',
  phoneDisplay: '+91 90190 99314',
  phoneRaw: '919019099314',
  whatsappUrl: 'https://wa.me/919019099314?text=Hi%20mKavs%20Global%20Tech%2C%20I%20would%20like%20to%20discuss%20a%20project.',
  location: 'Bengaluru, India • Working Globally',
  monthlyCapacity: 4,
  slotsRemaining: 2,
  socials: {
    instagram: 'https://instagram.com',
    linkedin: 'https://linkedin.com',
    discord: 'https://discord.com',
  },
  colors: [
    { name: 'Prussian Blue', hex: '#11122E', rgb: '17, 18, 46', hsl: '238°, 46%, 12%', role: 'Primary dark surface & brand authority' },
    { name: 'Techno Red', hex: '#D90D29', rgb: '217, 13, 41', hsl: '352°, 89%, 45%', role: 'Primary mark, key CTAs & emphasis' },
    { name: 'Uni Blue', hex: '#24245E', rgb: '36, 36, 94', hsl: '240°, 45%, 25%', role: 'Secondary dark surface & depth' },
    { name: 'Salmon', hex: '#FB3450', rgb: '251, 52, 80', hsl: '352°, 96%, 59%', role: 'Hover states & active highlights' },
    { name: 'Bell Gray', hex: '#D1D8DE', rgb: '209, 216, 222', hsl: '208°, 16%, 85%', role: 'Hairlines, dividers & cool neutrals' },
    { name: 'White', hex: '#FFFFFF', rgb: '255, 255, 255', hsl: '0°, 0%, 100%', role: 'Primary light canvas & high contrast' },
  ],
};

// Verified metrics per Phase 1 Draft Section 14 + Studio Capacity from Book Us page
export const METRICS = [
  { value: 14, suffix: '+', label: 'Featured Builds Shipped', note: 'Live web, portal & commerce work' },
  { value: 100, suffix: '+', label: 'Services Provided', note: 'Across 7 integrated capability pillars' },
  { value: 7, suffix: '+', label: 'Core Team Members', note: 'Engineering, design, strategy & HR' },
  { value: 4, suffix: '', label: 'Projects Per Month', note: 'Deliberate cap for senior focus' },
];

export const ECOSYSTEM_PILLARS = [
  {
    id: 'technology',
    title: 'Technology',
    summary: 'Web platforms, mobile apps, SaaS products, APIs, and custom enterprise systems.',
    items: ['Software', 'Web & Mobile', 'Cloud', 'APIs & Portals'],
  },
  {
    id: 'design',
    title: 'Design',
    summary: 'Interfaces, visual identities, brand systems, and motion crafted with restraint.',
    items: ['UI/UX', 'Brand Identity', 'Creative Direction', 'Content Systems'],
  },
  {
    id: 'growth',
    title: 'Growth',
    summary: 'Technical SEO, conversion funnels, paid acquisition, and measurable analytics.',
    items: ['SEO', 'Performance Ads', 'Analytics', 'PR & Positioning'],
  },
  {
    id: 'business',
    title: 'Business Systems',
    summary: 'AI assistants, workflow automation, CRM/ERP integrations, and security audits.',
    items: ['AI & Automation', 'CRM / ERP', 'Cybersecurity', 'Data & BI'],
  },
];

// 7 Core Pillars (Phase 1 Draft Section 7)
export const SERVICE_PILLARS = [
  {
    id: 'technology',
    index: '01',
    title: 'Technology & Digital Development',
    shortTitle: 'Technology',
    slug: 'web-development',
    tagline: 'Fast, resilient interfaces and full-stack software built for real load.',
    description:
      'From crisp marketing flagships to multi-tenant SaaS products, PWAs, and custom client portals — we engineer maintainable systems that retain users and scale without rewrites.',
    capabilities: ['Web Development', 'App Development', 'SaaS & MVPs', 'Custom APIs', 'E-Commerce', 'Client Portals & PWAs'],
    outcomes: ['Sub-second interactive loads', 'Clean modular architecture', 'Seamless mobile parity'],
    services: [
      { slug: 'web-development', name: 'Web Development' },
      { slug: 'app-development', name: 'App Development' },
    ],
  },
  {
    id: 'ai-automation',
    index: '02',
    title: 'AI, Automation & Data',
    shortTitle: 'AI & Automation',
    slug: 'ai-solutions',
    tagline: 'Remove repetitive manual work and turn scattered operational data into action.',
    description:
      'We deploy practical AI assistants, RAG knowledge bases, webhook automations, and workflow orchestration connected directly to your CRM, inbox, and internal databases.',
    capabilities: ['AI Integration & Assistants', 'Workflow Automation', 'Intelligent Systems', 'Data Pipelines', 'Lead Routing'],
    outcomes: ['Hours reclaimed every week', 'Consistent response speed', 'Auditable automation logs'],
    services: [
      { slug: 'ai-solutions', name: 'AI Solutions' },
      { slug: 'business-automation', name: 'Business Automation' },
    ],
  },
  {
    id: 'design-branding',
    index: '03',
    title: 'Design, UI/UX & Brand',
    shortTitle: 'Design & Branding',
    slug: 'ui-ux-design',
    tagline: 'Distinctive visual identities and product interfaces people actually trust.',
    description:
      'We move brands beyond generic templates with structured design systems, logo construction, typography pairings, color architecture, and conversion-focused UI/UX.',
    capabilities: ['UI/UX & Product Design', 'Brand Identity Systems', 'Logo Construction', 'Color & Type Direction', 'Pitch Decks & Collateral'],
    outcomes: ['Unmistakable market recall', 'Higher conversion clarity', 'Reusable Figma token systems'],
    services: [
      { slug: 'ui-ux-design', name: 'UI/UX & Product Design' },
      { slug: 'branding-creative', name: 'Branding & Creative' },
    ],
  },
  {
    id: 'growth-marketing',
    index: '04',
    title: 'Growth, Marketing & PR',
    shortTitle: 'Growth & SEO',
    slug: 'digital-marketing-seo',
    tagline: 'Visibility engineered to bring qualified demand, not hollow impressions.',
    description:
      'Technical SEO, structured schema markup, Google indexing architecture, content engines, paid acquisition funnels, and analytics instrumentation tied directly to pipeline.',
    capabilities: ['Technical SEO & Indexing', 'Digital Marketing', 'Paid Acquisition', 'Lead Generation Funnels', 'Analytics & Attribution', 'PR & Communications'],
    outcomes: ['Compounding organic search', 'Clear cost-per-lead visibility', 'Consistent brand voice'],
    services: [
      { slug: 'digital-marketing-seo', name: 'Digital Marketing & SEO' },
    ],
  },
  {
    id: 'cloud-infrastructure',
    index: '05',
    title: 'Cloud & Infrastructure',
    shortTitle: 'Cloud & DevOps',
    slug: 'cloud-devops',
    tagline: 'Predictable deployments, resilient databases, and zero-drama uptime.',
    description:
      'Production cloud setup, CI/CD pipelines, containerized hosting, automated backups, and database architecture designed around cost efficiency and rapid iteration.',
    capabilities: ['Cloud Architecture', 'DevOps & CI/CD', 'Deployment Automation', 'Database Architecture', 'Performance Monitoring'],
    outcomes: ['Zero-downtime releases', 'Observable system health', 'Right-sized cloud spend'],
    services: [
      { slug: 'cloud-devops', name: 'Cloud & DevOps' },
    ],
  },
  {
    id: 'security',
    index: '06',
    title: 'Security & Compliance',
    shortTitle: 'Cybersecurity',
    slug: 'cybersecurity',
    tagline: 'Hardened applications, clean authentication, and proactive risk reduction.',
    description:
      'We build security in from commit one — XSS/CSRF defense, RBAC and MFA flows, API rate limiting, security header audits, and responsible data handling.',
    capabilities: ['Application Security', 'Auth & MFA Architecture', 'Security Audits', 'OWASP Remediation', 'Data Protection'],
    outcomes: ['Protected user sessions', 'Reduced attack surface', 'Enterprise procurement readiness'],
    services: [
      { slug: 'cybersecurity', name: 'Cybersecurity' },
    ],
  },
  {
    id: 'enterprise',
    index: '07',
    title: 'Enterprise & Business Systems',
    shortTitle: 'Enterprise',
    slug: 'crm-erp-solutions',
    tagline: 'Connect legacy processes, teams, and reporting into one operating layer.',
    description:
      'Tailored CRM/ERP rollouts, executive BI dashboards, third-party API bridges, and long-term managed technology support for organizations ready to modernize.',
    capabilities: ['CRM & ERP Solutions', 'BI & Executive Dashboards', 'Data Engineering', 'Custom Integrations', 'Managed Tech Support'],
    outcomes: ['Single source of truth', 'Cross-team workflow clarity', 'Long-term partner continuity'],
    services: [
      { slug: 'crm-erp-solutions', name: 'CRM & ERP Solutions' },
      { slug: 'enterprise-technology', name: 'Enterprise Technology' },
    ],
  },
];

// Detailed service records for /services/:slug (Phase 1 Draft SEO flow)
export const SERVICES_DETAIL = [
  {
    slug: 'web-development',
    pillarId: 'technology',
    name: 'Web Development',
    eyebrow: 'Technology & Digital Development',
    heroHeadline: 'Web platforms engineered to convert, scale, and stay fast.',
    heroCopy:
      'Not just a brochure site — fast, accessible frontend interfaces paired with clean backend architecture designed to retain users and grow alongside your business.',
    whatItIs:
      'End-to-end architecture, engineering, and deployment of custom websites, marketing flagships, e-commerce stores, and high-throughput web applications.',
    problemsSolved: [
      'Slow, bloated templates that lose visitors before the hero finishes rendering.',
      'Rigid CMS setups where simple content updates require fragile developer workarounds.',
      'Poor mobile ergonomics and low search visibility hurting lead generation.',
      'Inconsistent brand presentation across desktop, tablet, and mobile breakpoints.',
    ],
    deliverables: [
      'Responsive React / Next.js or full-stack web architecture',
      'Core Web Vitals optimization & technical SEO foundations',
      'Headless CMS or structured dynamic content integration',
      'Analytics events, conversion tracking, and schema markup',
      'Cross-browser QA, accessibility checks & launch handover',
    ],
    technologies: ['React', 'Next.js', 'JavaScript / TypeScript', 'Tailwind CSS', 'Node.js', 'Express', 'MongoDB', 'PostgreSQL', 'Vite'],
    process: ['Audit & Architecture', 'UI Systems & Prototyping', 'Frontend & API Build', 'QA, SEO & Performance', 'Launch & Post-Launch Care'],
    projectSlugs: ['velocity-auto', 'filmaura', 'jeri-corporate', 'kreator-studios'],
    faqs: [
      { q: 'How long does a custom website build take?', a: 'Marketing sites typically launch in 3–5 weeks. Multi-page ecosystems, custom dashboards, or e-commerce platforms range from 6–10 weeks depending on integrations.' },
      { q: 'Do we own the full source code and domain?', a: 'Yes. On handover you receive full repository ownership, deployment documentation, assets, and admin credentials with zero vendor lock-in.' },
      { q: 'Can you rebuild our existing site without losing SEO?', a: 'Absolutely. We map existing URL structures, implement 301 redirects, preserve metadata, and improve semantic markup before cutover.' },
    ],
  },
  {
    slug: 'app-development',
    pillarId: 'technology',
    name: 'App Development',
    eyebrow: 'Technology & Digital Development',
    heroHeadline: 'Cross-platform mobile apps and PWAs built for everyday speed.',
    heroCopy:
      'Turn product ideas and operational tools into responsive mobile experiences with offline resilience, push notifications, and unified APIs.',
    whatItIs:
      'Design, development, and release management for progressive web apps (PWAs) and mobile applications across iOS and Android ecosystems.',
    problemsSolved: [
      'Web-only workflows that break down for teams and customers on the move.',
      'Fragmented codebases doubling maintenance time across platforms.',
      'Clunky onboarding flows causing high day-one drop-off.',
    ],
    deliverables: [
      'Mobile UX flows, interactive prototypes & component specs',
      'React Native / PWA frontend with offline caching strategies',
      'REST/GraphQL backend integration and push notification setup',
      'Testing across viewport sizes and store deployment guidance',
    ],
    technologies: ['React Native', 'PWA', 'Service Workers', 'Node.js', 'REST APIs', 'Firebase', 'PostgreSQL'],
    process: ['Discovery & Scoping', 'Mobile UX & Prototypes', 'Iterative Sprints', 'Device Testing', 'Release & Telemetry'],
    projectSlugs: ['kyat-dashboard', 'serch', 'waypoint-logistics'],
    faqs: [
      { q: 'Should we start with a PWA or native app?', a: 'If rapid distribution and single-codebase iteration matter most, a PWA gets you live fastest. When deep device hardware APIs or App Store presence are essential, we recommend React Native.' },
      { q: 'Do you support post-launch updates?', a: 'Yes — through structured maintenance retainers covering OS updates, bug fixes, and feature roadmaps.' },
    ],
  },
  {
    slug: 'ui-ux-design',
    pillarId: 'design-branding',
    name: 'UI/UX & Product Design',
    eyebrow: 'Design, UI/UX & Brand',
    heroHeadline: 'Clear, decisive interfaces built around real user behavior.',
    heroCopy:
      'We eliminate guesswork through structured information architecture, disciplined typography, wireframes, and interactive prototypes tested before code is written.',
    whatItIs:
      'User research, product flows, wireframing, visual interface design, and scalable Figma design systems for web, SaaS, and mobile products.',
    problemsSolved: [
      'Confusing navigation where prospects cannot tell what you offer in five seconds.',
      'Inconsistent screens created piecemeal without a unified component library.',
      'High engineering rework caused by ambiguous design handoffs.',
    ],
    deliverables: [
      'Information architecture & complete user flow maps',
      'Low-fidelity wireframes & clickable Figma prototypes',
      'High-fidelity responsive UI across desktop and mobile',
      'Component library, color tokens, spacing rules & dev specs',
    ],
    technologies: ['Figma', 'Interactive Prototyping', 'Design Tokens', 'Framer Motion Specs', 'WCAG Accessibility'],
    process: ['Stakeholder & User Audit', 'Moodboard & Direction', 'Wireframes & Structure', 'Visual UI System', 'Prototype & Handoff'],
    projectSlugs: ['kyat-dashboard', 'latency', 'pritam', 'kristy-tarot'],
    faqs: [
      { q: 'Can we hire mKavs for design only?', a: 'Yes. We deliver complete Figma systems ready for your internal engineers, or carry them straight through development with our team.' },
      { q: 'Do you follow accessibility contrast standards?', a: 'Every palette and typographic pairing is checked for WCAG AA contrast compliance across interactive states.' },
    ],
  },
  {
    slug: 'branding-creative',
    pillarId: 'design-branding',
    name: 'Branding & Creative',
    eyebrow: 'Design, UI/UX & Brand',
    heroHeadline: 'Identity systems built to hold up from favicon to billboard.',
    heroCopy:
      'Logos, wordmarks, color palettes, typography pairings, and practical brand identity manuals so every touchpoint looks unmistakably yours.',
    whatItIs:
      'Comprehensive brand strategy and visual identity creation covering positioning, logo construction, digital palettes, typography, and usage rules.',
    problemsSolved: [
      'Fragmented visuals where your website, deck, and socials look like different companies.',
      'Generic logos that fail to stand out or break down at small digital sizes.',
      'No clear rules on color usage, contrast, or tone of voice for growing teams.',
    ],
    deliverables: [
      'Brand positioning narrative, voice & messaging pillars',
      'Primary mark, wordmark, icon variants & dark/light lockups',
      'Approved color system (HEX, RGB, HSL) & typography pairing guide',
      'Practical Brand Identity PDF manual & real-world mockups',
    ],
    technologies: ['Vector Systems', 'Brand Guidelines', 'Typography Architecture', 'Art Direction', 'Mockup Systems'],
    process: ['Brand Discovery', 'Strategic Positioning', 'Visual Concepts', 'System Refinement', 'Identity Manual Delivery'],
    projectSlugs: ['hush-bags', 'slick-art-tools', 'filmaura', 'kaizoku'],
    faqs: [
      { q: 'Can we review typography and color options before finalizing?', a: 'Yes — every branding engagement starts with structured moodboards, color systems, and typography pairing reviews before final assets are produced.' },
      { q: 'Do we receive dark and light logo variations?', a: 'Every identity package includes full-color, reversed white, dark mono, transparent, stacked, horizontal, and favicon exports.' },
    ],
  },
  {
    slug: 'digital-marketing-seo',
    pillarId: 'growth-marketing',
    name: 'Digital Marketing & SEO',
    eyebrow: 'Growth, Marketing & PR',
    heroHeadline: 'Compounding search visibility paired with accountable growth.',
    heroCopy:
      'We connect technical SEO, indexing hygiene, conversion copywriting, and campaign attribution so traffic turns into qualified conversations.',
    whatItIs:
      'Full-funnel organic and paid digital growth combining technical SEO, content architecture, Google Search Console indexing, and conversion analytics.',
    problemsSolved: [
      'Great websites sitting invisible on page four due to poor technical structure.',
      'Ad budgets burning on landing pages with weak messaging and zero tracking.',
      'Vanity reporting focused on clicks instead of booked consultations and revenue.',
    ],
    deliverables: [
      'Technical SEO audit, sitemap, canonical & schema markup setup',
      'Keyword & page architecture mapped to buyer intent',
      'Landing page optimization & conversion event tracking',
      'Campaign strategy across Search, Social & LinkedIn channels',
    ],
    technologies: ['Google Search Console', 'GA4', 'Schema.org JSON-LD', 'Ahrefs / SEO Audits', 'Meta & Google Ads'],
    process: ['Technical & Market Audit', 'Architecture & Content Plan', 'On-Page & Schema Execution', 'Acquisition Campaigns', 'Measure & Iterate'],
    projectSlugs: ['serch', 'wegrow', 'velocity-auto'],
    faqs: [
      { q: 'How soon does SEO show measurable traction?', a: 'Technical indexing fixes show up within weeks. Compounding non-branded organic growth typically builds meaningfully over 3–6 months of consistent execution.' },
      { q: 'Do you optimize existing websites?', a: 'Yes — we can audit and optimize an existing codebase or pair growth directly with a full rebuild.' },
    ],
  },
  {
    slug: 'ai-solutions',
    pillarId: 'ai-automation',
    name: 'AI Solutions',
    eyebrow: 'AI, Automation & Data',
    heroHeadline: 'Practical AI features grounded in your real business workflows.',
    heroCopy:
      'Move past hype demos. We build reliable AI assistants, document intelligence, and smart support flows integrated directly into the tools your team uses.',
    whatItIs:
      'Custom LLM integrations, retrieval-augmented knowledge assistants, AI triage workflows, and intelligent search features with human-in-the-loop guardrails.',
    problemsSolved: [
      'Support teams answering the same product and onboarding questions all day.',
      'Knowledge trapped inside scattered PDFs, docs, and internal chats.',
      'Leads waiting hours for an initial qualification response.',
    ],
    deliverables: [
      'Use-case feasibility scoping & data privacy guardrails',
      'Context-aware AI assistant / chatbot tied to verified docs',
      'Structured extraction & smart categorization pipelines',
      'Evaluation harnesses, fallback routing & usage monitoring',
    ],
    technologies: ['Python', 'Node.js', 'OpenAI / Gemini APIs', 'Vector Search', 'Webhook Pipelines', 'PostgreSQL'],
    process: ['Workflow Mapping', 'Data & Guardrail Design', 'Prototype & Eval', 'Production Integration', 'Continuous Tuning'],
    projectSlugs: ['serch', 'kyat-dashboard'],
    faqs: [
      { q: 'Is our company data kept private?', a: 'Yes. We design architectures with strict scoping, API-tier zero-training defaults, minimal data retention, and role-based access.' },
      { q: 'Can AI connect to WhatsApp, Discord, or our website?', a: 'Yes — we deploy assistants across web embeds, WhatsApp Business workflows, Discord servers, and internal dashboards.' },
    ],
  },
  {
    slug: 'business-automation',
    pillarId: 'ai-automation',
    name: 'Business Automation',
    eyebrow: 'AI, Automation & Data',
    heroHeadline: 'Eliminate manual copy-paste work across every department.',
    heroCopy:
      'Connect forms, CRMs, billing, Slack/Discord alerts, and spreadsheets into clean automated pipelines that run quietly around the clock.',
    whatItIs:
      'End-to-end process mapping and workflow automation connecting sales, onboarding, support, reporting, and finance tools.',
    problemsSolved: [
      'Leads slipping through the cracks between contact forms and sales follow-up.',
      'Hours lost weekly preparing recurring spreadsheets and status emails.',
      'Human errors caused by manually copying records across disconnected apps.',
    ],
    deliverables: [
      'Operational workflow audit & bottleneck blueprint',
      'Automated lead capture, routing & instant booking notifications',
      'Client onboarding sequences, invoice triggers & status updates',
      'Error alerting and clear documentation for internal handover',
    ],
    technologies: ['Node.js', 'Webhooks', 'n8n / Make', 'REST APIs', 'CRM APIs', 'Google Workspace'],
    process: ['Process Mapping', 'Integration Architecture', 'Pipeline Build', 'Edge-Case Testing', 'Monitoring & Handover'],
    projectSlugs: ['waypoint-logistics', 'jeri-corporate'],
    faqs: [
      { q: 'Do we have to replace our existing software stack?', a: 'Rarely. Most engagements connect the tools your team already pays for using reliable APIs and webhook automations.' },
    ],
  },
  {
    slug: 'crm-erp-solutions',
    pillarId: 'enterprise',
    name: 'CRM & ERP Solutions',
    eyebrow: 'Enterprise & Business Systems',
    heroHeadline: 'One connected operating layer for sales, delivery, and reporting.',
    heroCopy:
      'Replace fragmented spreadsheets with structured client portals, pipeline visibility, asset management, and executive dashboards tailored to how your business runs.',
    whatItIs:
      'Design, customization, and integration of CRM systems, internal portals, ERP workflows, and analytics dashboards.',
    problemsSolved: [
      'Leadership lacking real-time visibility into active deals and project status.',
      'Duplicate customer records across sales, operations, and billing.',
      'Rigid off-the-shelf software forcing teams back into manual workarounds.',
    ],
    deliverables: [
      'Custom internal portals, client dashboards & role-based views',
      'Pipeline stages, automated reminders & activity logging',
      'Data migration, cleansing & cross-system API syncing',
      'Executive KPI reporting views tailored to leadership',
    ],
    technologies: ['React', 'Node.js', 'PostgreSQL', 'MongoDB', 'REST / GraphQL', 'BI Dashboards'],
    process: ['Stakeholder Workshops', 'Data Model Design', 'Core Build & Migration', 'Team Onboarding', 'Ongoing Optimization'],
    projectSlugs: ['kyat-dashboard', 'waypoint-logistics', 'jeri-corporate'],
    faqs: [
      { q: 'Can you build a custom client portal for our team?', a: 'Yes — we design and build role-based client portals covering project overviews, consultation requests, assets, schedules, and billing tailored to your workflow.' },
    ],
  },
  {
    slug: 'cloud-devops',
    pillarId: 'cloud-infrastructure',
    name: 'Cloud & DevOps',
    eyebrow: 'Cloud & Infrastructure',
    heroHeadline: 'Infrastructure that scales smoothly and ships without drama.',
    heroCopy:
      'Modern hosting, automated CI/CD pipelines, database design, SSL/CDN tuning, and observability built to support growth without surprise bills.',
    whatItIs:
      'Cloud architecture, automated deployment workflows, database optimization, and reliability engineering.',
    problemsSolved: [
      'Manual FTP or ad-hoc deployments that break production on Friday nights.',
      'Unoptimized databases slowing dashboards as customer volume grows.',
      'No backups, staging environments, or uptime alerting.',
    ],
    deliverables: [
      'Cloud environment provisioning (AWS, Vercel, Cloudflare, Docker)',
      'Automated CI/CD build, test, and deploy pipelines',
      'Database indexing, backup policies & disaster recovery checks',
      'Uptime monitoring, logging & cost optimization review',
    ],
    technologies: ['AWS', 'Docker', 'GitHub Actions', 'Vercel', 'Cloudflare', 'Nginx', 'PostgreSQL'],
    process: ['Infra Audit', 'Target Architecture', 'IaC & CI/CD Setup', 'Load & Backup Tests', 'Monitoring Handover'],
    projectSlugs: ['waypoint-logistics', 'serch'],
    faqs: [
      { q: 'Can you optimize our current cloud bill?', a: 'Yes. We review compute sizing, caching layers, asset compression, and database queries to trim wasted spend.' },
    ],
  },
  {
    slug: 'cybersecurity',
    pillarId: 'security',
    name: 'Cybersecurity',
    eyebrow: 'Security & Compliance',
    heroHeadline: 'Protect user trust before vulnerabilities become headlines.',
    heroCopy:
      'Pragmatic application security reviews, clean authentication flows, MFA, and OWASP hardening integrated right into your release cycle.',
    whatItIs:
      'Security audits, authentication/authorization architecture, input sanitization, header hardening, and ongoing vulnerability remediation.',
    problemsSolved: [
      'Exposed API endpoints, weak session storage, or missing input sanitization (XSS/injection).',
      'Missing role-based access control on internal admin dashboards.',
      'Unpatched dependencies and permissive CORS or HTTP security headers.',
    ],
    deliverables: [
      'Application & API security posture review (OWASP Top 10)',
      'Secure auth flows: JWT/session rotation, RBAC & MFA',
      'Strict Content-Security-Policy, HSTS & security header setup',
      'Prioritized remediation report & verification re-testing',
    ],
    technologies: ['OWASP Standards', 'OAuth 2.0 / OIDC', 'MFA', 'CSP / HSTS', 'Rate Limiting', 'Audit Logging'],
    process: ['Threat Modeling', 'Code & Surface Review', 'Findings & Severity Map', 'Hardening & Fixes', 'Verification Audit'],
    projectSlugs: ['jeri-corporate', 'kyat-dashboard'],
    faqs: [
      { q: 'Do you remediate issues or only deliver a PDF report?', a: 'We can do both — our engineering team delivers clear findings and implements the verified patches directly in your codebase.' },
    ],
  },
  {
    slug: 'enterprise-technology',
    pillarId: 'enterprise',
    name: 'Enterprise Technology',
    eyebrow: 'Enterprise & Business Systems',
    heroHeadline: 'Long-term engineering partnership for complex digital transformations.',
    heroCopy:
      'When off-the-shelf tools hit their ceiling, we architect custom multi-system integrations, data engineering layers, and dedicated modernization roadmaps.',
    whatItIs:
      'Strategic technology consulting, legacy modernization, cross-platform integration engineering, and dedicated multi-disciplinary delivery squads.',
    problemsSolved: [
      'Siloed legacy systems preventing real-time decision making.',
      'High coordination friction across separate design, dev, and vendor agencies.',
      'Scaling bottlenecks slowing expansion into new markets or product lines.',
    ],
    deliverables: [
      'End-to-end transformation roadmap & phased architecture',
      'Custom middleware, API gateways & enterprise integrations',
      'Executive BI dashboards & unified data warehouses',
      'Dedicated governance, SLA support & quarterly reviews',
    ],
    technologies: ['React', 'Next.js', 'Node.js', 'Python', 'AWS', 'PostgreSQL', 'Docker', 'BI Analytics'],
    process: ['Executive Discovery', 'System Blueprint', 'Phased Delivery', 'Integration & Security QA', 'Scale & Governance'],
    projectSlugs: ['jeri-corporate', 'waypoint-logistics', 'kyat-dashboard'],
    faqs: [
      { q: 'How do enterprise engagements start?', a: 'With a focused discovery sprint mapping systems, risk areas, integration boundaries, and measurable ROI targets before full build commitment.' },
    ],
  },
];

// Solutions by Business Need (Homepage Section 5)
export const BUSINESS_NEEDS = [
  {
    id: 'launch',
    label: 'Launch',
    headline: 'Turn ideas into crisp, market-ready digital products.',
    description:
      'We take founders from rough concept to positioned brand, validated UX prototype, and live high-speed MVP without agency bloat.',
    deliverables: ['Brand Identity & Messaging', 'UI/UX Prototype', 'MVP / Flagship Website', 'Launch Analytics'],
    metric: '3–6 wks',
    metricLabel: 'Typical launch cadence',
    targetStage: 'startups',
  },
  {
    id: 'grow',
    label: 'Grow',
    headline: 'Generate qualified visibility, leads, and repeat customers.',
    description:
      'Pair conversion-focused design with technical SEO, indexing hygiene, fast e-commerce checkouts, and measurable acquisition tracking.',
    deliverables: ['Technical SEO & Schema', 'Conversion Landing Pages', 'E-Commerce Funnels', 'Attribution & Analytics'],
    metric: 'Full-funnel',
    metricLabel: 'Demand to conversion',
    targetStage: 'small-businesses',
  },
  {
    id: 'automate',
    label: 'Automate',
    headline: 'Cut repetitive manual work across sales, ops, and support.',
    description:
      'Connect forms, CRMs, WhatsApp, Discord, and internal tools with intelligent workflows and AI assistants that never miss a follow-up.',
    deliverables: ['AI Support & Knowledge Bots', 'Lead Routing Automation', 'CRM Sync Pipelines', 'Automated Reporting'],
    metric: '24/7',
    metricLabel: 'Automated response flow',
    targetStage: 'growing-businesses',
  },
  {
    id: 'transform',
    label: 'Transform',
    headline: 'Modernize outdated systems and fragmented customer journeys.',
    description:
      'Re-architect slow legacy websites, disconnected spreadsheets, and manual client handling into one cohesive digital experience.',
    deliverables: ['Legacy Site & System Rebuilds', 'Custom Client Portals', 'Unified Design Systems', 'Security Hardening'],
    metric: 'Zero lock-in',
    metricLabel: 'Owned modern codebase',
    targetStage: 'enterprises',
  },
  {
    id: 'scale',
    label: 'Scale',
    headline: 'Build durable infrastructure engineered for long-term growth.',
    description:
      'CI/CD pipelines, resilient cloud hosting, database architecture, and executive BI dashboards that keep pace with expanding teams.',
    deliverables: ['Cloud & DevOps Setup', 'BI & Data Engineering', 'Role-Based Access & MFA', 'Ongoing Tech Partnership'],
    metric: 'Long-term',
    metricLabel: 'Continuous evolution',
    targetStage: 'enterprises',
  },
];

// Solutions by Growth Stage (Phase 1 Draft Section 8)
export const SOLUTION_STAGES = [
  {
    id: 'startups',
    index: '01',
    name: 'Startups',
    subtitle: 'Idea → Brand → Live Product → Early Traction',
    summary:
      'Move fast without painting yourself into a corner. We give early-stage teams a sharp brand identity, launch-ready MVP, and clean foundation ready for investor demos and real users.',
    pipeline: ['MVP Scoping', 'Brand Identity', 'Website & UI', 'Product Build', 'Growth Foundation'],
    includedServices: ['Branding & Creative', 'UI/UX & Product Design', 'Web & App Development', 'Analytics & Launch SEO'],
    idealFor: 'Founders launching a new venture, SaaS MVP, or rebranding before fundraising.',
    timeline: '4–8 weeks',
    recommendedTier: 'Tier 1 – Starter / Tier 2 – Growth',
  },
  {
    id: 'small-businesses',
    index: '02',
    name: 'Small Businesses',
    subtitle: 'Presence → E-Commerce → Visibility → Leads',
    summary:
      'Upgrade from word-of-mouth or outdated pages to a fast, trustworthy digital storefront that ranks on Google, captures inquiries automatically, and simplifies daily operations.',
    pipeline: ['Business Website', 'E-Commerce Store', 'Local & Tech SEO', 'Entry-Level CRM', 'Basic Automation'],
    includedServices: ['Web Development', 'E-Commerce Platforms', 'Digital Marketing & SEO', 'WhatsApp & Form Automation'],
    idealFor: 'Retail brands, studios, clinics, service providers, and emerging D2C companies.',
    timeline: '3–6 weeks',
    recommendedTier: 'Tier 2 – Growth / Tier 4 – E-Commerce',
  },
  {
    id: 'growing-businesses',
    index: '03',
    name: 'Growing Businesses',
    subtitle: 'Systems → Analytics → Automation → Scale',
    summary:
      'When spreadsheets and inbox threads start slowing your team down, we connect CRM, ERP, reporting dashboards, and workflow automation into one reliable growth engine.',
    pipeline: ['CRM Rollout', 'ERP Integration', 'Analytics & KPIs', 'AI Automation', 'Performance Marketing'],
    includedServices: ['CRM & ERP Solutions', 'Business Automation', 'AI Solutions', 'Growth & Paid Acquisition'],
    idealFor: 'Established SMEs managing higher lead volume, distributed staff, or multi-channel sales.',
    timeline: '6–12 weeks',
    recommendedTier: 'Tier 3 – Business',
  },
  {
    id: 'enterprises',
    index: '04',
    name: 'Enterprises',
    subtitle: 'Architecture → Cloud → Security → Transformation',
    summary:
      'Partner with a multidisciplinary squad capable of tackling complex integrations, cloud architecture, security hardening, and organization-wide digital transformation.',
    pipeline: ['Integrations', 'Cloud & DevOps', 'Data Engineering', 'Security Audits', 'Transformation'],
    includedServices: ['Enterprise Technology', 'Cloud & DevOps', 'Cybersecurity', 'Managed Long-Term Support'],
    idealFor: 'Organizations replacing legacy platforms, integrating departments, or scaling mission-critical systems.',
    timeline: 'Custom phased roadmap',
    recommendedTier: 'Enterprise Partnership',
  },
];

// ALL 14 REAL PROJECTS from the old mKavs website screenshots!
export const PROJECTS = [
  {
    slug: 'hush-bags',
    title: 'HUSH Bags',
    category: 'E-Commerce',
    tags: ['E-Commerce', 'Retail', 'UI/UX'],
    year: '2025',
    image: '/images/projects/hush-bags.jpg',
    summary: 'A refined e-commerce experience for luxury fashion bags and futuristic accessories.',
    client: 'HUSH Bags',
    industry: 'Fashion & Luxury Retail',
    challenge:
      'HUSH needed an online storefront that felt as bold and tactile as their product line — moving away from rigid template layouts while keeping mobile product discovery and checkout effortless.',
    approach:
      'We paired editorial hero compositions and sharp product staging with a fast, uncluttered category grid built around visual storytelling and quick-add interactions.',
    design: 'High-contrast typography, generous breathing room, crisp color blocking, and distraction-free product imagery focused on silhouette and material.',
    development: 'Responsive React frontend architecture, lazy-loaded high-resolution product media, streamlined cart drawer, and mobile-first checkout UX.',
    tech: ['React', 'Tailwind CSS', 'Node.js', 'REST API', 'SEO Schema'],
    results: [
      { metric: 'Unified', label: 'Desktop-to-mobile shopping flow' },
      { metric: 'Editorial', label: 'Flagship luxury brand positioning' },
      { metric: 'Fast', label: 'Media-optimized collection browsing' },
    ],
    impact: 'Elevated HUSH Bags into a distinctive digital flagship capable of converting design-conscious shoppers across devices.',
    featured: true,
  },
  {
    slug: 'slick-art-tools',
    title: 'SLICK Art Tools',
    category: 'E-Commerce',
    tags: ['E-Commerce', 'Store', 'Branding'],
    year: '2025',
    image: '/images/projects/slick-art-tools.jpg',
    summary: 'A bold, comic-inspired storefront for precision inking and professional manga pens.',
    client: 'SLICK Art Tools',
    industry: 'Creative Supplies & D2C Retail',
    challenge:
      'Artists care deeply about nib precision, ink flow, and visual character. Standard sterile e-commerce templates flattened SLICK’s brand personality and buried product specs.',
    approach:
      'We crafted a high-contrast ink-and-paper aesthetic echoing manga panels, spotlighting spec breakdowns, stroke samples, and crisp callouts right inside the shopping flow.',
    design: 'Sharp comic framing, stark monochrome base punctuated with electric blue highlights, expressive illustration pairings, and bold display headlines.',
    development: 'Modular product detail templates, interactive spec views, responsive catalog cards, and optimized image pipelines.',
    tech: ['React', 'JavaScript', 'CSS Grid', 'E-Commerce UI', 'Performance Tuning'],
    results: [
      { metric: 'Distinct', label: 'Category-defining art-tool identity' },
      { metric: 'Spec-first', label: 'Clear nib & ink comparison UX' },
      { metric: 'Mobile-ready', label: 'Fast tap-to-spec browsing' },
    ],
    impact: 'Transformed a technical art-supply catalog into a memorable brand destination built for illustrators and collectors.',
    featured: true,
  },
  {
    slug: 'velocity-auto',
    title: 'Velocity Auto',
    category: 'Company Sites',
    tags: ['Company', 'Automotive', 'Web'],
    year: '2025',
    image: '/images/projects/velocity-auto.jpg',
    summary: 'A high-octane automotive showcase featuring performance vehicles and clean buyer discovery.',
    client: 'Velocity Auto',
    industry: 'Automotive',
    challenge:
      'Automotive sites are often cluttered with noisy banners and slow stock galleries that undermine buyer confidence in high-ticket purchases.',
    approach:
      'We designed a disciplined, showroom-clean interface putting vehicle photography, performance highlights, and trust-first inquiry CTAs front and center.',
    design: 'Light minimalist showroom aesthetic, sharp geometry, high-contrast specs, and clear visual hierarchy for immediate scanability.',
    development: 'Fast responsive layout, structured showcase components, SEO-friendly vehicle pages, and direct inquiry routing.',
    tech: ['React', 'Next.js', 'Tailwind CSS', 'Lead Forms', 'Technical SEO'],
    results: [
      { metric: 'Showroom', label: 'Trust-first luxury presentation' },
      { metric: 'Direct', label: 'Low-friction buyer inquiry flow' },
      { metric: 'Crisp', label: 'Clean spec & media staging' },
    ],
    impact: 'Delivered an authoritative online showroom that elevates vehicle perception and accelerates serious buyer inquiries.',
    featured: true,
  },
  {
    slug: 'kyat-dashboard',
    title: 'Kyat Dashboard',
    category: 'Portals & Dashboards',
    tags: ['Dashboard', 'Portal', 'SaaS'],
    year: '2025',
    image: '/images/projects/kyat-dashboard.jpg',
    summary: 'An intuitive portal and analytics dashboard platform for tracking performance and career workflows.',
    client: 'Kyat',
    industry: 'Analytics & Career Platform',
    challenge:
      'Users needed one uncluttered workspace to track progress, inspect key metrics, and navigate career resources without drowning in dense tables.',
    approach:
      'We organized complex views around clear visual hierarchy, modular data cards, and fast navigation tailored for everyday clarity.',
    design: 'Clean monochrome canvas with deliberate typographic contrast, readable metric groupings, and calm interactive affordances.',
    development: 'Component-driven dashboard architecture, responsive sidebar navigation, API-ready state flows, and fast client transitions.',
    tech: ['React', 'JavaScript', 'REST APIs', 'Dashboard UI', 'Auth Architecture'],
    results: [
      { metric: 'Clear', label: 'Reduced cognitive load across metrics' },
      { metric: 'Modular', label: 'Scalable dashboard component kit' },
      { metric: 'Responsive', label: 'Smooth laptop-to-tablet usability' },
    ],
    impact: 'Replaced fragmented reporting screens with a unified, modern portal built for sustained user engagement.',
    featured: true,
  },
  {
    slug: 'filmaura',
    title: 'FilmAura',
    category: 'Company Sites',
    tags: ['Company', 'Production', 'Creative'],
    year: '2025',
    image: '/images/projects/filmaura.jpg',
    summary: 'A cinematic production company landing page highlighting visionary storytelling and reels.',
    client: 'FilmAura',
    industry: 'Film & Media Production',
    challenge:
      'A production studio needs its site to feel atmospheric and cinematic while loading quickly and guiding producers cleanly toward project inquiries.',
    approach:
      'We used widescreen dark staging, restrained typography, and intentional pacing so film stills and reels remain the undisputed focal point.',
    design: 'Obsidian dark canvas, subtle warm accents, widescreen framing, and disciplined editorial metadata.',
    development: 'Optimized media delivery, fluid section transitions, responsive gallery grids, and clear booking conversion paths.',
    tech: ['React', 'Framer Motion', 'Tailwind CSS', 'Media Optimization'],
    results: [
      { metric: 'Cinematic', label: 'Reel-first studio presentation' },
      { metric: 'Fluid', label: 'Intentional scroll & hover choreography' },
      { metric: 'Focused', label: 'Direct producer inquiry flow' },
    ],
    impact: 'Positioned FilmAura as a premium production partner with a digital presence matching the caliber of its visual work.',
    featured: true,
  },
  {
    slug: 'kaizoku',
    title: 'Kaizoku',
    category: 'E-Commerce',
    tags: ['E-Commerce', 'Shop', 'Streetwear'],
    year: '2025',
    image: '/images/projects/kaizoku.jpg',
    summary: 'A vibrant e-commerce platform offering curated streetwear and anime merchandise.',
    client: 'Kaizoku',
    industry: 'Apparel & Streetwear',
    challenge:
      'Kaizoku wanted an energetic drops-ready storefront appealing to streetwear and anime communities without sacrificing navigation clarity or checkout trust.',
    approach:
      'We anchored the visual language in bold dark-room contrast and sharp drop layouts so limited merchandise collections command immediate attention.',
    design: 'Bold display lettering, curated drop imagery, clear size/edition hierarchy, and clean dark-on-light contrast shifts.',
    development: 'Responsive merchandising grid, fast asset loading, streamlined product views, and mobile-first checkout UX.',
    tech: ['React', 'Tailwind CSS', 'Node.js', 'E-Commerce Architecture'],
    results: [
      { metric: 'Drop-ready', label: 'High-impact limited collection staging' },
      { metric: 'Fast', label: 'Optimized image-heavy catalog' },
      { metric: 'Cohesive', label: 'Strong community brand identity' },
    ],
    impact: 'Gave Kaizoku a distinctive storefront built to turn cultural fandom into loyal repeat customers.',
    featured: true,
  },
  {
    slug: 'wegrow',
    title: 'Wegrow',
    category: 'E-Commerce',
    tags: ['E-Commerce', 'Market', 'Organic'],
    year: '2025',
    image: '/images/projects/wegrow.jpg',
    summary: 'A modern e-commerce marketplace dedicated to sustainable living and organic products.',
    client: 'Wegrow',
    industry: 'Organic & Sustainable Retail',
    challenge:
      'Shoppers buying organic and skincare products want transparency, calm clarity, and effortless ingredient discovery.',
    approach:
      'We built a warm, grounded storefront balancing editorial product storytelling with clear categorization and trust cues.',
    design: 'Natural calm palette, crisp photography framing, clean product cards, and legible editorial hierarchy.',
    development: 'Responsive storefront templates, category filtering, SEO-friendly product structure, and fast page transitions.',
    tech: ['React', 'JavaScript', 'Tailwind CSS', 'SEO Optimization'],
    results: [
      { metric: 'Trust-led', label: 'Clear product & ingredient hierarchy' },
      { metric: 'Calm UX', label: 'Low-friction catalog discovery' },
      { metric: 'Scalable', label: 'Ready for expanding SKU counts' },
    ],
    impact: 'Delivered an inviting organic marketplace aligned closely with sustainable brand values.',
    featured: false,
  },
  {
    slug: 'jeri-corporate',
    title: 'JERI Corporate',
    category: 'Company Sites',
    tags: ['Company', 'Corporate', 'Portal'],
    year: '2025',
    image: '/images/projects/jeri-corporate.jpg',
    summary: 'A structured corporate website and initiative portal communicating mission, programs, and trust.',
    client: 'JERI (Joint Effort Rescue Initiative)',
    industry: 'Organization & Strategic Initiatives',
    challenge:
      'Communicating multi-program efforts to partners, donors, and stakeholders requires clarity, credibility, and easy pathways to engage.',
    approach:
      'We structured the information architecture around mission storytelling, clear initiative cards, and accessible action links.',
    design: 'Approachable yet structured corporate aesthetic, disciplined spacing, and clear program grouping.',
    development: 'Accessible responsive frontend, modular content blocks, fast static delivery, and clean metadata.',
    tech: ['React', 'Tailwind CSS', 'Accessibility', 'SEO Markup'],
    results: [
      { metric: 'Clear', label: 'Simplified multi-program navigation' },
      { metric: 'Credible', label: 'Stakeholder-ready corporate identity' },
      { metric: 'Accessible', label: 'Inclusive contrast & mobile UX' },
    ],
    impact: 'Strengthened stakeholder confidence and made it dramatically easier to explore and support key initiatives.',
    featured: false,
  },
  {
    slug: 'waypoint-logistics',
    title: 'Waypoint Logistics',
    category: 'Company Sites',
    tags: ['Company', 'Logistics', 'Systems'],
    year: '2025',
    image: '/images/projects/waypoint-logistics.jpg',
    summary: 'A robust, data-driven company platform for global navigation, destinations, and logistics.',
    client: 'Waypoint',
    industry: 'Logistics & Travel Systems',
    challenge:
      'Presenting large-scale route, destination, or supply-chain capabilities cleanly without intimidating first-time visitors.',
    approach:
      'We layered bold hero discovery controls over a crisp, structured grid highlighting capabilities, routes, and rapid contact points.',
    design: 'High-contrast dark-and-stone visual treatment, clean search/action prompts, and structured content bands.',
    development: 'Modular React frontend, fast search/filter scaffolding, and responsive layout across screen sizes.',
    tech: ['React', 'JavaScript', 'Search UI', 'Responsive Layout'],
    results: [
      { metric: 'Guided', label: 'Immediate search & action clarity' },
      { metric: 'Structured', label: 'Scalable route/service pages' },
      { metric: 'Global', label: 'Enterprise-ready visual posture' },
    ],
    impact: 'Created a confident digital front door ready for global partners and enterprise discovery.',
    featured: false,
  },
  {
    slug: 'serch',
    title: 'Serch',
    category: 'Portals & Dashboards',
    tags: ['Dashboard', 'Portal', 'Creators'],
    year: '2025',
    image: '/images/projects/serch.jpg',
    summary: 'An innovative knowledge hub and growth portal built for creators and researchers.',
    client: 'Serch',
    industry: 'Creator Economy & Knowledge Tech',
    challenge:
      'Creators and researchers needed a focused hub that emphasized real audience value over noisy vanity analytics.',
    approach:
      'We anchored the product message around human-centered clarity — combining sharp typography with an inviting discovery interface.',
    design: 'Clean high-contrast layout, bold editorial messaging, purposeful accent color discipline, and uncluttered cards.',
    development: 'Modular portal architecture, structured navigation, fast client-side routing, and responsive polish.',
    tech: ['React', 'Vite', 'Tailwind CSS', 'API Integration'],
    results: [
      { metric: 'Sharp', label: 'Unmistakable creator-first messaging' },
      { metric: 'Fast', label: 'Snappy portal navigation' },
      { metric: 'Ready', label: 'Built to scale new research modules' },
    ],
    impact: 'Gave Serch a credible, distinct product presence standing out in a crowded creator-tooling landscape.',
    featured: false,
  },
  {
    slug: 'kreator-studios',
    title: 'Kreator Studios',
    category: 'Portfolio Sites',
    tags: ['Portfolio', 'Creative', 'Video'],
    year: '2025',
    image: '/images/projects/kreator-studios.jpg',
    summary: 'A sleek, dynamic studio portfolio showcasing professional video editing and post-production.',
    client: 'Kreator Studios',
    industry: 'Video Production & Post-Production',
    challenge:
      'Post-production teams live by their showreel; a cluttered interface distracts from pacing, color grading, and craft.',
    approach:
      'We stripped away visual noise with a stark dark-studio frame letting reels, thumbnails, and concise credentials do the talking.',
    design: 'Matte black gallery canvas, tight typographic grids, minimal framing, and crisp white callouts.',
    development: 'Responsive video showcase layout, smooth scroll pacing, and direct commission booking pathways.',
    tech: ['React', 'Framer Motion', 'Tailwind CSS', 'Video Staging'],
    results: [
      { metric: 'Focused', label: 'Zero-distraction reel presentation' },
      { metric: 'Elevated', label: 'Agency-grade studio perception' },
      { metric: 'Smooth', label: 'Polished cross-device playback UX' },
    ],
    impact: 'Turned Kreator Studios’ portfolio into a sharp client-closing tool for commercial video engagements.',
    featured: false,
  },
  {
    slug: 'latency',
    title: 'Latency',
    category: 'Portfolio Sites',
    tags: ['Portfolio', 'Design', 'Performance'],
    year: '2025',
    image: '/images/projects/latency.jpg',
    summary: 'A high-performance design and experience showcase highlighting Latency Zero.',
    client: 'Latency Zero',
    industry: 'Interactive Design & Tech',
    challenge:
      'A brand built around speed and zero-friction experiences cannot afford sluggish UI or generic visual conventions.',
    approach:
      'We leaned into brutal clarity, disciplined motion cues, and crisp spatial tension to make the site feel engineered rather than decorated.',
    design: 'High-contrast atmospheric imagery, ultra-clean centered CTA composition, and minimalist metadata.',
    development: 'Performance-budgeted frontend build with GPU-friendly animations and responsive fluid scaling.',
    tech: ['React', 'Framer Motion', 'Vite', 'Performance Engineering'],
    results: [
      { metric: 'Zero-lag', label: 'Lightweight motion choreography' },
      { metric: 'Iconic', label: 'Minimalist high-impact hero' },
      { metric: 'Crisp', label: 'Precision layout across breakpoints' },
    ],
    impact: 'Directly embodied the Latency Zero thesis through tangible speed and visual restraint.',
    featured: false,
  },
  {
    slug: 'pritam',
    title: 'Pritam',
    category: 'Portfolio Sites',
    tags: ['Portfolio', 'Personal', 'Creative'],
    year: '2025',
    image: '/images/projects/pritam.jpg',
    summary: 'A minimalist personal portfolio crafted to showcase visual storytelling and creative work.',
    client: 'Pritam',
    industry: 'Creative Direction & Personal Brand',
    challenge:
      'Stand out cleanly as an independent visual storyteller without relying on distracting gimmicks or generic resume templates.',
    approach:
      'We crafted a sleek dark editorial layout highlighting narrative craft, curated project frames, and effortless contact access.',
    design: 'Minimalist dark surface, restrained accent glow, strong display typography, and sharp project cards.',
    development: 'Fast responsive static build, clean semantic markup, and accessible navigation.',
    tech: ['React', 'Tailwind CSS', 'Responsive UI', 'SEO Basics'],
    results: [
      { metric: 'Memorable', label: 'Distinct personal brand posture' },
      { metric: 'Focused', label: 'Curated work-first hierarchy' },
      { metric: 'Agile', label: 'Easy to expand with new projects' },
    ],
    impact: 'Provided a confident, gallery-grade portfolio to attract high-value creative collaborations.',
    featured: false,
  },
  {
    slug: 'kristy-tarot',
    title: 'Kristy Tarot',
    category: 'Portfolio Sites',
    tags: ['Portfolio', 'Specialized', 'Booking'],
    year: '2025',
    image: '/images/projects/kristy-tarot.jpg',
    summary: 'An atmospheric, editorial platform offering personalized daily readings and session bookings.',
    client: 'Kristy Tarot',
    industry: 'Specialized Services & Bookings',
    challenge:
      'Balance distinctive mystical character with crisp legibility, trust, and a straightforward session-booking experience.',
    approach:
      'We anchored the visual language in timeless monochrome print aesthetics and structured serif display typography, keeping booking paths clean and unmistakable.',
    design: 'Stark monochrome card composition, refined editorial typography, subtle crimson CTA accent, and disciplined symmetry.',
    development: 'Responsive booking-first layout, custom card presentation, and accessible high-contrast UI.',
    tech: ['React', 'Tailwind CSS', 'Booking UX', 'Custom Typography'],
    results: [
      { metric: 'Editorial', label: 'Sophisticated, non-cliché aesthetic' },
      { metric: 'Direct', label: 'Clear sign-up & booking flow' },
      { metric: 'Distinct', label: 'Unforgettable visual identity' },
    ],
    impact: 'Elevated a niche personal service into a polished, credible digital brand built for bookings.',
    featured: false,
  },
];

// Authentic 7-step studio process from the old mKavs About page!
export const PROCESS_STEPS = [
  {
    step: '01',
    phase: 'DISCOVER',
    title: 'Connect & Understand',
    description:
      'We start with a real conversation — no scripts, no jargon. You share your goals, audience, constraints, and what success actually looks like for your business.',
  },
  {
    step: '02',
    phase: 'STRATEGIZE',
    title: 'Moodboard & Direction',
    description:
      'Before writing a single line of code, we establish visual direction: color systems, typography pairings, references, tone of voice, and technical architecture.',
  },
  {
    step: '03',
    phase: 'STRATEGIZE',
    title: 'Wireframes & Structure',
    description:
      'Every idea gets a clean skeleton. We map page hierarchy, user journeys, conversion paths, and responsive layout logic so there are zero surprises later.',
  },
  {
    step: '04',
    phase: 'BUILD',
    title: 'Design & Development',
    description:
      'Design systems, backend logic, frontend craft, and purposeful motion come together — engineered clean, fast, accessible, and built to scale.',
  },
  {
    step: '05',
    phase: 'BUILD',
    title: 'Revisions & Final Touches',
    description:
      'We refine spacing, micro-interactions, responsive edge cases, copy clarity, and performance benchmarks until every detail earns its place.',
  },
  {
    step: '06',
    phase: 'LAUNCH',
    title: 'Terms, Handover & Launch',
    description:
      'Full deliverables, hosting setup, technical SEO indexing, schema markup, security checks, and clean ownership handover — then we go live.',
  },
  {
    step: '07',
    phase: 'SCALE',
    title: 'Support After Launch',
    description:
      'We don’t disappear at launch. Need an update, new integration, campaign landing page, or rapid fix? We stay on WhatsApp, Discord, Meet, and email.',
  },
];

// Technology Ecosystem (Homepage Section 9)
export const TECH_STACK = [
  {
    category: 'Frontend',
    items: ['React', 'Next.js', 'JavaScript (ES2024)', 'TypeScript', 'Tailwind CSS', 'Vite', 'Framer Motion', 'HTML5 / CSS3'],
  },
  {
    category: 'Backend & APIs',
    items: ['Node.js', 'Express.js', 'Python', 'REST APIs', 'GraphQL', 'Webhooks', 'Auth / OAuth / MFA', 'Razorpay & Stripe'],
  },
  {
    category: 'Cloud & DevOps',
    items: ['AWS', 'Vercel', 'Cloudflare', 'Docker', 'GitHub Actions', 'Nginx', 'CI/CD Pipelines', 'Monitoring'],
  },
  {
    category: 'Data & AI',
    items: ['PostgreSQL', 'MongoDB', 'Redis', 'LLM Integrations', 'RAG Knowledge Systems', 'Workflow Automation', 'GA4 & BI Dashboards'],
  },
  {
    category: 'Design & Growth',
    items: ['Figma', 'Design Systems', 'Adobe Suite', 'Blender', 'Technical SEO', 'Schema Markup', 'Ahrefs', 'Web Performance'],
  },
];

// Leadership & Team (100% grounded in Phase 1 Draft + real cropped portraits from old site!)
export const FOUNDER = {
  name: 'Krishawn V Rahul',
  role: 'Founder & CEO',
  department: 'Executive & Architecture',
  photo: '/images/team/krishawn.jpg',
  headline: 'The architectural force bridging bold vision with disciplined execution.',
  bio: 'Driven by clarity and zero tolerance for mediocre craft, Krishawn leads mKavs Global Tech’s product vision, architectural standards, and client partnerships.',
  quote:
    'We don’t just build websites, we craft digital experiences that resonate. By merging performance with a relentless standard, we ensure our partners don’t just compete — they lead.',
  principles: [
    { title: 'Microscopic Precision', detail: 'Reviewing layout, alignment, and system design with absolute accuracy.' },
    { title: 'Performance Engineering', detail: 'Optimizing frontend bundles and backend paths for real-world speed.' },
    { title: 'Intentional Design', detail: 'Adding motion and detail only where they genuinely elevate clarity.' },
  ],
  linkedin: 'https://linkedin.com',
};

export const MENTOR = {
  name: 'Dr. DP Sudhagar',
  role: 'Our Mentor • Dean – MBA, Garden City University',
  department: 'Advisory & Academic Rigor',
  photo: '/images/team/sudhagar.jpg',
  bio: 'Dr. D. P. Sudhagar is an accomplished academician, researcher, and mentor with extensive experience in higher education, management, and hospitality studies. As Dean at Garden City University, he pairs academic rigor with practical industry perspective — guiding mKavs on governance, strategy, and purposeful innovation.',
  quote:
    'True innovation isn’t just about adapting to change; it’s about leading it with purpose, vision, and a relentless commitment to excellence.',
  linkedin: 'https://linkedin.com',
};

export const TEAM_MEMBERS = [
  {
    name: 'Sitesh Moharana',
    role: 'President & CBO',
    department: 'Strategy & Business Growth',
    photo: '/images/team/sitesh.jpg',
    bio: 'Leads commercial partnerships, growth positioning, and business alignment across client engagements.',
    linkedin: 'https://linkedin.com',
  },
  {
    name: 'Vinith V Rangan',
    role: 'Director of Development & CTO',
    department: 'Engineering & Architecture',
    photo: '/images/team/vinith.jpg',
    bio: 'Oversees full-stack engineering standards, cloud deployments, APIs, security hygiene, and technical delivery.',
    linkedin: 'https://linkedin.com',
  },
  {
    name: 'Sofia Stalance',
    role: 'Director of Design & CDO',
    department: 'Design & Brand Systems',
    photo: '/images/team/sofia.jpg',
    bio: 'Directs visual identity systems, UI/UX craftsmanship, design guidelines, and brand consistency.',
    linkedin: 'https://linkedin.com',
  },
  {
    name: 'Michael Antony',
    role: 'COO & Head of HR',
    department: 'Operations & People',
    photo: '/images/team/michael.jpg',
    bio: 'Coordinates delivery operations, monthly studio capacity, talent culture, and client onboarding.',
    linkedin: 'https://linkedin.com',
  },
  {
    name: 'Mohamed Abuzar',
    role: 'Frontend Developer & Marketing Executive',
    department: 'Frontend & Digital Growth',
    photo: '/images/team/mohamed.jpg',
    bio: 'Bridges clean responsive frontend implementation with digital visibility and campaign execution.',
    linkedin: 'https://linkedin.com',
  },
];

// Exact 8 Sitemap Solutions (Website content Phase 1 - Draft.pdf §4)
export const SOLUTIONS_LIST = [
  {
    slug: 'business-websites',
    name: 'Business Websites',
    index: '01',
    stage: 'Startups & Small Businesses',
    headline: 'High-trust company websites engineered to convert inquiries.',
    summary:
      'Replace outdated brochures with fast, accessible, SEO-structured web flagships that explain what you do clearly in seconds and turn visitors into qualified leads.',
    deliverables: ['Brand-aligned responsive UI', 'CMS-ready structured pages', 'Technical SEO & schema markup', 'Lead capture & WhatsApp routing'],
    serviceSlug: 'web-development',
    projectSlugs: ['velocity-auto', 'filmaura', 'jeri-corporate'],
  },
  {
    slug: 'e-commerce',
    name: 'E-Commerce',
    index: '02',
    stage: 'Small & Growing Businesses',
    headline: 'Storefronts built to shorten the path from browse to checkout.',
    summary:
      'Custom digital retail experiences with sharp merchandising, fast category filtering, mobile-first carts, and Razorpay or Stripe payment integrations.',
    deliverables: ['Custom product catalog & filters', 'Streamlined cart & checkout UX', 'Payment gateway & order alerts', 'Product SEO & analytics tracking'],
    serviceSlug: 'web-development',
    projectSlugs: ['hush-bags', 'slick-art-tools', 'kaizoku', 'wegrow'],
  },
  {
    slug: 'saas-mvp',
    name: 'SaaS & MVP',
    index: '03',
    stage: 'Startups',
    headline: 'Go from product idea to live, investor-ready MVP cleanly.',
    summary:
      'Lean scoping, sharp UI/UX prototypes, full-stack React & Node architecture, and scalable deployment foundations so you validate fast without rewriting later.',
    deliverables: ['Product discovery & UX prototype', 'Auth, dashboards & core APIs', 'Cloud deployment & CI/CD setup', 'Telemetry & launch analytics'],
    serviceSlug: 'app-development',
    projectSlugs: ['kyat-dashboard', 'serch'],
  },
  {
    slug: 'crm-erp',
    name: 'CRM / ERP',
    index: '04',
    stage: 'Growing Businesses',
    headline: 'One connected operating layer for sales, delivery, and reporting.',
    summary:
      'Unify fragmented spreadsheets, customer records, pipeline stages, and executive reporting into structured internal portals tailored to how your team operates.',
    deliverables: ['Custom internal & client portals', 'Pipeline & workflow tracking', 'Cross-system API synchronization', 'Role-based KPI dashboards'],
    serviceSlug: 'crm-erp-solutions',
    projectSlugs: ['kyat-dashboard', 'waypoint-logistics', 'jeri-corporate'],
  },
  {
    slug: 'business-automation',
    name: 'Business Automation',
    index: '05',
    stage: 'Small & Growing Businesses',
    headline: 'Eliminate repetitive manual work across every department.',
    summary:
      'Connect forms, CRMs, WhatsApp, Discord, email, and spreadsheets into dependable automated workflows that respond instantly and cut operational errors.',
    deliverables: ['Workflow bottleneck audit', 'Automated lead routing & alerts', 'Onboarding & invoice triggers', 'Monitoring & handover docs'],
    serviceSlug: 'business-automation',
    projectSlugs: ['waypoint-logistics', 'jeri-corporate'],
  },
  {
    slug: 'ai-solutions',
    name: 'AI Solutions',
    index: '06',
    stage: 'Growing Businesses & Enterprises',
    headline: 'Practical AI assistants grounded in your verified business data.',
    summary:
      'Deploy context-aware support assistants, knowledge retrieval systems, and smart triage pipelines with privacy guardrails and clear human handoffs.',
    deliverables: ['AI feasibility & data guardrails', 'Verified knowledge-base assistant', 'Smart extraction & triage flows', 'Evaluation & usage monitoring'],
    serviceSlug: 'ai-solutions',
    projectSlugs: ['serch', 'kyat-dashboard'],
  },
  {
    slug: 'digital-transformation',
    name: 'Digital Transformation',
    index: '07',
    stage: 'Growing Businesses & Enterprises',
    headline: 'Modernize legacy workflows, systems, and customer journeys.',
    summary:
      'Audit disconnected platforms, consolidate design and engineering standards, and roll out phased modernization that brings immediate team efficiency.',
    deliverables: ['Systems & UX modernization audit', 'Unified brand & UI design system', 'Legacy rebuild & data migration', 'Security & performance hardening'],
    serviceSlug: 'enterprise-technology',
    projectSlugs: ['jeri-corporate', 'waypoint-logistics', 'velocity-auto'],
  },
  {
    slug: 'enterprise-solutions',
    name: 'Enterprise Solutions',
    index: '08',
    stage: 'Enterprises',
    headline: 'Durable architecture, cloud, and security for scale-critical teams.',
    summary:
      'Dedicated multi-disciplinary engineering covering complex integrations, cloud infrastructure, data engineering, OWASP security audits, and long-term support.',
    deliverables: ['Multi-system integration architecture', 'Cloud, DevOps & backup pipelines', 'Auth, MFA & OWASP audits', 'Long-term SLA partnership'],
    serviceSlug: 'enterprise-technology',
    projectSlugs: ['kyat-dashboard', 'waypoint-logistics', 'jeri-corporate'],
  },
];

// Real Company Highlights from old mKavs Home Page screenshots!
export const HIGHLIGHTS = [
  {
    slug: 'swasth-ashraya-partnership',
    category: 'Case Studies',
    date: '2025',
    title: 'Contract signed with Swasth Ashraya',
    summary: 'Proud to be working on the development of organic micro-greens digital initiatives with Swasth Ashraya’s team.',
    image: '/images/highlights/swasth-ashraya.jpg',
    readTime: '3 min read',
    body: [
      'mKavs Global Tech has officially signed on to support Swasth Ashraya in building a strong digital foundation for their organic micro-greens initiative.',
      'Our collaboration focuses on translating real-world agricultural sustainability into a clear, approachable digital experience that educates customers and streamlines discovery.',
      'This partnership exemplifies our mission of supporting emerging, purpose-driven ventures from foundational presence through long-term digital growth.',
    ],
  },
  {
    slug: 'brand-identity-bydps',
    category: 'Case Studies',
    date: '2025',
    title: 'Brand Identity for ByDPS.com',
    summary: 'Initiation of the build-to-deployment of 5 digital projects under the mentorship of Prof. DP Sudhagar.',
    image: '/images/highlights/bydps.jpg',
    readTime: '4 min read',
    body: [
      'Under the guidance of our mentor Dr. DP Sudhagar, Dean – MBA at Garden City University, mKavs Global Tech initiated a multi-project rollout starting with the brand identity system for ByDPS.com.',
      'Across five coordinated builds, our design and engineering teams are unifying visual language, structured content architecture, and fast modern web deployment.',
      'Projects like this reinforce how academic rigor and hands-on product execution can reinforce one another.',
    ],
  },
  {
    slug: 'gan-eden-biotic-collaboration',
    category: 'Business',
    date: '2025',
    title: 'Collaboration with Gan Eden Biotic',
    summary: 'A heartfelt thank you to Sebin Cyriac, Founder, and Jitha Ajay, Co-Founder of Gan Eden Biotic, for partnering with mKavs.',
    image: '/images/highlights/gan-eden-biotic.jpg',
    readTime: '3 min read',
    body: [
      'We are pleased to announce our collaboration with Gan Eden Biotic, working alongside Founder Sebin Cyriac and Co-Founder Jitha Ajay.',
      'By aligning brand communication, digital systems, and scalable technology foundations, our goal is to support Gan Eden Biotic as they reach broader audiences with confidence.',
      'Strong client relationships built on direct communication and shared standards sit at the center of everything we build at mKavs.',
    ],
  },
];

// Insights & Thought Leadership (exact 4 Sitemap categories: Articles, Technology, Business, Case Studies)
export const INSIGHTS = [
  ...HIGHLIGHTS,
  {
    slug: 'why-we-cap-at-4-projects-per-month',
    category: 'Business',
    date: 'September 2026',
    title: 'Why we limit our studio to four projects per month',
    summary: 'Factories trade craftsmanship for volume. Here is how our deliberate monthly cap produces sharper architecture, faster communication, and cleaner launches.',
    image: '/images/brand/crimson-wave.jpg',
    readTime: '4 min read',
    body: [
      'Most digital agencies chase revenue by stacking twenty or thirty concurrent builds behind thin account managers. Quality quietly slips into recycled templates, slow feedback loops, and brittle handoffs.',
      'At mKavs Global Tech, we deliberately cap active build slots at four projects per month. Every engagement gets senior attention across architecture, brand direction, interface design, and code quality.',
      'The result isn’t just cleaner visuals — it is smarter technical decisions, transparent weekly checkpoints, and digital products that still feel sharp years after launch.',
    ],
  },
  {
    slug: 'from-vision-to-visibility-brand-system',
    category: 'Articles',
    date: 'September 2026',
    title: 'Inside the new mKavs visual system: Prussian Blue, Techno Red, and restraint',
    summary: 'Why we moved away from loud neon palettes toward high-contrast architectural typography and disciplined color usage.',
    image: '/images/brand/hero-crimson-planes.jpg',
    readTime: '5 min read',
    body: [
      'When a technology partner evolves from a web studio into a multi-disciplinary ecosystem, its identity needs to earn trust from startups and enterprise leadership alike.',
      'Our v1.0 Brand Identity anchors around Prussian Blue (#11122E) for depth and reliability, Techno Red (#D90D29) for decisive emphasis, crisp white surfaces for immediate readability, and Darker Grotesque paired with HK Grotesk.',
      'Strong contrast, controlled composition, and purposeful experimentation now guide every pixel across web, print, documents, and client portals.',
    ],
  },
  {
    slug: 'practical-ai-automation-not-hype',
    category: 'Technology',
    date: 'September 2026',
    title: 'Practical AI & workflow automation for growing teams',
    summary: 'Skip the gimmick chatbots. Three high-ROI automation patterns that immediately reclaim hours in sales, onboarding, and client support.',
    image: '/images/brand/optical-hand.jpg',
    readTime: '6 min read',
    body: [
      'The highest-return AI deployments rarely look flashy. They live quietly inside your operations: routing incoming project briefs with structured summaries, answering recurring onboarding questions from verified docs, and syncing deal status without manual data entry.',
      'Before writing a single prompt, map the exact bottleneck, define strict fallback paths to a human owner, and measure time saved or response latency reduced.',
      'When automation serves a concrete workflow with clean guardrails, teams adopt it immediately — and keep trusting it.',
    ],
  },
  {
    slug: 'security-basics-every-web-portal-needs',
    category: 'Technology',
    date: 'September 2026',
    title: 'Five non-negotiable security checks before launching a client portal',
    summary: 'From output escaping against XSS to strict role-based access control and response headers — a pragmatic pre-launch checklist.',
    image: '/images/brand/glass-card-hand.jpg',
    readTime: '5 min read',
    body: [
      'Client portals hold consultation notes, project assets, and billing context. Treating security as an afterthought puts both customer trust and company reputation at risk.',
      'Our pre-launch baseline enforces five essentials: strict output encoding against XSS, server-side RBAC on every API route, short-lived session rotation with MFA options, rate limiting on authentication endpoints, and hardened CSP/HSTS HTTP headers.',
      'Security shouldn’t slow shipping down — when built cleanly into the component and API layer from day one, it becomes an invisible competitive advantage.',
    ],
  },
];

// Testimonials (anchored directly on verified old site testimonial + concise placeholder-free entries)
export const TESTIMONIALS = [
  {
    quote:
      'What I loved most was their communication. They kept us in the loop the entire time and the final product is top notch. Definitely coming back for our next project.',
    author: 'Vikram Singh',
    role: 'Client — UI/UX Design Engagement',
    category: 'UI/UX DESIGN',
  },
  {
    quote:
      'True innovation isn’t just about adapting to change; it’s about leading it with purpose, vision, and a relentless commitment to excellence.',
    author: 'Dr. DP Sudhagar',
    role: 'Dean – MBA, Garden City University & mKavs Mentor',
    category: 'ADVISORY',
  },
];

// Careers (Phase 1 Draft Section 12)
export const OPEN_ROLES = [
  {
    id: 'fe-react',
    title: 'Frontend Engineer (React & Motion)',
    department: 'Engineering',
    type: 'Full-Time • Hybrid / Remote',
    level: 'Mid-Level',
    summary: 'Build responsive, accessible web applications and editorial marketing experiences with precision typography and smooth Framer Motion.',
    requirements: ['Strong React, JavaScript (ES6+), and Tailwind CSS craft', 'Eye for layout alignment, typography, and micro-interactions', 'Clean Git workflow and performance-first mindset'],
  },
  {
    id: 'ui-ux-designer',
    title: 'UI/UX & Brand Systems Designer',
    department: 'Design',
    type: 'Full-Time • Hybrid / Remote',
    level: 'Mid-Level',
    summary: 'Translate business problems into clear wireframes, cohesive visual identities, and scalable Figma design systems.',
    requirements: ['Portfolio demonstrating real digital products & brand systems', 'Strong mastery of typography, contrast, and grid discipline', 'Ability to collaborate closely with frontend engineers'],
  },
  {
    id: 'fs-node',
    title: 'Full-Stack Developer (Node.js & APIs)',
    department: 'Engineering',
    type: 'Full-Time • Hybrid / Remote',
    level: 'Mid-Level',
    summary: 'Architect secure REST APIs, client portals, CRM integrations, and database schemas supporting scalable web systems.',
    requirements: ['Hands-on Node.js, Express, and PostgreSQL / MongoDB', 'Understanding of auth flows, OWASP hygiene, and webhooks', 'Comfort owning features from schema to deployment'],
  },
  {
    id: 'growth-seo',
    title: 'Technical SEO & Growth Specialist',
    department: 'Growth',
    type: 'Part-Time / Full-Time',
    level: 'Associate / Mid',
    summary: 'Drive organic visibility, schema markup, content structure, and measurable lead-generation reporting across client sites.',
    requirements: ['Experience with Search Console, GA4, and Core Web Vitals', 'Strong B2B writing clarity focused on business outcomes', 'Data-literate approach to conversion optimization'],
  },
  {
    id: 'internship-track',
    title: 'Design & Engineering Internship Cohort',
    department: 'Internships',
    type: '3–6 Months • Mentored',
    level: 'Early Career',
    summary: 'Work directly alongside our senior directors on real client systems — zero busywork, real code reviews, and direct portfolio credit.',
    requirements: ['Demonstrated curiosity in React, UI/UX, AI workflows, or growth', 'Strong communication and eagerness to learn fast', 'Consistent attention to detail'],
  },
];

export const BUDGET_TIERS = [
  'Tier 0 – Entry Level',
  'Tier 1 – Starter',
  'Tier 2 – Growth',
  'Tier 3 – Business',
  'Tier 4 – E-Commerce',
  'Enterprise / Custom',
];

export const PROJECT_TYPES = [
  'Business Website',
  'E-Commerce Store',
  'Web / Mobile App / SaaS MVP',
  'UI/UX & Brand Identity',
  'AI Assistant / Workflow Automation',
  'CRM / ERP / Client Portal',
  'Digital Marketing & SEO',
  'Cloud / DevOps / Security',
  'Full Digital Transformation',
];
