export type Language = 'en' | 'ka'
export type ShowcaseProjectId = 'welcome-journey' | 'email-system' | 'promo-pages' | 'reactivation-flow'

// Keep page copy in one typed place so both languages stay structurally aligned.
export const translations = {
  en: {
    nav: { about: 'About', showcase: 'Showcase', experience: 'Experience', education: 'Education', skills: 'Skills', contact: 'Contact', soundOn: 'Turn sound off', soundOff: 'Turn sound on' },
    hero: { eyebrow: 'CRM SPECIALIST · TBILISI, GEORGIA', title: 'Building relationships,\none thoughtful moment at a time.', description: 'I help brands turn customer understanding into meaningful experiences and lasting loyalty.', cta: 'Explore my work', contact: 'Let’s connect', note: 'Thoughtful strategy. Human connection.' },
    showcase: {
      label: 'SELECTED WORK', title: 'CRM in practice', description: 'Practical CRM and iGaming projects shaped by customer journeys, campaign craft, and clear operations.',
      seeMore: 'See more', close: 'Close case study', caseStudy: 'CASE STUDY', whatIDid: 'What I did', tools: 'Tools',
      projects: [
        { id: 'welcome-journey', title: 'Multi-Brand Welcome & Onboarding Journey (Symplify)', summary: 'Automated player onboarding flow from registration to first deposit across two casino brands.', whatIDid: 'Built journey logic and conditional branches (deposited vs. no deposit) in Symplify, structured timing and multi-channel touchpoints, and ran QA checks before launch.', tools: ['Symplify', 'HTML/CSS', 'Lifecycle Logic', 'QA Checklist'] },
        { id: 'email-system', title: 'Responsive iGaming Promotional Email System (Brevo)', summary: 'Mobile-first HTML email templates and multi-brand campaign execution across 20,000+ active contacts.', whatIDid: 'Coded and tested responsive HTML/CSS email templates for desktop and mobile clients, added dynamic personalization fields, and executed campaigns in Brevo with link/deliverability QA.', tools: ['Brevo', 'HTML5', 'CSS3', 'Figma', 'Email QA'] },
        { id: 'promo-pages', title: 'Promotional Landing Pages & Bonus Hub Management (CMS)', summary: 'Fast publishing and visual upkeep of promotional pages, bonus templates, and game placements.', whatIDid: 'Translated Figma layouts into WordPress and custom internal CMS pages, structured bonus terms and game/banner slots, and applied CSS fixes for responsive layout consistency.', tools: ['WordPress', 'Custom CMS', 'CSS/SCSS', 'Figma'] },
        { id: 'reactivation-flow', title: 'Player Reactivation & Churn Prevention Flow (Lifecycle Concept)', summary: 'Structured reactivation sequence for dormant players based on inactivity windows and behavioral signals.', whatIDid: 'Mapped inactivity stages (e.g., 7d, 14d, 30d), defined tailored offer/message angles grounded in player support & verification insights, and outlined an A/B testing plan.', tools: ['Retention Logic', 'Segmentation', 'A/B Testing', 'CRM Strategy'] },
      ],
    },
    experience: {
      label: 'EXPERIENCE', title: 'Where strategy meets execution', description: 'Building customer relationships through thoughtful campaigns, useful technology, and careful craft.',
      items: [
        { id: 'smart-software', role: 'Online Marketer / CRM Specialist', company: 'LTD. SMART SOFTWARE', period: 'Jul 2020 – Present', location: 'Tbilisi, Georgia', bullets: [
          'Execute email campaigns in Brevo and build automated player journeys in Symplify across two online casino brands, reaching 20,000+ combined active contacts.',
          'Manage promotional pages, bonus templates, banners, sliders, game placements, and URL routing across WordPress and custom internal CMS platforms.',
          'Design, code, test, and troubleshoot responsive HTML email templates and visual assets using HTML, CSS, JavaScript, and Figma.',
        ] },
        { id: 'acended', role: 'Front-End Developer & Template Specialist', company: 'ACENDED', period: 'Nov 2021 – Aug 2022', location: 'Tbilisi, Georgia', bullets: [
          'Developed responsive web layouts and custom HTML email templates, tested across devices and email clients.',
          'Refactored legacy front-end code in HTML, CSS, and JavaScript to improve loading speed and visual consistency.',
          'Supported teammates with front-end code reviews and quality assurance (QA) checks.',
        ] },
      ],
    },
    education: {
      label: 'EDUCATION & CERTIFICATIONS', title: 'Learning that keeps me curious', description: 'A foundation in economics, paired with practical training in digital marketing and front-end development.',
      items: [
        { id: '10x-academy', institution: '10x Academy', period: '2025–2026', qualification: 'Diploma in Front-End Development', topics: ['HTML5', 'CSS3', 'SCSS', 'JavaScript', 'Git workflows', 'Tailwind CSS', 'React.js', 'TypeScript', 'AI workflows'] },
        { id: 'digital-marketing', institution: 'Academy of Digital Industries', period: '2025', qualification: 'Digital Marketing Certification', topics: ['SMM', 'Google Ads', 'Meta Business Suite', 'Email & SMS Marketing'] },
        { id: 'wordpress-ecommerce', institution: 'Academy of Digital Industries', period: '2023', qualification: 'WordPress & E-commerce Development', topics: ['Site administration', 'Themes', 'Plugins', 'Content publishing'] },
        { id: 'women-in-tech', institution: 'BTU & Liberty Bank ("Women in Tech")', period: '2021', qualification: 'Front-End Development Program', topics: ['Core web standards', 'HTML/CSS', 'Responsive web layouts'] },
        { id: 'tsu-economics', institution: 'Ivane Javakhishvili Tbilisi State University (TSU)', period: '2015–2022', qualification: "Bachelor's Degree in Economics (B.A.)", topics: ['Microeconomics', 'Quantitative analysis', 'Statistics', 'Business data evaluation'] },
      ],
    },
    // Keep category details beside each bilingual skill list for easy review.
    skills: {
      label: 'MY TOOLKIT', title: 'Skills with a customer-first focus', description: 'A practical mix of CRM delivery, technical fluency, and thoughtful collaboration.',
      showMore: 'Show more', showLess: 'Show less',
      crm: {
        title: 'CRM Skills', handsOnTitle: 'Hands-on', upskillingTitle: 'Upskilling',
        handsOn: ['Brevo Campaign Execution', 'Symplify Player Journeys', 'Responsive Email Production', 'WordPress & Custom CMS', 'Promo & Bonus Pages', 'Multi-Brand Operations (20k+ Contacts)', 'Email QA & Deliverability Checks'],
        upskilling: ['CRM Strategy & Lifecycle Flows', 'Retention & Reactivation Logic', 'KPI & Campaign Analytics', 'Smartico (Theoretical)', 'Customer.io (Learning)'],
        details: { title: 'Daily delivery and active learning', body: 'My hands-on work covers Brevo campaigns, Symplify player journeys, responsive emails, and promotional and bonus pages in WordPress and custom CMS platforms across 20k+ contacts. Alongside daily execution, I am actively building my knowledge of CRM strategy, retention and reactivation logic, KPIs, Smartico, and Customer.io.' },
      },
      tech: {
        title: 'Tech Skills', items: ['HTML5', 'CSS3 & SCSS', 'JavaScript', 'React & TypeScript', 'Figma', 'WordPress / CMS', 'AI Workflows (Claude / Gemini / Codex)'],
        details: { title: 'How Tech Skills Improve My CRM Workflow', body: 'Understanding HTML/CSS, Figma, CMS tools, and AI workflows helps me catch template issues during QA, make small visual fixes quickly, and hand work off smoothly across teams. My main focus remains CRM execution and growth.' },
      },
      soft: { title: 'Soft Skills', items: ['Attention to Detail & QA', 'Cross-Team Collaboration', 'Adaptability & Self-Learning', 'Clear Player Communication'], details: { title: 'How I work with people', body: 'I bring care to detail-oriented QA, coordinate smoothly with teammates, and keep learning independently as tools and needs change. I also aim for clear, considerate communication with players.' } },
    },
    contact: { label: 'A GOOD PLACE TO START', title: 'Let’s make something meaningful.', description: 'Have a project in mind, or simply want to say hello? I’d love to hear from you.', cta: 'Say hello' },
  },
  ka: {
    nav: { about: 'ჩემ შესახებ', showcase: 'ნამუშევრები', experience: 'გამოცდილება', education: 'განათლება', skills: 'უნარები', contact: 'კონტაქტი', soundOn: 'ხმის გამორთვა', soundOff: 'ხმის ჩართვა' },
    hero: { eyebrow: 'CRM სპეციალისტი · თბილისი, საქართველო', title: 'ურთიერთობები,\nერთი გააზრებული მომენტი ერთ ჯერზე.', description: 'ვეხმარები ბრენდებს, მომხმარებლის უკეთ გაგება მნიშვნელოვან გამოცდილებად და ხანგრძლივ ერთგულებად აქციონ.', cta: 'ჩემი ნამუშევრები', contact: 'დავუკავშირდეთ', note: 'გააზრებული სტრატეგია. ადამიანური კავშირი.' },
    showcase: {
      label: 'რჩეული ნამუშევრები', title: 'CRM პრაქტიკაში', description: 'პრაქტიკული CRM და iGaming პროექტები მომხმარებლის გზებზე, კამპანიების ხარისხსა და გამართულ ოპერაციებზე.',
      seeMore: 'ვრცლად', close: 'ქეისის დახურვა', caseStudy: 'ქეისი', whatIDid: 'ჩემი წვლილი', tools: 'ინსტრუმენტები',
      projects: [
        { id: 'welcome-journey', title: 'მრავალბრენდიანი მისალმებისა და ონბორდინგის ჯერნი (Symplify)', summary: 'მოთამაშის ავტომატიზებული ონბორდინგის გზა რეგისტრაციიდან პირველ დეპოზიტამდე ორი კაზინოს ბრენდისთვის.', whatIDid: 'ავაწყვე ჯერნის ლოგიკა და პირობითი განშტოებები (დეპოზიტი / უდეპოზიტოდ) Symplify-ში, გავწერე თაიმინგი და არხები და გავატარე QA გაშვებამდე.', tools: ['Symplify', 'HTML/CSS', 'Lifecycle Logic', 'QA Checklist'] },
        { id: 'email-system', title: 'რესპონსიული iGaming სარეკლამო იმეილ სისტემა (Brevo)', summary: 'მობილურზე მორგებული HTML იმეილ შაბლონები და მრავალბრენდიანი კამპანიები 20,000-ზე მეტი აქტიური კონტაქტისთვის.', whatIDid: 'ავაწყვე და გავტესტე რესპონსიული HTML/CSS იმეილ შაბლონები დესკტოპისა და მობილურისთვის, ჩავსვი დინამიკური ველები და გავუშვი კამპანიები Brevo-ში QA შემოწმებით.', tools: ['Brevo', 'HTML5', 'CSS3', 'Figma', 'Email QA'] },
        { id: 'promo-pages', title: 'სარეკლამო გვერდები და ბონუსების ჰაბის მართვა (CMS)', summary: 'სარეკლამო გვერდების, ბონუსის შაბლონებისა და თამაშების განთავსების სწრაფი გამოქვეყნება და ვიზუალური განახლება.', whatIDid: 'Figma-ს დიზაინის მიხედვით ავაწყვე გვერდები WordPress-სა და შიდა CMS-ში, დავასტრუქტურირე ბონუს პირობები და ბანერ/თამაშების ბლოკები და გავასწორე CSS დეტალები.', tools: ['WordPress', 'Custom CMS', 'CSS/SCSS', 'Figma'] },
        { id: 'reactivation-flow', title: 'პასიური მოთამაშეების დაბრუნება და გადინების პრევენცია (Lifecycle კონცეფცია)', summary: 'პასიური მოთამაშეებისთვის დაბრუნების თანმიმდევრობა უმოქმედობის პერიოდებისა და ქცევითი სიგნალების მიხედვით.', whatIDid: 'განვსაზღვრე პასიურობის ეტაპები (7, 14, 30 დღე), შევქმენი შეთავაზებისა და მესიჯინგის სტრუქტურა საფორთის/ვერიფიკაციის გამოცდილებაზე დაყრდნობით და ჩამოვაყალიბე A/B ტესტირების გეგმა.', tools: ['Retention Logic', 'Segmentation', 'A/B Testing', 'CRM Strategy'] },
      ],
    },
    experience: {
      label: 'გამოცდილება', title: 'სტრატეგია და განხორციელება', description: 'მომხმარებელთან ურთიერთობების შექმნა გააზრებული კამპანიებით, სასარგებლო ტექნოლოგიებითა და ყურადღებიანი მიდგომით.',
      items: [
        { id: 'smart-software', role: 'ონლაინ მარკეტერი / CRM სპეციალისტი', company: 'შპს SMART SOFTWARE', period: 'ივლისი 2020 – დღემდე', location: 'თბილისი, საქართველო', bullets: [
          'ვგეგმავ და ვუშვებ ელფოსტის კამპანიებს Brevo-ში, ხოლო Symplify-ში ვქმნი მოთამაშეთა ავტომატიზებულ გზებს ორი ონლაინ კაზინოს ბრენდისთვის — ჯამში 20,000-ზე მეტი აქტიური კონტაქტისთვის.',
          'ვმართავ სარეკლამო გვერდებს, ბონუსის შაბლონებს, ბანერებს, სლაიდერებს, თამაშების განთავსებასა და URL მისამართების გადამისამართებას WordPress-სა და შიდა CMS პლატფორმებზე.',
          'HTML, CSS, JavaScript-სა და Figma-ს გამოყენებით ვქმნი, ვტესტავ და ვასწორებ სხვადასხვა ეკრანზე მორგებულ HTML ელფოსტის შაბლონებსა და ვიზუალურ მასალებს.',
        ] },
        { id: 'acended', role: 'Front-End დეველოპერი და შაბლონების სპეციალისტი', company: 'ACENDED', period: 'ნოემბერი 2021 – აგვისტო 2022', location: 'თბილისი, საქართველო', bullets: [
          'ვქმნიდი სხვადასხვა ეკრანზე მორგებულ ვებგვერდის განლაგებებსა და HTML ელფოსტის შაბლონებს და ვამოწმებდი მათ მოწყობილობებსა და ელფოსტის პროგრამებში.',
          'HTML, CSS და JavaScript-ის ძველ კოდს ვაახლებდი გვერდების ჩატვირთვის სისწრაფისა და ვიზუალური თანმიმდევრულობის გასაუმჯობესებლად.',
          'ვეხმარებოდი გუნდს front-end კოდის განხილვასა და ხარისხის უზრუნველყოფის (QA) შემოწმებებში.',
        ] },
      ],
    },
    education: {
      label: 'განათლება და სერტიფიკატები', title: 'სწავლა, რომელიც ცნობისმოყვარეობას მიძლიერებს', description: 'ეკონომიკის აკადემიური საფუძველი და პრაქტიკული სწავლება ციფრულ მარკეტინგსა და front-end დეველოპმენტში.',
      items: [
        { id: '10x-academy', institution: '10x Academy', period: '2025–2026', qualification: 'ფრონტ-ენდ დეველოპმენტის დიპლომი', topics: ['HTML5', 'CSS3', 'SCSS', 'JavaScript', 'Git workflow-ები', 'Tailwind CSS', 'React.js', 'TypeScript', 'AI workflow-ები'] },
        { id: 'digital-marketing', institution: 'Academy of Digital Industries', period: '2025', qualification: 'ციფრული მარკეტინგის სერტიფიკატი', topics: ['სოციალური მედიის მარკეტინგი (SMM)', 'Google Ads', 'Meta Business Suite', 'ელფოსტისა და SMS მარკეტინგი'] },
        { id: 'wordpress-ecommerce', institution: 'Academy of Digital Industries', period: '2023', qualification: 'WordPress და ელ-კომერციის დეველოპმენტი', topics: ['საიტის ადმინისტრირება', 'თემები', 'პლაგინები', 'კონტენტის გამოქვეყნება'] },
        { id: 'women-in-tech', institution: 'BTU & Liberty Bank ("Women in Tech")', period: '2021', qualification: 'ფრონტ-ენდ დეველოპმენტის პროგრამა', topics: ['ვებ სტანდარტების საფუძვლები', 'HTML/CSS', 'ადაპტური ვებგვერდის განლაგება'] },
        { id: 'tsu-economics', institution: 'Ivane Javakhishvili Tbilisi State University (TSU)', period: '2015–2022', qualification: 'ბაკალავრის ხარისხი ეკონომიკაში', topics: ['მიკროეკონომიკა', 'რაოდენობრივი ანალიზი', 'სტატისტიკა', 'ბიზნეს მონაცემების შეფასება'] },
      ],
    },
    // Georgian skill details mirror the English CRM, tech, and soft-skill groups.
    skills: {
      label: 'ჩემი უნარები', title: 'უნარები მომხმარებელზე ორიენტირებული მიდგომით', description: 'CRM ოპერაციების, ტექნიკური ცოდნისა და გააზრებული თანამშრომლობის პრაქტიკული კომბინაცია.',
      showMore: 'მეტის ნახვა', showLess: 'ნაკლების ნახვა',
      crm: {
        title: 'CRM უნარები', handsOnTitle: 'პრაქტიკული გამოცდილება', upskillingTitle: 'სწავლის პროცესში',
        handsOn: ['Brevo-ში კამპანიების გაშვება', 'Symplify-ის მოთამაშის ჯერნები', 'რესპონსიული იმეილების აწყობა', 'WordPress & Custom CMS', 'პრომო და ბონუს გვერდები', 'მულტი-ბრენდ ოპერაციები (20k+ კონტაქტი)', 'იმეილ QA და დევერლიბილითი'],
        upskilling: ['CRM სტრატეგია და ლაიფსაიქლი', 'რეთენშენის და რეაქტივაციის ლოგიკა', 'KPI და კამპანიების ანალიტიკა', 'Smartico (თეორიული)', 'Customer.io (შესწავლაში)'],
        details: { title: 'ყოველდღიური სამუშაო და აქტიური სწავლა', body: 'ჩემი პრაქტიკული სამუშაო მოიცავს Brevo კამპანიებს, Symplify-ში მოთამაშეთა გზებს, რესპონსიულ იმეილებს და WordPress-სა თუ შიდა CMS პლატფორმებზე პრომო და ბონუს გვერდებს 20k-ზე მეტი კონტაქტისთვის. ყოველდღიური სამუშაოს პარალელურად აქტიურად ვსწავლობ CRM სტრატეგიას, რეთენშენისა და რეაქტივაციის ლოგიკას, KPI-ებს, Smartico-სა და Customer.io-ს.' },
      },
      tech: {
        title: 'ტექნიკური უნარები', items: ['HTML5', 'CSS3 & SCSS', 'JavaScript', 'React & TypeScript', 'Figma', 'WordPress / CMS', 'AI ვორქფლოუები (Claude / Gemini / Codex)'],
        details: { title: 'როგორ აუმჯობესებს ტექნიკური უნარები ჩემს CRM პროცესს', body: 'HTML/CSS-ის, Figma-ს, CMS-ისა და AI ხელსაწყოების ცოდნა მეხმარება შაბლონების QA პროცესში ხარვეზები დროულად შევამჩნიო, მცირე ვიზუალური შესწორებები სწრაფად გავაკეთო და გუნდებს შორის სამუშაო მარტივად გადავაბარო. ჩემი მთავარი მიმართულება CRM ოპერაციები და განვითარებაა.' },
      },
      soft: { title: 'პიროვნული უნარები', items: ['დეტალებზე ორიენტაცია და QA', 'გუნდური თანამშრომლობა', 'ადაპტაცია და თვითსწავლება', 'მკაფიო კომუნიკაცია'], details: { title: 'თანამშრომლობის მიდგომა', body: 'ყურადღებით ვამოწმებ დეტალებს და QA-ს, მარტივად ვთანამშრომლობ გუნდთან და საჭიროებებისა და ხელსაწყოების ცვლილებას დამოუკიდებელი სწავლით ვერგები. მოთამაშეებთან კომუნიკაციისას მკაფიო და ყურადღებიანი მიდგომა მაქვს.' } },
    },
    contact: { label: 'დასაწყისისთვის', title: 'შევქმნათ რაიმე მნიშვნელოვანი.', description: 'გაქვთ იდეა ან უბრალოდ მოკითხვა გინდათ? სიამოვნებით მოგისმენთ.', cta: 'მომწერეთ' },
  },
} satisfies Record<Language, TranslationCopy>

type TranslationCopy = {
  nav: Record<'about' | 'showcase' | 'experience' | 'education' | 'skills' | 'contact' | 'soundOn' | 'soundOff', string>
  hero: { eyebrow: string; title: string; description: string; cta: string; contact: string; note: string }
  showcase: { label: string; title: string; description: string; seeMore: string; close: string; caseStudy: string; whatIDid: string; tools: string; projects: { id: ShowcaseProjectId; title: string; summary: string; whatIDid: string; tools: string[] }[] }
  experience: { label: string; title: string; description: string; items: { id: string; role: string; company: string; period: string; location: string; bullets: string[] }[] }
  education: { label: string; title: string; description: string; items: { id: string; institution: string; period: string; qualification: string; topics: string[] }[] }
  skills: {
    label: string; title: string; description: string; showMore: string; showLess: string
    crm: { title: string; handsOnTitle: string; upskillingTitle: string; handsOn: string[]; upskilling: string[]; details: { title: string; body: string } }
    tech: { title: string; items: string[]; details: { title: string; body: string } }
    soft: { title: string; items: string[]; details: { title: string; body: string } }
  }
  contact: { label: string; title: string; description: string; cta: string }
}
