export type Lang = 'ka' | 'en';
export const locales: Lang[] = ['ka', 'en'];
export const defaultLocale: Lang = 'ka';

const translations = {
  ka: {
    meta: {
      title: 'GoFood — რესტორნის გაყიდვების ზრდა | კორპორატიული შეკვეთები',
      description:
        'GoFood გეხმარებათ გაზარდოთ რესტორნის გაყიდვები კორპორატიული კლიენტებით. ბიზნეს შეკვეთები, B2B საკვების მიწოდება, რესტორნის განვითარება.',
      ogTitle: 'GoFood — კორპორატიული შეკვეთები რესტორნებისთვის',
    },
    nav: {
      whatWeDo: 'სერვისები',
      benefits: 'სარგებლები',
      howItWorks: 'პროცესი',
      whyUs: 'რატომ ჩვენ',
      faq: 'კითხვები',
      contact: 'დაგვიკავშირდი',
    },
    hero: {
      badge: 'B2B საკვების პლატფორმა',
      h1Line1: 'გაზარდე',
      h1Line2: 'რესტორნის გაყიდვები',
      h1Line3: 'GoFood-ის დახმარებით',
      subtitle:
        'GoFood გეხმარებათ მოიზიდოთ სტაბილური კლიენტები, გაზარდოთ შეკვეთების რაოდენობა და მიიღოთ გაზრდილი შემოსავალი.',
      ctaPrimary: 'დაგვიკავშირდი',
      ctaSecondary: 'გაიგე მეტი',
      stat1Value: '30+',
      stat1Label: 'პარტნიორი ბიზნესი',
      stat2Value: '200%',
      stat2Label: 'გაყიდვების ზრდა',
      stat3Value: '24/7',
      stat3Label: 'მხარდაჭერა',
    },
    whatWeDo: {
      badge: 'ჩვენი სერვისები',
      h2: 'რას ვაკეთებთ',
      subtitle:
        'ჩვენ ვეხმარებით რესტორნებს, კაფეებსა და სასურსათო ბიზნესებს გაზარდონ გაყიდვები კორპორატიული კლიენტებითა და შეკვეთებით.',
      cards: [
        {
          title: 'კორპორატიული კლიენტების მოზიდვა',
          description:
            'ვაკავშირებთ თქვენს ბიზნესს კომპანიებთან, რომლებიც ეძებენ საიმედო პარტნიორს თანამშრომლებისთვის.',
        },
        {
          title: 'გაყიდვების ზრდა',
          description:
            'გეხმარებით გაზარდოთ გაყიდვები კორპორატიულითა და საცალო შეკვეთებით.',
        },
        {
          title: 'შეკვეთების მართვა',
          description:
            'შეკვეთების სრულად მართვა და მენეჯმენტი.',
        },
      ],
    },
    benefits: {
      badge: 'სარგებლები',
      h2: 'რა სარგებელს მიიღებთ',
      subtitle:
        'GoFood-თან პარტნიორობა ნიშნავს სტაბილურ შემოსავალს და პროგნოზირებად ზრდას.',
      items: [
        {
          title: 'შემოსავლის ზრდა',
          description:
            'კორპორატიული კლიენტები უზრუნველყოფენ სტაბილურ და პროგნოზირებად შემოსავლებს თქვენი ბიზნესისთვის.',
        },
        {
          title: 'სტაბილური კლიენტები',
          description:
            'გრძელვადიანი პარტნიორობა — ბიზნესის სტაბილურობის საფუძველი.',
        },
        {
          title: 'საცალო შეკვეთების ზრდა',
          description:
            'საცალო შეკვეთების ზრდა ნიშნავს უფრო მაღალ შემოსავალს და მეტ მოგებას ყოველი შეკვეთიდან.',
        },
        {
          title: 'პროგნოზირებადი ზრდა',
          description:
            'ბიზნესის განვითარება სტაბილური შეკვეთების მყარ საფუძველზე.',
        },
      ],
    },
    howItWorks: {
      badge: 'პროცესი',
      h2: 'როგორ მუშაობს',
      subtitle:
        '3 მარტივი ნაბიჯი GoFood-ის სისტემაში მოსახვედრად და პარტნიორობის დასაწყებად.',
      steps: [
        {
          number: '01',
          title: 'დაგვიკავშირდით',
          description:
            'მოგვწერეთ ან დაგვირეკეთ და მოგვაწოდეთ თქვენი ბიზნესის დეტალები',
        },
        {
          number: '02',
          title: 'ინტეგრაცია',
          description:
            'გაგაცნობთ პროცესს და სწრაფად ჩაგრთავთ ჩვენს სისტემაში',
        },
        {
          number: '03',
          title: 'მიიღეთ შეკვეთები',
          description:
            'იწყებთ სტაბილური შეკვეთების მიღებას',
        },
      ],
    },
    whyUs: {
      badge: 'ჩვენი უპირატესობა',
      h2: 'რატომ GoFood',
      subtitle:
        'ჩვენი ექსპერტიზაა B2B სექტორი, გვაქვს გამოცდილება და გამართული სისტემა.',
      cta: 'დაგვიკავშირდი',
      items: [
        {
          title: 'შედეგზე ორიენტირებული',
          description:
            'ჩვენი სისტემა ორიენტირებულია რეალურ შედეგებზე.',
        },
        {
          title: 'გამართული სისტემა',
          description:
            'მეთოდები, რომლებიც მუშაობს და იძლევა შედეგებს.',
        },
        {
          title: 'მარტივი ჩართვა',
          description:
            'სწრაფი და მარტივი ონბორდინგ-პროცესი თქვენი ბიზნესის სწრაფი ჩართვისთვის.',
        },
        {
          title: 'ზრდა',
          description:
            'სისტემა, რომელიც იზრდება თქვენს ბიზნესსთან ერთად, შეუზღუდავი მასშტაბით.',
        },
      ],
    },
    faq: {
      badge: 'კითხვა-პასუხი',
      h2: 'ხშირად დასმული კითხვები',
      subtitle:
        'პასუხები ყველაზე ხშირად დასმულ კითხვებზე GoFood-ის შესახებ.',
      items: [
        {
          q: 'რა ტიპის ბიზნესებს ემსახურება GoFood?',
          a: 'GoFood ემსახურება რესტორნებს, კაფეებს, სასურსათო ობიექტებს და ნებისმიერ ბიზნესს, რომელსაც სურს შეკვეთების გაზრდა.',
        },
        {
          q: 'როგორ ხდება კორპორატიულ კლიენტებთან დაკავშირება?',
          a: 'ჩვენ გვაქვს კომპანიების ქსელი, რომლებიც ეძებენ საიმედო საკვებ პარტნიორებს. ჩვენ ვასრულებთ შუამავლის როლს და ვაკავშირებთ ორივე მხარეს.',
        },
        {
          q: 'რამდენ ხანში შეიძლება ვიხილო შედეგები?',
          a: 'სრული ონ-ბორდინგის გავლის შემდეგ შეიძლება ვიხილოთ შედეგები 24 საათში.',
        },
        {
          q: 'შემიძლია გავაგრძელო ჩვეულებრივ მუშაობა, თუკი GoFood-ს შევუერთდებით?',
          a: 'დიახ, GoFood-ის სისტემა ინტეგრირდება თქვენს არსებულ ოპერაციებთან. ის მხოლოდ გიმატებთ შეკვეთებს, არ ცვლის თქვენს მიმდინარე სამუშაო პროცესს.',
        },
        {
          q: 'რა მხარდაჭერას გთავაზობს GoFood?',
          a: 'ჩვენ გთავაზობთ 24/7 მხარდაჭერას, ოპტიმიზაციის რჩევებს და ბიზნეს კონსულტაციებს თქვენი წარმატებისთვის.',
        },
      ],
    },
    cta: {
      h2: 'მზად ხარ გაზარდო შენი ბიზნესი?',
      subtitle:
        'შეუერთდი GoFood-ს და დაიწყე ბიზნესის ზრდა დღესვე.',
      primary: 'მოგვწერეთ',
      secondary: 'გაიგე მეტი',
      email: 'info@gofood.ge',
      phone: '+995 577 90 80 80',
    },
    contactForm: {
      h2: 'დაგვიკავშირდი',
      subtitle:
        'შეავსეთ ფორმა და ჩვენ დაგიკავშირდებით 24 საათის განმავლობაში.',
      name: 'სახელი',
      phone: 'ტელეფონი',
      business: 'ბიზნესის სახელი',
      submit: 'გაგზავნა',
      submitting: 'იგზავნება...',
      success: 'გმადლობთ! ჩვენ მალე დაგიკავშირდებით.',
      namePlaceholder: 'თქვენი სახელი',
      phonePlaceholder: '+995 5XX XX XX XX',
      businessPlaceholder: 'თქვენი ბიზნესის სახელი',
      nameRequired: 'სახელი სავალდებულოა',
      phoneRequired: 'ტელეფონი სავალდებულოა',
      businessRequired: 'ბიზნესის სახელი სავალდებულოა',
    },
    footer: {
      description:
        'GoFood — B2B საკვების პლატფორმა, რომელიც ეხმარება ბიზნესებს გაზარდონ გაყიდვები.',
      navigation: 'ნავიგაცია',
      contact: 'კონტაქტი',
      rights: '© 2025 GoFood. ყველა უფლება დაცულია.',
    },
  },

  en: {
    meta: {
      title: 'GoFood — Increase Restaurant Sales | B2B Food Delivery & Corporate Orders',
      description:
        'GoFood helps restaurants and food businesses grow sales through corporate clients. B2B food delivery, bulk food orders for companies, restaurant growth solutions.',
      ogTitle: 'GoFood — Corporate Food Orders for Restaurants',
    },
    nav: {
      whatWeDo: 'Services',
      benefits: 'Benefits',
      howItWorks: 'How It Works',
      whyUs: 'Why Us',
      faq: 'FAQ',
      contact: 'Contact Us',
    },
    hero: {
      badge: 'B2B Food Platform',
      h1Line1: 'Grow',
      h1Line2: 'Restaurant Sales',
      h1Line3: 'With GoFood',
      subtitle:
        'GoFood helps you attract stable clients, grow your order volume, and increase your revenue.',
      ctaPrimary: 'Contact Us',
      ctaSecondary: 'Learn More',
      stat1Value: '30+',
      stat1Label: 'Partner Businesses',
      stat2Value: '200%',
      stat2Label: 'Sales Growth',
      stat3Value: '24/7',
      stat3Label: 'Support',
    },
    whatWeDo: {
      badge: 'Our Services',
      h2: 'What We Do',
      subtitle:
        'We help restaurants, cafes, and food businesses grow their sales through corporate clients and orders.',
      cards: [
        {
          title: 'Corporate Client Acquisition',
          description:
            'We connect your business with companies looking for a reliable partner for their employees.',
        },
        {
          title: 'Sales Growth',
          description:
            'We help you grow sales through corporate and retail orders.',
        },
        {
          title: 'Order Management',
          description:
            'Full order management and administration.',
        },
      ],
    },
    benefits: {
      badge: 'Benefits',
      h2: 'What You Gain',
      subtitle:
        'Partnering with GoFood means stable revenue and predictable growth.',
      items: [
        {
          title: 'Increased Revenue',
          description:
            'Corporate clients provide stable, predictable revenue streams for your business.',
        },
        {
          title: 'Stable Clients',
          description:
            'Long-term partnerships — the foundation of business stability.',
        },
        {
          title: 'Retail Order Growth',
          description:
            'Growing retail orders means higher revenue and more profit per order.',
        },
        {
          title: 'Predictable Growth',
          description:
            'Grow your business on the solid foundation of stable orders.',
        },
      ],
    },
    howItWorks: {
      badge: 'Process',
      h2: 'How It Works',
      subtitle:
        '3 simple steps to join the GoFood system and start your partnership.',
      steps: [
        {
          number: '01',
          title: 'Contact Us',
          description:
            'Write or call us and share your business details.',
        },
        {
          number: '02',
          title: 'Integration',
          description:
            'We walk you through the process and quickly onboard you into our system.',
        },
        {
          number: '03',
          title: 'Receive Orders',
          description:
            'You start receiving a steady flow of orders.',
        },
      ],
    },
    whyUs: {
      badge: 'Our Advantage',
      h2: 'Why GoFood',
      subtitle:
        'Our expertise is the B2B sector — we have the experience and a well-structured system.',
      cta: 'Contact Us',
      items: [
        {
          title: 'Results-Oriented',
          description:
            'Our system is focused on delivering real results.',
        },
        {
          title: 'Structured System',
          description:
            'Methods that work and deliver results.',
        },
        {
          title: 'Easy Onboarding',
          description:
            'A fast and simple onboarding process to get your business running quickly.',
        },
        {
          title: 'Growth',
          description:
            'A system that scales alongside your business with no limits.',
        },
      ],
    },
    faq: {
      badge: 'FAQ',
      h2: 'Frequently Asked Questions',
      subtitle: 'Answers to the most common questions about GoFood.',
      items: [
        {
          q: 'What types of businesses does GoFood serve?',
          a: 'GoFood serves restaurants, cafes, food outlets, and any business that wants to grow its orders.',
        },
        {
          q: 'How does the connection to corporate clients work?',
          a: 'We have a network of companies looking for reliable food partners. We act as the bridge, connecting both sides.',
        },
        {
          q: 'How long does it take to see results?',
          a: 'After completing full onboarding, results can be seen within 24 hours.',
        },
        {
          q: 'Can I continue my regular operations after joining GoFood?',
          a: 'Yes, GoFood integrates with your existing operations. It only adds orders — it does not change your current workflow.',
        },
        {
          q: 'What support does GoFood provide?',
          a: 'We provide 24/7 support, optimization advice, and business consulting to ensure your success.',
        },
      ],
    },
    cta: {
      h2: 'Ready to Grow Your Business?',
      subtitle:
        'Join GoFood and start growing your business today.',
      primary: 'Text Us',
      secondary: 'Learn More',
      email: 'info@gofood.ge',
      phone: '+995 577 90 80 80',
    },
    contactForm: {
      h2: 'Get in Touch',
      subtitle: "Fill out the form and we'll get back to you within 24 hours.",
      name: 'Name',
      phone: 'Phone',
      business: 'Business Name',
      submit: 'Send Message',
      submitting: 'Sending...',
      success: "Thank you! We'll be in touch shortly.",
      namePlaceholder: 'Your name',
      phonePlaceholder: '+995 5XX XX XX XX',
      businessPlaceholder: 'Your business name',
      nameRequired: 'Name is required',
      phoneRequired: 'Phone is required',
      businessRequired: 'Business name is required',
    },
    footer: {
      description:
        'GoFood — B2B food platform helping businesses grow their sales.',
      navigation: 'Navigation',
      contact: 'Contact',
      rights: '© 2025 GoFood. All rights reserved.',
    },
  },
} as const;

type Widened<T> =
  T extends string
    ? string
    : T extends readonly (infer U)[]
      ? readonly Widened<U>[]
      : { readonly [K in keyof T]: Widened<T[K]> };

export type Translations = Widened<(typeof translations)['en']>;
export default translations;
