export type Language = 'en' | 'ka'

// Keep page copy in one typed place so both languages stay structurally aligned.
export const translations = {
  en: {
    nav: { about: 'About', showcase: 'Showcase', experience: 'Experience', skills: 'Skills', contact: 'Contact', soundOn: 'Turn sound off', soundOff: 'Turn sound on' },
    hero: { eyebrow: 'CRM SPECIALIST · TBILISI, GEORGIA', title: 'Building relationships,\none thoughtful moment at a time.', description: 'I help brands turn customer understanding into meaningful experiences and lasting loyalty.', cta: 'Explore my work', contact: 'Let’s connect', note: 'Thoughtful strategy. Human connection.' },
    showcase: { label: 'SELECTED WORK', title: 'A little of what I do', description: 'A collection of ideas and outcomes shaped around people, insight, and intentional growth.', items: [{ number: '01', title: 'Customer journeys', text: 'Mapping the moments that make every interaction feel considered.' }, { number: '02', title: 'Loyalty experiences', text: 'Creating reasons for customers to return, engage, and feel valued.' }, { number: '03', title: 'Lifecycle campaigns', text: 'Relevant communication that reaches people at the right moment.' }] },
    experience: { label: 'THE PATH SO FAR', title: 'Experience with intention', description: 'A people-first approach across strategy, campaigns, and customer relationship management.', items: [{ role: 'CRM Specialist', company: 'Customer-led teams', period: 'Present', text: 'Building thoughtful customer experiences through segmentation, lifecycle communication, and insight.' }, { role: 'Marketing & Communications', company: 'Creative teams', period: 'Previous', text: 'Bringing brand voice, audience needs, and measurable goals together.' }] },
    skills: { label: 'WHAT I BRING', title: 'A balance of heart & insight', items: ['CRM strategy', 'Customer journeys', 'Lifecycle marketing', 'Segmentation', 'Campaign planning', 'Customer retention', 'Audience insights', 'Cross-team collaboration'] },
    contact: { label: 'A GOOD PLACE TO START', title: 'Let’s make something meaningful.', description: 'Have a project in mind, or simply want to say hello? I’d love to hear from you.', cta: 'Say hello' },
  },
  ka: {
    nav: { about: 'ჩემ შესახებ', showcase: 'ნამუშევრები', experience: 'გამოცდილება', skills: 'უნარები', contact: 'კონტაქტი', soundOn: 'ხმის გამორთვა', soundOff: 'ხმის ჩართვა' },
    hero: { eyebrow: 'CRM სპეციალისტი · თბილისი, საქართველო', title: 'ურთიერთობები,\nერთი გააზრებული მომენტი ერთ ჯერზე.', description: 'ვეხმარები ბრენდებს, მომხმარებლის უკეთ გაგება მნიშვნელოვან გამოცდილებად და ხანგრძლივ ერთგულებად აქციონ.', cta: 'ჩემი ნამუშევრები', contact: 'დავუკავშირდეთ', note: 'გააზრებული სტრატეგია. ადამიანური კავშირი.' },
    showcase: { label: 'რჩეული ნამუშევრები', title: 'რას ვაკეთებ', description: 'იდეები და შედეგები, რომლებიც ადამიანებზე, ხედვასა და გააზრებულ ზრდაზეა დაფუძნებული.', items: [{ number: '01', title: 'მომხმარებლის გზა', text: 'ის მომენტების დაგეგმვა, რომლებიც ურთიერთობას გააზრებულს ხდის.' }, { number: '02', title: 'ლოიალობის გამოცდილება', text: 'მომხმარებლის დაბრუნებისა და დაფასებულად შეგრძნებისთვის მიზეზების შექმნა.' }, { number: '03', title: 'მომხმარებლის ციკლის კამპანიები', text: 'მნიშვნელოვანი კომუნიკაცია საჭირო დროს.' }] },
    experience: { label: 'ჩემი გზა', title: 'გააზრებული გამოცდილება', description: 'ადამიანებზე ორიენტირებული მიდგომა სტრატეგიაში, კამპანიებსა და მომხმარებელთან ურთიერთობაში.', items: [{ role: 'CRM სპეციალისტი', company: 'მომხმარებელზე ორიენტირებული გუნდები', period: 'ახლანდელი', text: 'მომხმარებლის გააზრებული გამოცდილების შექმნა სეგმენტაციის, კომუნიკაციისა და ანალიტიკის მეშვეობით.' }, { role: 'მარკეტინგი და კომუნიკაცია', company: 'შემოქმედებითი გუნდები', period: 'წარსული', text: 'ბრენდის ხმის, აუდიტორიის საჭიროებებისა და გაზომვადი მიზნების დაკავშირება.' }] },
    skills: { label: 'ჩემი ძლიერი მხარეები', title: 'ინტუიციისა და ანალიტიკის ბალანსი', items: ['CRM სტრატეგია', 'მომხმარებლის გზა', 'მომხმარებლის ციკლის მარკეტინგი', 'სეგმენტაცია', 'კამპანიების დაგეგმვა', 'მომხმარებლის შენარჩუნება', 'აუდიტორიის ანალიტიკა', 'გუნდებთან თანამშრომლობა'] },
    contact: { label: 'დასაწყისისთვის', title: 'შევქმნათ რაიმე მნიშვნელოვანი.', description: 'გაქვთ იდეა ან უბრალოდ მოკითხვა გინდათ? სიამოვნებით მოგისმენთ.', cta: 'მომწერეთ' },
  },
} satisfies Record<Language, TranslationCopy>

type TranslationCopy = {
  nav: Record<'about' | 'showcase' | 'experience' | 'skills' | 'contact' | 'soundOn' | 'soundOff', string>
  hero: { eyebrow: string; title: string; description: string; cta: string; contact: string; note: string }
  showcase: { label: string; title: string; description: string; items: { number: string; title: string; text: string }[] }
  experience: { label: string; title: string; description: string; items: { role: string; company: string; period: string; text: string }[] }
  skills: { label: string; title: string; items: string[] }
  contact: { label: string; title: string; description: string; cta: string }
}
