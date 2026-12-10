/* ============================================================
   ভূমি সেতু | BhumiSetu — Data & Language Layer
   ============================================================ */

const SITE = {
  name: { bn: 'ভূমি সেতু', en: 'BhumiSetu' },
  legal: { bn: 'ভূমি সেতু বাংলাদেশ লিমিটেড', en: 'BhumiSetu Bangladesh Ltd.' },
  tagline: { bn: 'বিশ্বস্ত জমি ও প্লট তথ্য', en: 'Trusted Land & Plot Information' },
  helpline: '১৬২৬৩',
  phone: '+880 1711-000000',
  whatsapp: '8801711000000',
  email: 'info@bhoomisetu.com.bd',
  address: {
    bn: 'লেভেল ৮, বনানী টাওয়ার, ১১১ কাজী নজরুল ইসলাম এভিনিউ, কারওয়ান বাজার, ঢাকা-১২১৫',
    en: 'Level 8, Banani Tower, 111 Kazi Nazrul Islam Avenue, Karwan Bazar, Dhaka-1215'
  },
  hours: {
    bn: 'রবি – বৃহস্পতি | সকাল ৯:০০ – সন্ধ্যা ৬:০০',
    en: 'Sun – Thu | 9:00 AM – 6:00 PM'
  }
};

/* ---------- Cities (divisions + major districts) ---------- */
const CITIES = [
  { id: 'dhaka', bn: 'ঢাকা', en: 'Dhaka', x: 355, y: 355, division: true },
  { id: 'chattogram', bn: 'চট্টগ্রাম', en: 'Chattogram', x: 470, y: 480, division: true },
  { id: 'sylhet', bn: 'সিলেট', en: 'Sylhet', x: 395, y: 105, division: true },
  { id: 'rajshahi', bn: 'রাজশাহী', en: 'Rajshahi', x: 175, y: 330, division: true },
  { id: 'khulna', bn: 'খুলনা', en: 'Khulna', x: 215, y: 530, division: true },
  { id: 'barishal', bn: 'বরিশাল', en: 'Barishal', x: 330, y: 545, division: true },
  { id: 'rangpur', bn: 'রংপুর', en: 'Rangpur', x: 215, y: 130, division: true },
  { id: 'mymensingh', bn: 'ময়মনসিংহ', en: 'Mymensingh', x: 370, y: 215, division: true },
  { id: 'cumilla', bn: 'কুমিল্লা', en: 'Cumilla', x: 445, y: 355, division: false },
  { id: 'coxsbazar', bn: 'কক্সবাজার', en: "Cox's Bazar", x: 515, y: 565, division: false }
];

/* ---------- Master land / plot records ----------
   status : 'sale' | 'notsale'        (sell intention → red / neon green)
   usage  : 'commercial' | 'residential' | 'agricultural' | 'industrial'  (commercial → violet plot section)
   Fields: city, area(bn,en), owner(bn,en), cs, rs, porcha, m2, usage, taxPaid, paperOK,
           status, price, phone, featured
--------------------------------------------------- */
const LANDS = [
  // ---- Dhaka ----
  { id: 'DHK-4587', city: 'dhaka', area: { bn: 'গুলশান-২', en: 'Gulshan-2' }, owner: { bn: 'মোঃ রফিকুল ইসলাম', en: 'Md. Rafiqul Islam' }, cs: '১২৫', rs: 'রা.সি. ৪৫৮৭/৩', porcha: '৪৫৬৭৮', m2: 2450, usage: 'commercial', taxPaid: true, paperOK: true, status: 'sale', price: 45000000, phone: '01711-234567', featured: true },
  { id: 'DHK-5210', city: 'dhaka', area: { bn: 'বনানী', en: 'Banani' }, owner: { bn: 'শাহীন আক্তার', en: 'Shahin Akter' }, cs: '১৪২', rs: 'রা.সি. ৫২১০/১', porcha: '৫১২৩০', m2: 1200, usage: 'residential', taxPaid: true, paperOK: true, status: 'notsale', price: 32000000, phone: '01819-112233', featured: true },
  { id: 'DHK-6702', city: 'dhaka', area: { bn: 'উত্তরা সেক্টর ৭', en: 'Uttara Sector 7' }, owner: { bn: 'এস এম আলমগীর', en: 'S. M. Alamgir' }, cs: '২০৩', rs: 'রা.সি. ৬৭০২/৫', porcha: '৬৭১২০', m2: 850, usage: 'residential', taxPaid: true, paperOK: true, status: 'sale', price: 18500000, phone: '01755-889900' },
  { id: 'DHK-7331', city: 'dhaka', area: { bn: 'সাভার, আশুলিয়া', en: 'Savar, Ashulia' }, owner: { bn: 'রেহানা পারভীন', en: 'Rehana Parvin' }, cs: '৩১১', rs: 'রা.সি. ৭৩৩১/২', porcha: '৭৩৪৫০', m2: 5600, usage: 'industrial', taxPaid: false, paperOK: true, status: 'sale', price: 27500000, phone: '01911-445566' },

  // ---- Chattogram ----
  { id: 'CTG-1142', city: 'chattogram', area: { bn: 'আগ্রাবাদ', en: 'Agrabad' }, owner: { bn: 'মোঃ জাহাঙ্গীর আলম', en: 'Md. Jahangir Alam' }, cs: '৮৯', rs: 'রা.সি. ১১৪২/৪', porcha: '১১২৩০', m2: 3200, usage: 'commercial', taxPaid: true, paperOK: true, status: 'sale', price: 62000000, phone: '01712-334455', featured: true },
  { id: 'CTG-2380', city: 'chattogram', area: { bn: 'হালিশহর', en: 'Halishahar' }, owner: { bn: 'নূরুল ইসলাম চৌধুরী', en: 'Nurul Islam Chowdhury' }, cs: '১১২', rs: 'রা.সি. ২৩৮০/১', porcha: '২৩৪৫০', m2: 1800, usage: 'residential', taxPaid: true, paperOK: true, status: 'notsale', price: 24000000, phone: '01822-778899' },
  { id: 'CTG-3455', city: 'chattogram', area: { bn: 'পতেঙ্গা', en: 'Patenga' }, owner: { bn: 'ফাতেমা বেগম', en: 'Fatema Begum' }, cs: '১৫৬', rs: 'রা.সি. ৩৪৫৫/৭', porcha: '৩৪২১০', m2: 4300, usage: 'commercial', taxPaid: false, paperOK: false, status: 'sale', price: 31000000, phone: '01611-223344' },
  { id: 'CTG-4120', city: 'chattogram', area: { bn: 'চকবাজার', en: 'Chawkbazar' }, owner: { bn: 'আব্দুস সাত্তার', en: 'Abdus Sattar' }, cs: '৯৫', rs: 'রা.সি. ৪১২০/২', porcha: '৪১১২০', m2: 640, usage: 'commercial', taxPaid: true, paperOK: true, status: 'notsale', price: 15500000, phone: '01733-556677' },

  // ---- Sylhet ----
  { id: 'SYL-2210', city: 'sylhet', area: { bn: 'জিন্দাবাজার', en: 'Zindabazar' }, owner: { bn: 'এইচ এম শহীদুল্লাহ', en: 'H. M. Shahidullah' }, cs: '৬৭', rs: 'রা.সি. ২২১০/৩', porcha: '২২৩৪০', m2: 1500, usage: 'commercial', taxPaid: true, paperOK: true, status: 'sale', price: 28500000, phone: '01711-667788', featured: true },
  { id: 'SYL-3081', city: 'sylhet', area: { bn: 'শাহপরান', en: 'Shahparan' }, owner: { bn: 'মোঃ সিরাজুল হক', en: 'Md. Sirajul Haque' }, cs: '১০২', rs: 'রা.সি. ৩০৮১/১', porcha: '৩০৫৬০', m2: 2200, usage: 'residential', taxPaid: true, paperOK: true, status: 'notsale', price: 12500000, phone: '01811-990011' },
  { id: 'SYL-4177', city: 'sylhet', area: { bn: 'বিয়ানীবাজার', en: 'Beanibazar' }, owner: { bn: 'আবুল কালাম আজাদ', en: 'Abul Kalam Azad' }, cs: '১৪৫', rs: 'রা.সি. ৪১৭৭/৬', porcha: '৪১৮৯০', m2: 6800, usage: 'agricultural', taxPaid: true, paperOK: true, status: 'sale', price: 8200000, phone: '01922-334455' },

  // ---- Rajshahi ----
  { id: 'RAJ-1520', city: 'rajshahi', area: { bn: 'শাহমখদুম', en: 'Shahmakhdum' }, owner: { bn: 'মোঃ আনোয়ার হোসেন', en: 'Md. Anwar Hossain' }, cs: '৫৪', rs: 'রা.সি. ১৫২০/২', porcha: '১৫৩৪০', m2: 1900, usage: 'residential', taxPaid: true, paperOK: true, status: 'sale', price: 9800000, phone: '01744-112233' },
  { id: 'RAJ-2634', city: 'rajshahi', area: { bn: 'মতিহার', en: 'Motihar' }, owner: { bn: 'সালমা খাতুন', en: 'Salma Khatun' }, cs: '৭৮', rs: 'রা.সি. ২৬৩৪/৪', porcha: '২৬৭৮০', m2: 3400, usage: 'commercial', taxPaid: true, paperOK: true, status: 'notsale', price: 14200000, phone: '01855-667788' },
  { id: 'RAJ-3290', city: 'rajshahi', area: { bn: 'পবা', en: 'Paba' }, owner: { bn: 'মোঃ কামরুল ইসলাম', en: 'Md. Kamrul Islam' }, cs: '১২০', rs: 'রা.সি. ৩২৯০/১', porcha: '৩২৪৫০', m2: 8200, usage: 'agricultural', taxPaid: false, paperOK: true, status: 'sale', price: 6500000, phone: '01766-223344' },

  // ---- Khulna ----
  { id: 'KHU-1102', city: 'khulna', area: { bn: 'সোনাডাঙ্গা', en: 'Sonadanga' }, owner: { bn: 'গোলাম মোস্তফা', en: 'Golam Mostafa' }, cs: '৪৫', rs: 'রা.সি. ১১০২/৩', porcha: '১১২৩০', m2: 2100, usage: 'commercial', taxPaid: true, paperOK: true, status: 'sale', price: 13500000, phone: '01777-334455', featured: true },
  { id: 'KHU-2044', city: 'khulna', area: { bn: 'খালিশপুর', en: 'Khalishpur' }, owner: { bn: 'মোঃ হাবিবুর রহমান', en: 'Md. Habibur Rahman' }, cs: '৮২', rs: 'রা.সি. ২০৪৪/২', porcha: '২০৫৬০', m2: 1650, usage: 'industrial', taxPaid: true, paperOK: true, status: 'notsale', price: 10500000, phone: '01888-990011' },
  { id: 'KHU-3310', city: 'khulna', area: { bn: 'ডুমুরিয়া', en: 'Dumuria' }, owner: { bn: 'আমেনা বেগম', en: 'Amena Begum' }, cs: '১৩০', rs: 'রা.সি. ৩৩১০/৫', porcha: '৩৩৪৫০', m2: 9400, usage: 'agricultural', taxPaid: true, paperOK: false, status: 'sale', price: 5200000, phone: '01999-445566' },

  // ---- Barishal ----
  { id: 'BAR-1820', city: 'barishal', area: { bn: 'সদর রোড', en: 'Sadar Road' }, owner: { bn: 'মোঃ শাহাদাত হোসেন', en: 'Md. Shahadat Hossain' }, cs: '৬১', rs: 'রা.সি. ১৮২০/১', porcha: '১৮৩৪০', m2: 1350, usage: 'commercial', taxPaid: true, paperOK: true, status: 'sale', price: 11200000, phone: '01711-778899' },
  { id: 'BAR-2755', city: 'barishal', area: { bn: 'বাকেরগঞ্জ', en: 'Bakerganj' }, owner: { bn: 'মোঃ জাকির হোসেন', en: 'Md. Jakir Hossain' }, cs: '৯৯', rs: 'রা.সি. ২৭৫৫/৪', porcha: '২৭৮৯০', m2: 7200, usage: 'agricultural', taxPaid: true, paperOK: true, status: 'notsale', price: 4800000, phone: '01822-112244' },
  { id: 'BAR-3420', city: 'barishal', area: { bn: 'বানারীপাড়া', en: 'Banaripara' }, owner: { bn: 'রওশন আরা', en: 'Rowshan Ara' }, cs: '১৪০', rs: 'রা.সি. ৩৪২০/২', porcha: '৩৪৫৬০', m2: 4100, usage: 'agricultural', taxPaid: false, paperOK: true, status: 'sale', price: 3900000, phone: '01633-556677' },

  // ---- Rangpur ----
  { id: 'RAN-1310', city: 'rangpur', area: { bn: 'দিন্দার', en: 'Dhap' }, owner: { bn: 'মোঃ লুৎফর রহমান', en: 'Md. Lutfor Rahman' }, cs: '৩৮', rs: 'রা.সি. ১৩১০/৩', porcha: '১৩২৪০', m2: 1750, usage: 'residential', taxPaid: true, paperOK: true, status: 'sale', price: 7200000, phone: '01744-667788' },
  { id: 'RAN-2422', city: 'rangpur', area: { bn: 'পীরগাছা', en: 'Pirgachha' }, owner: { bn: 'মোঃ নাসির উদ্দিন', en: 'Md. Nasir Uddin' }, cs: '৭২', rs: 'রা.সি. ২৪২২/১', porcha: '২৪৫৬০', m2: 10500, usage: 'agricultural', taxPaid: true, paperOK: true, status: 'notsale', price: 5600000, phone: '01855-223344' },
  { id: 'RAN-3508', city: 'rangpur', area: { bn: 'মডার্ন মোড়', en: 'Modern More' }, owner: { bn: 'তানভীর আহমেদ', en: 'Tanvir Ahmed' }, cs: '১১৫', rs: 'রা.সি. ৩৫০৮/৪', porcha: '৩৫১২০', m2: 980, usage: 'commercial', taxPaid: true, paperOK: true, status: 'sale', price: 9100000, phone: '01966-334455' },

  // ---- Mymensingh ----
  { id: 'MYM-1240', city: 'mymensingh', area: { bn: 'চরপাড়া', en: 'Charpara' }, owner: { bn: 'মোঃ এমদাদুল হক', en: 'Md. Emdadul Haque' }, cs: '৫২', rs: 'রা.সি. ১২৪০/২', porcha: '১২৫৬০', m2: 2300, usage: 'residential', taxPaid: true, paperOK: true, status: 'notsale', price: 8400000, phone: '01711-445566' },
  { id: 'MYM-2355', city: 'mymensingh', area: { bn: 'ত্রিশাল', en: 'Trishal' }, owner: { bn: 'মোঃ সাইফুল ইসলাম', en: 'Md. Saiful Islam' }, cs: '৮৮', rs: 'রা.সি. ২৩৫৫/১', porcha: '২৩৪৫০', m2: 6300, usage: 'agricultural', taxPaid: true, paperOK: true, status: 'sale', price: 4600000, phone: '01819-889900' },
  { id: 'MYM-3480', city: 'mymensingh', area: { bn: 'গাঙ্গিনারপাড়', en: 'Ganginarpar' }, owner: { bn: 'শাহনাজ পারভীন', en: 'Shahnaz Parvin' }, cs: '১৩২', rs: 'রা.সি. ৩৪৮০/৩', porcha: '৩৪৭৮০', m2: 1450, usage: 'commercial', taxPaid: false, paperOK: true, status: 'sale', price: 7800000, phone: '01911-223344' },

  // ---- Cumilla ----
  { id: 'CUM-1180', city: 'cumilla', area: { bn: 'কান্দিরপাড়', en: 'Kandirpar' }, owner: { bn: 'মোঃ বদরুল আলম', en: 'Md. Badrul Alam' }, cs: '৪১', rs: 'রা.সি. ১১৮০/৪', porcha: '১১৯২০', m2: 1150, usage: 'commercial', taxPaid: true, paperOK: true, status: 'sale', price: 10200000, phone: '01722-990011', featured: true },
  { id: 'CUM-2295', city: 'cumilla', area: { bn: 'দাউদকান্দি', en: 'Daudkandi' }, owner: { bn: 'মোঃ ফারুক হোসেন', en: 'Md. Faruk Hossain' }, cs: '৯৬', rs: 'রা.সি. ২২৯৫/১', porcha: '২২৬৭০', m2: 3800, usage: 'agricultural', taxPaid: true, paperOK: true, status: 'notsale', price: 3500000, phone: '01833-778899' },
  { id: 'CUM-3360', city: 'cumilla', area: { bn: 'বুড়িচং', en: 'Burichang' }, owner: { bn: 'মোঃ রাশেদুল ইসলাম', en: 'Md. Rashedul Islam' }, cs: '১৪৮', rs: 'রা.সি. ৩৩৬০/২', porcha: '৩৩৮৯০', m2: 2750, usage: 'residential', taxPaid: true, paperOK: false, status: 'sale', price: 5400000, phone: '01944-112233' },

  // ---- Cox's Bazar ----
  { id: 'CXB-1450', city: 'coxsbazar', area: { bn: 'কলাতলী', en: 'Kolatoli' }, owner: { bn: 'মোঃ জসিম উদ্দিন', en: 'Md. Jasim Uddin' }, cs: '৭০', rs: 'রা.সি. ১৪৫০/৩', porcha: '১৪৬২০', m2: 2600, usage: 'commercial', taxPaid: true, paperOK: true, status: 'sale', price: 33500000, phone: '01755-334455', featured: true },
  { id: 'CXB-2562', city: 'coxsbazar', area: { bn: 'রামু', en: 'Ramu' }, owner: { bn: 'আব্দুল কাদের', en: 'Abdul Kader' }, cs: '১০৮', rs: 'রা.সি. ২৫৬২/১', porcha: '২৫৭৮০', m2: 5200, usage: 'agricultural', taxPaid: true, paperOK: true, status: 'notsale', price: 6200000, phone: '01866-445566' },
  { id: 'CXB-3675', city: 'coxsbazar', area: { bn: 'টেকনাফ', en: 'Teknaf' }, owner: { bn: 'মোঃ শফিকুল ইসলাম', en: 'Md. Shafiqul Islam' }, cs: '১৫৫', rs: 'রা.সি. ৩৬৭৫/২', porcha: '৩৬৮৯০', m2: 3900, usage: 'commercial', taxPaid: false, paperOK: true, status: 'sale', price: 19500000, phone: '01977-556677' }
];

const USAGE = {
  commercial: { bn: 'বাণিজ্যিক', en: 'Commercial' },
  residential: { bn: 'আবাসিক', en: 'Residential' },
  agricultural: { bn: 'কৃষি', en: 'Agricultural' },
  industrial: { bn: 'শিল্প', en: 'Industrial' }
};

const STATUS = {
  sale: { bn: 'বিক্রির জন্য', en: 'For Sale' },
  notsale: { bn: 'বিক্রি নয়', en: 'Not for Sale' }
};

/* ---------- Companies ---------- */
const COMPANIES = [
  {
    id: 'navana', initials: { bn: 'না', en: 'NV' },
    name: { bn: 'নাভানা হাউজিং লিমিটেড', en: 'Navana Housing Ltd.' },
    type: { bn: 'আবাসিক ও বাণিজ্যিক ডেভেলপার', en: 'Residential & Commercial Developer' },
    rating: 4.9, properties: 128, clients: 2400, years: 18, verified: true,
    scores: { best: 98, affordable: 82, residential: 97, commercial: 93 }
  },
  {
    id: 'rupsha', initials: { bn: 'রূ', en: 'RL' },
    name: { bn: 'রূপসা ল্যান্ড ডেভেলপার্স', en: 'Rupsha Land Developers' },
    type: { bn: 'জমি উন্নয়ন ও প্লটিং', en: 'Land Development & Plotting' },
    rating: 4.8, properties: 96, clients: 1850, years: 14, verified: true,
    scores: { best: 95, affordable: 94, residential: 88, commercial: 86 }
  },
  {
    id: 'sheltech', initials: { bn: 'শে', en: 'ST' },
    name: { bn: 'শেলটেক প্রপার্টিজ', en: 'Sheltech Properties' },
    type: { bn: 'রিয়েল এস্টেট কোম্পানি', en: 'Real Estate Company' },
    rating: 4.7, properties: 152, clients: 3100, years: 22, verified: true,
    scores: { best: 96, affordable: 79, residential: 95, commercial: 91 }
  },
  {
    id: 'padma', initials: { bn: 'পদ', en: 'PI' },
    name: { bn: 'পদ্মা ইনফ্রা লিমিটেড', en: 'Padma Infra Ltd.' },
    type: { bn: 'অবকাঠামো ও প্রকল্প উন্নয়ন', en: 'Infrastructure & Projects' },
    rating: 4.6, properties: 74, clients: 1200, years: 11, verified: true,
    scores: { best: 91, affordable: 88, residential: 84, commercial: 96 }
  },
  {
    id: 'meghna', initials: { bn: 'মে', en: 'MH' },
    name: { bn: 'মেঘনা হাউজিং সোসাইটি', en: 'Meghna Housing Society' },
    type: { bn: 'সাশ্রয়ী আবাসন প্রকল্প', en: 'Affordable Housing Projects' },
    rating: 4.5, properties: 88, clients: 2050, years: 9, verified: true,
    scores: { best: 89, affordable: 97, residential: 92, commercial: 72 }
  },
  {
    id: 'delta', initials: { bn: 'ডে', en: 'DL' },
    name: { bn: 'ডেল্টা প্লট ম্যানেজমেন্ট', en: 'Delta Plot Management' },
    type: { bn: 'জমি ব্যবস্থাপনা ও পরামর্শ', en: 'Land Management & Consulting' },
    rating: 4.4, properties: 61, clients: 980, years: 7, verified: true,
    scores: { best: 87, affordable: 91, residential: 80, commercial: 84 }
  }
];

/* ---------- English dictionary for static page text (keys = data-i18n) ---------- */
const EN = {
  // Topbar / nav / footer
  'brand.name': 'BhumiSetu',
  'top.helpline': 'Helpline',
  'top.help': 'Help & Support',
  'nav.home': 'Home', 'nav.map': 'Map / City', 'nav.land': 'Land', 'nav.trade': 'Land Buy / Sell',
  'nav.plots': 'Plots', 'nav.companies': 'Companies', 'nav.contact': 'Contact',
  'nav.cta': 'Search on Map',
  'footer.about': 'BhumiSetu Bangladesh Ltd. is the country\'s most reliable digital land and plot information platform — connecting verified land owners with buyers, developers and investors across all 64 districts.',
  'footer.quick': 'Quick Links', 'footer.services': 'Our Services', 'footer.contact': 'Contact Info',
  'footer.rights': 'All rights reserved.',
  'footer.made': 'Ensuring safe land transactions across Bangladesh',
  'footer.s1': 'Land Owner Verification', 'footer.s2': 'RS / CS Record Checking', 'footer.s3': 'Plot Mapping & Survey',
  'footer.s4': 'Buy–Sell Mediation', 'footer.s5': 'Company Property Listing',
  'footer.f1': 'Official land & plot records', 'footer.f2': 'Direct owner contact', 'footer.f3': 'Paper & tax status',
  'footer.f4': 'Commercial plot registry', 'footer.f5': 'Developer partnerships',

  // Common
  'common.viewDetails': 'View Details', 'common.contactOwner': 'Contact Owner',
  'common.call': 'Call', 'common.whatsapp': 'WhatsApp', 'common.apply': 'Apply Now',
  'common.readMore': 'Learn More', 'common.all': 'All',

  // ===== HOME =====
  'home.hero.badge': 'Government-Grade Trust · Digital Land Platform',
  'home.hero.title1': 'Bangladesh\'s Most Trusted',
  'home.hero.title2': 'Digital Land & Plot',
  'home.hero.title3': 'Information Platform',
  'home.hero.sub': 'From the map of any city, find verified land with RS / CS records, owner details and their true interest — selling, developing or building projects. Safe, transparent and completely in Bangla.',
  'home.hero.btn1': 'Explore the Map', 'home.hero.btn2': 'Our Services',
  'home.hero.s1t': 'Registered Lands', 'home.hero.s2t': 'Verified Owners', 'home.hero.s3t': 'Districts Covered',
  'home.how.eyebrow': 'How It Works', 'home.how.title': 'Get What You Want in 4 Simple Steps',
  'home.how.sub': 'Our platform is designed so that anyone — buyer, seller or developer — can reach their goal without confusion.',
  'home.how.s1t': 'Choose City & Map', 'home.how.s1d': 'Select your city from the interactive map of Bangladesh and open the area you need.',
  'home.how.s2t': 'Pick the RS Section', 'home.how.s2d': 'Click any plot block on the cadastral map to see full RS / CS and porcha information.',
  'home.how.s3t': 'Check Land Details', 'home.how.s3d': 'Owner name, land size, usage type, tax and paper status — everything at a glance.',
  'home.how.s4t': 'Contact the Owner', 'home.how.s4d': 'Approach the owner directly through phone, WhatsApp or our verified request form.',
  'home.why.eyebrow': 'Why Choose Us', 'home.why.title': 'Why We Are the Best in Bangladesh',
  'home.why.sub': 'Land is the biggest investment of a family. We protect that investment with technology, verification and honesty.',
  'home.why.f1t': '100% Verified Records', 'home.why.f1d': 'Every land listed here is checked against CS / RS records and porcha copies before publication.',
  'home.why.f2t': 'Direct Owner Access', 'home.why.f2d': 'No middlemen, no extra commission. You talk directly with the land owner or their legal representative.',
  'home.why.f3t': 'Transparent Paper Status', 'home.why.f3d': 'We clearly show whether land tax is paid, and whether the documents are updated — nothing hidden.',
  'home.why.f4t': 'All 64 Districts', 'home.why.f4d': 'From Tetulia to Teknaf — our map covers every division and major district of Bangladesh.',
  'home.why.f5t': 'Secure Communication', 'home.why.f5d': 'Your contact details stay private. Buyers reach owners through our protected request system.',
  'home.why.f6t': 'Legal Assistance', 'home.why.f6d': 'Our legal panel supports deed verification, mutation and registration guidance when you need it.',
  'home.svc.eyebrow': 'Our Services', 'home.svc.title': 'Best Services for You',
  'home.svc.sub': 'From finding land to completing the transaction — we stay with you at every step.',
  'home.svc.s1t': 'Land Search & Mapping', 'home.svc.s1d': 'Find any land from our interactive RS map, with complete details and ownership interest.',
  'home.svc.s2t': 'Buy–Sell Mediation', 'home.svc.s2d': 'We connect buyers with willing sellers — and also show lands whose owners are not selling yet.',
  'home.svc.s3t': 'Developer Matching', 'home.svc.s3d': 'Land owners who want to build projects get matched with ranked, trusted developer companies.',
  'home.svc.s4t': 'Document Verification', 'home.svc.s4d': 'Certified checking of porcha, mutation, RS / CS records and land tax before any deal.',
  'home.about.eyebrow': 'About the Company', 'home.about.title': 'Building Trust in Every Transaction',
  'home.about.p1': 'BhumiSetu Bangladesh Ltd. was established in 2020 with one promise — to make land information in Bangladesh accurate, accessible and trustworthy for everyone.',
  'home.about.p2': 'Traditional land buying is full of confusion: false documents, hidden disputes, middlemen. Our expert team of surveyors, lawyers and technologists collects land data directly from field survey and upazila records, verifies every document, and publishes it on an easy map-based platform.',
  'home.about.li1': 'Registered under RJSC, Government of Bangladesh',
  'home.about.li2': 'ISO-aligned data verification process',
  'home.about.li3': 'Field survey team in all 8 divisions',
  'home.about.li4': 'Legal panel of 25+ land lawyers',
  'home.stats.eyebrow': 'Our Achievement', 'home.stats.title': 'Numbers That Build Trust',
  'home.stats.s1t': 'Land Records', 'home.stats.s2t': 'Happy Clients', 'home.stats.s3t': 'Partner Companies', 'home.stats.s4t': 'Satisfaction Rate',
  'home.test.eyebrow': 'Client Voices', 'home.test.title': 'What Our Clients Say',
  'home.test.q1': 'I found my factory land in Savar through BhumiSetu\'s map. The RS records matched perfectly and I could talk to the owner directly. Truly a trustworthy service.',
  'home.test.q1n': 'Tanvir Hossain', 'home.test.q1r': 'Industrialist, Dhaka',
  'home.test.q2': 'I wanted to know which of my lands are for sale and which are not. Their red-green system made it so clear that buyers only contacted me about the right plots.',
  'home.test.q2n': 'Nasrin Akter', 'home.test.q2r': 'Land Owner, Chattogram',
  'home.test.q3': 'As a developer, the ranked company directory and commercial plot section save us weeks of field work. Excellent platform.',
  'home.test.q3n': 'Arif Mahmud', 'home.test.q3r': 'Real Estate Developer, Sylhet',
  'home.cta.title': 'Ready to Find Your Land?',
  'home.cta.sub': 'Join thousands of land owners, buyers and developers who trust BhumiSetu every day.',
  'home.cta.btn1': 'Open the Map', 'home.cta.btn2': 'Talk to Us',

  // ===== MAP =====
  'map.banner.title': 'Interactive Map & City Land Directory',
  'map.banner.sub': 'Select any city on the map of Bangladesh and explore every land with its RS section, owner and status.',
  'map.guide.eyebrow': 'User Guide', 'map.guide.title': 'How to Use This Map — Step by Step',
  'map.guide.sub': 'Follow this simple flowchart to get complete land details from the map.',
  'map.g.s1t': 'Select City', 'map.g.s1d': 'Click a city on the Bangladesh map or choose it from the dropdown list.',
  'map.g.s2t': 'Select RS Section', 'map.g.s2d': 'The plot board appears. Each block is an RS section — click on the one you need.',
  'map.g.s3t': 'View Land Details', 'map.g.s3d': 'Owner, CS / RS number, porcha, area, usage, tax and paper status appear instantly.',
  'map.g.s4t': 'Contact the Owner', 'map.g.s4d': 'Approach the owner by phone, WhatsApp, or send an inquiry request with one click.',
  'map.select.title': 'Select City', 'map.board.title': 'RS Section Plot Board',
  'map.board.sub': 'Click any block to see full land details',
  'map.legend.sale': 'For Sale (Red)', 'map.legend.notsale': 'Not for Sale (Neon Green)', 'map.legend.commercial': 'Commercial Plot (Violet)', 'map.legend.selected': 'Selected Block',
  'map.detail.title': 'Land Details', 'map.detail.owner': 'Land Owner', 'map.detail.cs': 'CS Number', 'map.detail.rs': 'RS Number',
  'map.detail.porcha': 'Porcha No.', 'map.detail.area': 'Land Area', 'map.detail.usage': 'Land Usage', 'map.detail.tax': 'Land Tax',
  'map.detail.paper': 'Paper Status', 'map.detail.price': 'Estimated Price', 'map.detail.status': 'Sell Intention',
  'map.detail.paid': 'Paid', 'map.detail.due': 'Due', 'map.detail.updated': 'Updated', 'map.detail.outdated': 'Not Updated',
  'map.detail.hint': 'Select any RS block from the plot board above to view full details of that land.',
  'map.detail.buytitle': 'Interested in this land?', 'map.detail.buysub': 'Approach the owner directly or send an inquiry request.',
  'map.detail.send': 'Send Inquiry Request', 'map.table.title': 'All Lands of Selected City',
  'map.th.id': 'Plot ID', 'map.th.area': 'Area', 'map.th.rs': 'RS', 'map.th.usage': 'Usage', 'map.th.size': 'Size (sqm)', 'map.th.status': 'Status', 'map.th.action': 'Action',

  // ===== LAND =====
  'land.banner.title': 'Land Details Directory',
  'land.banner.sub': 'Complete information of every land — owner name, CS / RS, porcha number, area, usage type, tax and paper status.',
  'land.intro.eyebrow': 'Land Records', 'land.intro.title': 'Verified Land Information at a Glance',
  'land.intro.sub': 'Every record below is collected from field survey and upazila land offices, then verified by our documentation team before publication.',
  'land.f.all': 'All Lands', 'land.f.residential': 'Residential', 'land.f.commercial': 'Commercial', 'land.f.agricultural': 'Agricultural', 'land.f.industrial': 'Industrial',
  'land.k.owner': 'Owner', 'land.k.cs': 'CS', 'land.k.rs': 'RS', 'land.k.porcha': 'Porcha', 'land.k.area': 'Area', 'land.k.usage': 'Usage',
  'land.k.tax': 'Land Tax', 'land.k.paper': 'Papers', 'land.paid': 'Paid', 'land.due': 'Due', 'land.updated': 'Updated', 'land.outdated': 'Not Updated',
  'land.sq': 'sq. meters', 'land.table.title': 'Complete Land Register',
  'land.note': 'All records shown here are verified. Porcha copies and RS documents are available on request after applying for a specific land.',

  // ===== BUY / SELL =====
  'trade.banner.title': 'Land Buy & Sell',
  'trade.banner.sub': 'Red-marked lands are for sale. Neon green-marked lands are not for sale — but their owners can still be approached for future offers.',
  'trade.red.title': '🔴 Lands for Sale',
  'trade.red.sub': 'The owners of these lands want to sell. If you are interested, contact them directly by phone / WhatsApp or send an inquiry request.',
  'trade.green.title': '🟢 Lands Not for Sale',
  'trade.green.sub': 'The owners of these lands do not want to sell right now. You may still register your interest — if they plan to sell or develop later, you will be contacted first.',
  'trade.form.title': 'Approach the Land Owner',
  'trade.form.sub': 'Fill in your details. We forward your request to the owner — your privacy is protected.',
  'trade.f.name': 'Your Full Name', 'trade.f.phone': 'Your Phone Number', 'trade.f.email': 'Email (Optional)',
  'trade.f.plot': 'Select Land / Plot', 'trade.f.interest': 'Your Interest', 'trade.f.message': 'Message / Offer Details',
  'trade.i.buy': 'I want to buy', 'trade.i.develop': 'I want to develop jointly', 'trade.i.invest': 'I want to invest', 'trade.i.inform': 'Please inform me when available',
  'trade.f.submit': 'Submit Request', 'trade.f.ok': 'Your request has been submitted successfully! Our team will contact you within 24 hours.',
  'trade.call.title': 'Prefer to Talk Directly?',
  'trade.call.sub': 'Call our land desk or chat on WhatsApp — our officers will connect you with the owner.',
  'trade.call.btn': 'Call Now: 16263', 'trade.call.wa': 'Chat on WhatsApp',

  // ===== PLOTS =====
  'plot.banner.title': 'Commercial Plot Section',
  'plot.banner.sub': 'All lands marked for commercial purpose appear here in violet. Approach these land owners for business, industry or project development.',
  'plot.intro.title': '🟣 Commercial Plots Registry',
  'plot.intro.sub': 'Commercial land is the backbone of business growth. These verified plots are ready for shops, offices, factories, hotels and mixed-use projects — contact owners directly.',
  'plot.k.price': 'Estimated Price', 'plot.form.title': 'Approach the Plot Owner',
  'plot.form.sub': 'Send your commercial proposal to the plot owner. Fill in the details below.',
  'plot.f.company': 'Company / Business Name', 'plot.f.purpose': 'Purpose of Use',
  'plot.p.shophouse': 'Shop / Showroom', 'plot.p.office': 'Office Complex', 'plot.p.factory': 'Factory / Industry',
  'plot.p.hotel': 'Hotel / Resort', 'plot.p.mixed': 'Mixed-use Project', 'plot.p.other': 'Other',
  'plot.f.submit': 'Send Commercial Proposal', 'plot.f.ok': 'Your commercial proposal has been sent successfully! The owner will contact you shortly.',
  'plot.note': 'Commercial land transfer requires municipal clearance and updated mutation. Our legal panel assists with the entire process.',

  // ===== COMPANIES =====
  'comp.banner.title': 'Property Companies & Rankings',
  'comp.banner.sub': 'Trusted real estate and land development companies of Bangladesh — ranked by property quality, affordability and client trust.',
  'comp.intro.title': 'Ranked Company Directory',
  'comp.intro.sub': 'Companies add their properties to our platform. From their combined portfolio we build transparent rankings — so you always find the best property, affordable property or residential property from one place.',
  'comp.tab.best': 'Best Property', 'comp.tab.affordable': 'Affordable Property', 'comp.tab.residential': 'Residential Property', 'comp.tab.commercial': 'Commercial Property',
  'comp.c.properties': 'Properties', 'comp.c.clients': 'Clients', 'comp.c.years': 'Years', 'comp.c.score': 'Score',
  'comp.c.view': 'View Properties', 'comp.c.verified': 'Verified Company',
  'comp.form.title': 'Add Your Company & Property',
  'comp.form.sub': 'Real estate or land development company? List your properties on our platform and enter the national rankings.',
  'comp.f.company': 'Company Name', 'comp.f.trade': 'Trade License No.', 'comp.f.contact': 'Contact Person', 'comp.f.phone': 'Phone Number',
  'comp.f.type': 'Company Type', 'comp.f.properties': 'Number of Properties', 'comp.f.details': 'Property Details',
  'comp.t.developer': 'Developer', 'comp.t.realestate': 'Real Estate', 'comp.t.land': 'Land Development', 'comp.t.infra': 'Infrastructure',
  'comp.f.submit': 'Submit for Review', 'comp.f.ok': 'Thank you! Your company information has been received. Our verification team will contact you within 3 working days.',

  // ===== CONTACT =====
  'contact.banner.title': 'Contact Us',
  'contact.banner.sub': 'Have a question about land, need verification, or want to list your property? Our team is ready to help you.',
  'contact.how.title': 'How to Reach Us',
  'contact.how.sub': 'You can contact BhumiSetu in whichever way is convenient for you. Our land officers respond within 24 hours on working days.',
  'contact.h1.title': 'Call Helpline', 'contact.h1.d': 'Dial 16263 from any phone, 9 AM to 6 PM. Our land officers will answer all your questions.',
  'contact.h2.title': 'WhatsApp Chat', 'contact.h2.d': 'Send your documents or questions on WhatsApp. Fast and convenient, with copyable responses.',
  'contact.h3.title': 'Email Us', 'contact.h3.d': 'Write to info@bhoomisetu.com.bd for detailed queries, complaints or partnerships.',
  'contact.h4.title': 'Visit Our Office', 'contact.h4.d': 'Come to our Karwan Bazar office in Dhaka. Appointments are recommended for land verification services.',
  'contact.info.address': 'Head Office', 'contact.info.phone': 'Phone & WhatsApp', 'contact.info.email': 'Email', 'contact.info.hours': 'Working Hours',
  'contact.form.title': 'Send Us a Message',
  'contact.form.sub': 'Fill in the form below and describe your need — we will get back to you as soon as possible.',
  'contact.f.name': 'Full Name', 'contact.f.phone': 'Phone Number', 'contact.f.email': 'Email Address',
  'contact.f.subject': 'Subject', 'contact.f.message': 'Your Message', 'contact.f.submit': 'Send Message',
  'contact.f.ok': 'Your message has been sent successfully! We will contact you within 24 hours.',
  'contact.s.buy': 'I want to buy land', 'contact.s.sell': 'I want to sell land', 'contact.s.verify': 'Document verification',
  'contact.s.company': 'Company listing', 'contact.s.project': 'Project development', 'contact.s.other': 'Other',
  'contact.map.title': 'Our Location — Karwan Bazar, Dhaka',
  'contact.map.sub': 'Level 8, Banani Tower, 111 Kazi Nazrul Islam Avenue, Karwan Bazar, Dhaka-1215',
  'contact.emergency': 'For urgent land disputes or fraud reporting, call our dedicated line: 16263 (press 2).',

  /* --- Extended UI strings --- */
  'home.gal.eyebrow': 'Our Work',
  'home.gal.title': 'What We Do for You',
  'home.gal.sub': 'From field survey to document verification — our expert team stands with you at every step.',
  'home.gal.s1t': 'Document Verification & Survey',
  'home.gal.s1d': 'Every record is verified directly on the field',
  'home.gal.s2t': 'Plotting & Development Projects',
  'home.gal.s2d': 'Joint projects with ranked developers',
  'home.gal.s3t': 'Land Data Across the Country',
  'home.gal.s3d': 'Verified records of 64 districts and 8 divisions',
  'home.cta.btn1': 'Open the Map',
  'map.tip': 'Tips: Red block = for sale, neon green block = not for sale, violet block = commercial plot. You can also view details directly from the table below.',
  'map.cta.title': 'Want to Add Your Land to the Map?',
  'map.cta.sub': 'Our survey team will verify your RS / CS records and add your land to the map — completely free.',
  'map.cta.btn1': 'Contact Us Today',
  'map.cta.btn2': 'Land Buy / Sell',
  'land.reg.eyebrow': 'Complete Register',
  'land.th.id': 'Plot ID', 'land.th.area': 'Area', 'land.th.owner': 'Owner', 'land.th.cs': 'CS', 'land.th.rs': 'RS',
  'land.th.porcha': 'Porcha No.', 'land.th.size': 'Area (sqm)', 'land.th.usage': 'Usage', 'land.th.tax': 'Land Tax', 'land.th.paper': 'Papers',
  'land.ex.eyebrow': 'Understanding the Data',
  'land.ex.title': 'What Does Each Information Mean?',
  'land.ex.cs.title': 'CS & RS',
  'land.ex.cs.d': 'CS (Chaksa) is the ancient survey record and RS (Revisional) is the updated record. Both are important for verifying land ownership.',
  'land.ex.porcha.title': 'Porcha Number',
  'land.ex.porcha.d': 'The porcha number helps verify the land register at the upazila land office — it is the official identifier of the land.',
  'land.ex.tax.title': 'Tax & Papers',
  'land.ex.tax.d': 'When land tax is paid and papers are updated, transactions are faster and safer. We clearly show the status of both.',
  'land.ex.usage.title': 'Usage Type',
  'land.ex.usage.d': 'Residential, commercial, agricultural or industrial — land value, development scope and legal rules vary by usage type.',
  'land.cta.title': 'Need Documents of a Specific Land Verified?',
  'land.cta.sub': 'Our documentation team will verify porcha, mutation and RS records and provide a report within 3 working days.',
  'land.cta.btn1': 'Apply for Verification',
  'land.cta.btn2': 'Land Buy / Sell',
  'trade.lg.red.badge': 'For Sale',
  'trade.lg.red.title': 'Red = For Sale',
  'trade.lg.red.d': 'Lands whose owners want to sell are marked in red. Contact directly by call or WhatsApp.',
  'trade.lg.green.badge': 'Status',
  'trade.lg.green.title': 'Neon Green = Not for Sale',
  'trade.lg.green.d': 'Owners of these lands do not want to sell right now. You may register your interest — if they decide to sell later, you will be informed first.',
  'trade.lg.violet.badge': 'Commercial',
  'trade.lg.violet.title': 'Violet = Commercial Plot',
  'trade.lg.violet.d': 'Lands used for commercial purposes are shown in violet in a separate',
  'trade.lg.violet.link': 'plot section',
  'trade.lg.violet.d2': '.',
  'trade.privacy': 'Your personal information is protected. Your identity is verified before contacting the owner — keeping both parties safe.',
  'trade.red.btn1': 'Express Interest',
  'trade.red.btn2': 'Helpline: 16263',
  'trade.green.btn1': 'Register Interest for Future',
  'plot.card1.title': 'Shops & Showrooms',
  'plot.card1.d': 'Verified lands beside commercial roads',
  'plot.card2.title': 'Office Complex',
  'plot.card2.d': 'Suitable plots for corporate offices',
  'plot.card3.title': 'Factory & Industry',
  'plot.card3.d': 'Large tracts of land in industrial areas',
  'plot.card4.title': 'Hotel & Mixed-use',
  'plot.card4.d': 'Lands for tourism and housing projects',
  'plot.cards.h': 'What Can Be Built on Commercial Plots',
  'plot.b1': 'Shopping malls, showrooms and restaurants',
  'plot.b2': 'Corporate offices and bank branches',
  'plot.b3': 'Hotels, resorts and convention centers',
  'plot.b4': 'Hospitals, educational institutions and IT parks',
  'plot.cta.title': 'Want to Sell Your Commercial Land?',
  'plot.cta.sub': 'List your commercial land on BhumiSetu — it will reach thousands of investors and developers.',
  'plot.cta.btn1': 'List Your Land',
  'plot.cta.btn2': 'Company Rankings',
  'comp.rank.eyebrow': 'Ranking Directory',
  'comp.how.eyebrow': 'Ranking Method',
  'comp.how.title': 'How Are Rankings Built?',
  'comp.how.s1t': 'Adding Properties',
  'comp.how.s1d': 'Companies add detailed information about their properties to our platform.',
  'comp.how.s2t': 'Verification & Review',
  'comp.how.s2d': 'Our team verifies the documents and condition of each property and assigns a score.',
  'comp.how.s3t': 'Ranking Calculation',
  'comp.how.s3d': 'Rankings are determined considering quality, price, client satisfaction and portfolio.',
  'comp.how.s4t': 'Publication & Awards',
  'comp.how.s4d': 'Top companies receive "Best Property" recognition and are listed on the homepage.',
  'comp.perk1.t': '✓ Free Listing',
  'comp.perk1.d': 'Promote your property completely free for the first 6 months.',
  'comp.perk2.t': '✓ Ranking Badge',
  'comp.perk2.d': 'Top-ranked companies get a gold badge and homepage featuring.',
  'comp.perk3.t': '✓ Lead Generation',
  'comp.perk3.d': 'Get direct leads from verified buyers and investors.',
  'comp.perk4.t': '✓ Analytics',
  'comp.perk4.d': 'See how many times your property was viewed and how many are interested — all in a dashboard.',
  'contact.how.eyebrow': 'Get in Touch',
  'contact.loc.btn1': 'Helpline: 16263',
  'contact.loc.btn2': 'WhatsApp',
  'contact.loc.btn3': 'Send Email'
};
