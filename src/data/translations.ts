export type ShowcaseProjectId = 'welcome-journey' | 'email-system' | 'promo-pages' | 'reactivation-flow'

type TranslationCopy = {
  nav: Record<'hero' | 'showcase' | 'experience' | 'education' | 'skills' | 'beyondWork' | 'contact' | 'soundOn' | 'soundOff', string>
  hero: { eyebrow: string; title: string; subheadline: string; highlights: string[]; cta: string; contact: string }
  showcase: { label: string; title: string; description: string; seeMore: string; close: string; caseStudy: string; whatIDid: string; tools: string; projects: { id: ShowcaseProjectId; title: string; summary: string; whatIDid: string[]; tools: string[] }[] }
  experience: { label: string; title: string; description: string; items: { id: string; role: string; company: string; period: string; location: string; bullets: string[] }[] }
  education: { label: string; title: string; description: string; summaryLabel: string; relevanceLabel: string; items: { id: string; institution: string; period: string; qualification: string; summary: string; crmRelevance: string }[] }
  skills: {
    label: string; title: string; description: string; showMore: string; showLess: string
    crm: { title: string; core: string[]; extra: string[]; details: { title: string; body: string } }
    tech: { title: string; core: string[]; extra: string[]; details: { title: string; body: string } }
    soft: { title: string; core: string[]; extra: string[]; details: { title: string; body: string } }
  }
  contact: {
    label: string; title: string; description: string; emailLabel: string; copy: string; copied: string; copyUnavailable: string
    linkedin: string; github: string; availabilityTitle: string; availability: string
    formTitle: string; nameLabel: string; namePlaceholder: string; emailFieldLabel: string; emailPlaceholder: string
    messageLabel: string; messagePlaceholder: string; submit: string; submitConfirmation: string; validationMessage: string
  }
}

// Keep all interface copy in one English-only typed dictionary.
export const translations = {
  nav: { hero: 'Home', showcase: 'Showcase', experience: 'Experience', education: 'Education', skills: 'Skills', beyondWork: 'Beyond Work', contact: 'Contact', soundOn: 'Turn sound off', soundOff: 'Turn sound on' },
  hero: {
    eyebrow: 'iGaming CRM & Lifecycle Execution Specialist',
    title: 'Lifecycle campaigns, player journeys & fast CRM execution.',
    subheadline: 'Hands-on CRM campaign delivery (Brevo), automated player flows (Symplify), responsive HTML emails, and CMS promo management across multi-brand iGaming operations—paired with ongoing growth in retention logic and CRM analytics.',
    highlights: ['20k+ Active Contacts', 'Brevo & Symplify', 'HTML, CSS & CMS'],
    cta: 'Explore Selected Work', contact: 'Get in Touch',
  },
  showcase: {
    label: 'SELECTED WORK', title: 'CRM in practice', description: 'Practical CRM and iGaming projects shaped by customer journeys, campaign craft, and clear operations.',
    seeMore: 'See more', close: 'Close case study', caseStudy: 'CASE STUDY', whatIDid: 'What I did', tools: 'Tools',
    // Project records separate the short card copy from modal-ready deliverables and tool lists.
    projects: [
      { id: 'welcome-journey', title: 'Multi-Brand Welcome & Onboarding Journey (Symplify)', summary: 'Automated player onboarding journey from registration to first deposit across a growing multi-brand iGaming portfolio.', whatIDid: [
        'Built automated flow logic and conditional branches (deposited vs. no deposit) in Symplify across multiple casino brands.',
        'Configured step delays, lifecycle touchpoints, and brand-adaptable variations.',
        'Ran pre-launch QA checks across triggers, links, and template rendering.',
      ], tools: ['Symplify', 'Multi-Brand Flows', 'HTML/CSS', 'QA Checklist'] },
      { id: 'email-system', title: 'Responsive iGaming Promotional Email System (Brevo)', summary: 'Mobile-first HTML email templates and scalable multi-brand campaign execution across 20,000+ active contacts.', whatIDid: [
        'Coded and tested responsive HTML5/CSS3 email templates adapted for multiple brand identities across desktop and mobile clients.',
        'Set up dynamic personalization fields and segmented sends in Brevo.',
        'Checked links, dynamic tags, visual assets, and deliverability readiness before launch.',
      ], tools: ['Brevo', 'HTML5', 'CSS3', 'Figma', 'Email QA'] },
      { id: 'promo-pages', title: 'Promotional Landing Pages & Bonus Hub Management (CMS)', summary: 'Fast publishing and visual upkeep of multi-brand promo pages, bonus templates, banners, and game placements.', whatIDid: [
        'Translated Figma layouts into live promotional pages and bonus templates across WordPress and custom internal CMS platforms.',
        'Managed brand-specific banners, sliders, game placements, terms blocks, and URL routing.',
        'Applied CSS/SCSS refinements so layouts stay consistent across desktop and mobile.',
      ], tools: ['WordPress', 'Custom CMS', 'CSS/SCSS', 'Figma'] },
      { id: 'reactivation-flow', title: 'Player Reactivation & Churn Prevention Flow (Retention Concept)', summary: 'Structured reactivation sequence for dormant players based on inactivity windows and behavioral signals.', whatIDid: [
        'Mapped inactivity windows (7d, 14d, 30d) and progressive re-engagement steps.',
        'Shaped clear offer and message structures informed by support and verification experience.',
        'Outlined an A/B testing plan for subject lines, timing, and incentives.',
      ], tools: ['Retention Logic', 'Segmentation', 'A/B Testing', 'CRM Strategy'] },
    ],
  },
  experience: {
    label: 'EXPERIENCE', title: 'iGaming CRM, email & front-end delivery', description: 'An expanding multi-brand CRM role supported by hands-on campaign, CMS, and responsive front-end work.',
    // Keep role metadata and accomplishment bullets structured for the responsive experience timeline.
    items: [
      { id: 'smart-software', role: 'Online Marketer / CRM Specialist', company: 'LTD. SMART SOFTWARE', period: 'Jul 2020 – Present', location: 'Tbilisi, Georgia', bullets: [
        'Execute and optimize multi-channel email and SMS CRM campaigns (Brevo) and automated player journeys (Symplify) across an expanding multi-brand iGaming portfolio (20,000+ active contacts).',
        'Build, test, and maintain responsive HTML5/CSS3 email templates and visual assets using HTML, CSS, JavaScript, and Figma.',
        'Manage promotional pages, bonus templates, banners, sliders, game placements, and URL routing across WordPress and custom internal CMS platforms.',
        'Track campaign performance metrics (open rate, CTR, deliverability) and run pre-launch QA checks.',
      ] },
      { id: 'acended', role: 'Front-End Developer & Template Specialist', company: 'ACENDED', period: 'Nov 2021 – Aug 2022', location: 'Tbilisi, Georgia', bullets: [
        'Developed responsive web layouts and custom HTML email templates, tested across devices and email clients.',
        'Refactored legacy front-end code (HTML, CSS, JavaScript) to improve loading performance and layout consistency.',
        'Assisted teammates with front-end code reviews and quality assurance (QA) checks.',
      ] },
    ],
  },
  education: {
    // Pair each program summary with its practical relevance to CRM delivery.
    label: 'EDUCATION & PRACTICAL TRAINING', title: 'A strong foundation for CRM execution', description: 'Formal economics study alongside hands-on training in front-end development, digital marketing, and CMS work.', summaryLabel: 'Program summary', relevanceLabel: 'CRM relevance',
    items: [
      { id: '10x-academy', institution: '10x Academy', period: '2025–2026', qualification: 'Diploma in Front-End Development', summary: 'Practical training in HTML5, CSS3, SCSS, JavaScript, Git workflows, Tailwind CSS, React.js, TypeScript, and AI-assisted development workflows.', crmRelevance: 'Strengthens technical fluency for responsive email templates, landing page layout checks, and faster collaboration with development and design teams.' },
      { id: 'digital-marketing', institution: 'Academy of Digital Industries', period: '2025', qualification: 'Digital Marketing Certification', summary: 'Hands-on coursework covering SMM, Google Ads, Meta Business Suite, Email Marketing, and SMS Marketing campaigns.', crmRelevance: 'Reinforces multi-channel messaging structure, campaign planning, and audience-focused communication.' },
      { id: 'wordpress-ecommerce', institution: 'Academy of Digital Industries', period: '2023', qualification: 'WordPress & E-commerce Development', summary: 'Practical training in WordPress administration, theme management, plugin setup, and content publishing.', crmRelevance: 'Supports fast publishing and visual upkeep of promotional pages, bonus hubs, and content blocks in CMS environments.' },
      { id: 'women-in-tech', institution: 'BTU & Liberty Bank', period: '2021', qualification: 'Front-End Development ("Women in Tech" Program)', summary: 'Intensive program focused on core web standards, HTML/CSS fundamentals, and responsive web layouts.', crmRelevance: 'Builds early discipline in responsive structure and cross-screen visual consistency.' },
      { id: 'tsu-economics', institution: 'Ivane Javakhishvili Tbilisi State University (TSU)', period: '2015–2022', qualification: "Bachelor's Degree in Economics (B.A.)", summary: 'Academic foundation in microeconomics, quantitative analysis, statistics, and business data evaluation.', crmRelevance: 'Supports structured thinking around player behavior, lifecycle metrics, and retention and churn concepts.' },
    ],
  },
  // Keep the three English skill categories and their dropdown context together.
  skills: {
    label: 'MY TOOLKIT', title: 'Skills with a customer-first focus', description: 'A practical mix of CRM delivery, technical fluency, and thoughtful collaboration.',
    showMore: 'Show more', showLess: 'Show less',
    crm: {
      title: 'CRM Skills',
      core: ['Brevo Campaigns', 'Symplify Journeys', 'Responsive Emails', 'WordPress & CMS', 'Multi-Brand CRM (20k+)'],
      extra: ['Promo & Bonus Pages', 'Email QA & Deliverability', 'Lifecycle & Retention Logic', 'CRM KPIs & Analytics', 'Smartico & Customer.io (Learning)'],
      details: { title: 'Hands-on execution and active learning', body: 'I execute Brevo campaigns, Symplify journeys, responsive emails, and CMS work across a growing multi-brand portfolio. I am actively building my knowledge of retention logic, lifecycle metrics, and platforms including Smartico and Customer.io.' },
    },
    tech: {
      title: 'Tech Skills',
      core: ['HTML5 & CSS3/SCSS', 'JavaScript', 'React & TypeScript', 'Figma', 'WordPress / CMS'],
      extra: ['AI Workflows (Claude / Gemini / Codex)'],
      details: { title: 'How Tech Skills Improve My CRM Workflow', body: 'Knowing HTML/CSS, layout structure, Figma, CMS tools, and AI workflows helps me spot template and promo issues early, make quick visual adjustments, and collaborate smoothly with developers and designers. CRM execution and player lifecycle work remain my primary focus.' },
    },
    soft: {
      title: 'Soft Skills', core: ['Attention to Detail & QA', 'Cross-Team Collaboration', 'Adaptability & Self-Learning', 'Clear Player Communication'], extra: [],
      details: { title: 'How I work with people', body: 'I focus on accurate QA, smooth cross-team handoffs, and clear player-facing messages informed by support and verification experience.' },
    },
  },
  // Keep contact actions and form feedback ready for the responsive recruiter contact panel.
  contact: {
    label: 'CONTACT', title: 'Let’s talk about CRM and lifecycle work.', description: 'For iGaming CRM and lifecycle opportunities, project conversations, or a quick introduction.',
    emailLabel: 'Email', copy: 'Copy', copied: 'Copied', copyUnavailable: 'Copy unavailable',
    linkedin: 'LinkedIn', github: 'GitHub', availabilityTitle: 'Open to iGaming CRM & lifecycle roles', availability: 'Remote or Tbilisi-based · Working in English',
    formTitle: 'Send a message', nameLabel: 'Name', namePlaceholder: 'Your name', emailFieldLabel: 'Email', emailPlaceholder: 'you@example.com',
    messageLabel: 'Message', messagePlaceholder: 'Tell me a little about the role or project...', submit: 'Prepare email',
    submitConfirmation: 'Your email app should open with your message ready. Send it there to complete delivery.',
    validationMessage: 'Please complete all fields with a valid email address.',
  },
} satisfies TranslationCopy
