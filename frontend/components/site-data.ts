import {
  Award,
  BookOpen,
  Building2,
  FileCheck2,
  FileText,
  HeartHandshake,
  Home,
  Languages,
  MessageCircle,
  Plane,
  ShieldCheck,
  WalletCards,
  type LucideIcon,
} from "lucide-react";

// Stock photos (Unsplash). Each one has a single, clear job on the site.
export const IMAGES = {
  // Home hero and small avatars
  hero: "https://images.unsplash.com/photo-1513407030348-c983a97b98d8?auto=format&fit=crop&q=82&w=1800",
  student: "https://images.unsplash.com/photo-1763890965405-a376a73dc8ed?auto=format&fit=crop&q=80&w=900",
  student2: "https://images.unsplash.com/photo-1770235621081-030607a06cee?auto=format&fit=crop&q=80&w=900",
  // Cities
  tokyo: "https://images.unsplash.com/photo-1606044466411-207a9a49711f?auto=format&fit=crop&q=80&w=1400",
  kyoto: "https://images.unsplash.com/photo-1545569341-9eb8b30979d9?auto=format&fit=crop&q=80&w=1200",
  osaka: "https://images.unsplash.com/photo-1506252950395-590447fbf8e7?auto=format&fit=crop&q=80&w=1200",
  nagoya: "https://images.unsplash.com/photo-1747546314703-6c4fc20c5a37?auto=format&fit=crop&q=80&w=1200",
  fukuoka: "https://images.unsplash.com/photo-1605472758900-3d101aaf980b?auto=format&fit=crop&q=80&w=1200",
  sapporo: "https://images.unsplash.com/photo-1788180668232-0762fd3d8cdf?auto=format&fit=crop&q=80&w=1200",
  // Japan scenery and culture
  sakura: "https://images.unsplash.com/photo-1542931287-023b922fa89b?auto=format&fit=crop&q=80&w=1200",
  pagodaFuji: "https://images.unsplash.com/photo-1528164344705-47542687000d?auto=format&fit=crop&q=80&w=1200",
  fuji: "https://images.unsplash.com/photo-1490806843957-31f4c9a91c65?auto=format&fit=crop&q=82&w=1800",
  fujiSunset: "https://images.unsplash.com/photo-1578637387939-43c525550085?auto=format&fit=crop&q=80&w=1200",
  autumnGarden: "https://images.unsplash.com/photo-1710844502858-c2c03439ae92?auto=format&fit=crop&q=80&w=1200",
  shinkansen: "https://images.unsplash.com/photo-1514337224818-9787cf717f2a?auto=format&fit=crop&q=80&w=1200",
  lanternFestival: "https://images.unsplash.com/photo-1757944075647-2498be56bb62?auto=format&fit=crop&q=80&w=1200",
  shibuyaCrossing: "https://images.unsplash.com/photo-1528642474498-1af0c17fd8c3?auto=format&fit=crop&q=80&w=1200",
  shibuyaNight: "https://images.unsplash.com/photo-1542051841857-5f90071e7989?auto=format&fit=crop&q=80&w=1200",
  // Study and campus
  calligraphy: "https://images.unsplash.com/photo-1546638008-efbe0b62c730?auto=format&fit=crop&q=80&w=1200",
  brushWriting: "https://images.unsplash.com/photo-1486303954368-398fea0e72cd?auto=format&fit=crop&q=80&w=1200",
  kanjiText: "https://images.unsplash.com/photo-1545038522-9bb451739ab9?auto=format&fit=crop&q=80&w=1200",
  library: "https://images.unsplash.com/photo-1776571661811-c311d42634d9?auto=format&fit=crop&q=80&w=1200",
  bookshelfStudy: "https://images.unsplash.com/photo-1767102060241-130cb9260718?auto=format&fit=crop&q=80&w=1200",
  lectureClass: "https://images.unsplash.com/photo-1758270705087-76e81a5117bd?auto=format&fit=crop&q=80&w=1200",
  lectureHall: "https://images.unsplash.com/photo-1541829070764-84a7d30dd3f3?auto=format&fit=crop&q=82&w=1800",
  classroom: "https://images.unsplash.com/photo-1758270704021-361c165d68fd?auto=format&fit=crop&q=80&w=1200",
  lab: "https://images.unsplash.com/photo-1602052577122-f73b9710adba?auto=format&fit=crop&q=80&w=1200",
  campus: "https://images.unsplash.com/photo-1747581607991-c8b6aed9ec45?auto=format&fit=crop&q=80&w=1200",
  campusLawn: "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&q=82&w=1800",
  campusTower: "https://images.unsplash.com/photo-1605299670824-00515e81b924?auto=format&fit=crop&q=80&w=1200",
  clockTower: "https://images.unsplash.com/photo-1755659932564-01eb0526f517?auto=format&fit=crop&q=80&w=1200",
  campusGate: "https://images.unsplash.com/photo-1741121622806-7e5f66e5d13b?auto=format&fit=crop&q=80&w=1200",
  campusPath: "https://images.unsplash.com/photo-1782960482099-23ada93ebdde?auto=format&fit=crop&q=80&w=1200",
  campusModern: "https://images.unsplash.com/photo-1576495199011-eb94736d05d6?auto=format&fit=crop&q=80&w=1200",
  // Courses and careers
  workshop: "https://images.unsplash.com/photo-1690356107685-3725367f6f3f?auto=format&fit=crop&q=80&w=1200",
  business: "https://images.unsplash.com/photo-1758691737543-09a1b2b715fa?auto=format&fit=crop&q=80&w=1200",
  presentation: "https://images.unsplash.com/photo-1758691736490-03d39c292d7a?auto=format&fit=crop&q=80&w=1200",
  coding: "https://images.unsplash.com/photo-1607799279861-4dd421887fb3?auto=format&fit=crop&q=80&w=1200",
  robotics: "https://images.unsplash.com/photo-1716191299980-a6e8827ba10b?auto=format&fit=crop&q=80&w=1200",
  hotelLobby: "https://images.unsplash.com/photo-1758448500688-3ababa93fd67?auto=format&fit=crop&q=80&w=1200",
  healthcare: "https://images.unsplash.com/photo-1631815590058-860e4f83c1e8?auto=format&fit=crop&q=80&w=1200",
  design: "https://images.unsplash.com/photo-1572044162444-ad60f128bdea?auto=format&fit=crop&q=80&w=1200",
  // Guidance, documents and travel
  counselling: "https://images.unsplash.com/photo-1758273241078-8eec353836be?auto=format&fit=crop&q=80&w=1200",
  documents: "https://images.unsplash.com/photo-1758518729908-d4220a678d81?auto=format&fit=crop&q=82&w=1800",
  passport: "https://images.unsplash.com/photo-1581553673739-c4906b5d0de8?auto=format&fit=crop&q=80&w=1200",
  worldMap: "https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=1200",
  yenCoins: "https://images.unsplash.com/photo-1638879706487-646f8631b0a2?auto=format&fit=crop&q=80&w=1200",
  notebook: "https://images.unsplash.com/photo-1517971071642-34a2d3ecc9cd?auto=format&fit=crop&q=82&w=1800",
  airport: "https://images.unsplash.com/photo-1532968899863-5b52ef155913?auto=format&fit=crop&q=82&w=1800",
} as const;

export const NAV_ITEMS: readonly [label: string, href: string][] = [
  ["Home", "/"],
  ["About Us", "/about"],
  ["Services", "/services"],
  ["Study in Japan", "/study-in-japan"],
  ["Schools", "/schools"],
  ["Courses", "/courses"],
  ["Success Stories", "/success-stories"],
  ["Blog", "/blog"],
  ["Contact", "/contact"],
];

export type ServiceTuple = readonly [Icon: LucideIcon, title: string, description: string];

export const SERVICES: readonly ServiceTuple[] = [
  [MessageCircle, "Japan Study & Work Counselling", "One-to-one guidance aligning your education, language level and career or study goals in Japan."],
  [Languages, "Japanese Language Teaching", "Structured Japanese language classes in Pokhara (Sun–Fri, 6:00 AM – 6:00 PM) for JLPT, NAT and admissions."],
  [BookOpen, "Course Selection", "Compare pathways and choose a program that fits your background and ambitions."],
  [Building2, "School Selection", "Shortlist institutions based on location, fees, intake and entry requirements."],
  [FileCheck2, "Application Processing", "Careful application preparation, review and institution coordination."],
  [FileText, "Documentation Support", "A clear checklist and expert review so your documents are accurate and complete."],
  [ShieldCheck, "Visa Documentation Guidance", "Step-by-step support to prepare confidently for your Japan study or work visa process."],
  [Award, "Scholarship Information", "Explore scholarship opportunities and understand eligibility and deadlines."],
  [WalletCards, "Financial Guidance", "Plan tuition, living costs and required financial documentation responsibly."],
  [Plane, "Pre-Departure Orientation", "Culture, travel, safety and study-life preparation before you leave Nepal."],
  [Home, "Accommodation Guidance", "Understand dormitory, shared housing and private rental options."],
  [HeartHandshake, "Arrival Support", "Practical guidance for your first days, registrations and settling into Japan."],
];

export const PATHWAYS: readonly [title: string, description: string, image: string, duration: string][] = [
  ["Japanese Language School", "Build strong language foundations and prepare for further study or work.", IMAGES.calligraphy, "1–2 years"],
  ["Vocational / Senmon School", "Practical, industry-connected training for career-focused learners.", IMAGES.workshop, "2–3 years"],
  ["Undergraduate Study", "Earn an internationally respected bachelor's degree in your chosen field.", IMAGES.lectureClass, "4 years"],
  ["Graduate Study", "Advance your expertise through master's and research opportunities.", IMAGES.lab, "2+ years"],
];

export type ArticleTuple = readonly [category: string, title: string, excerpt: string, image: string, date: string];

export const ARTICLES: readonly ArticleTuple[] = [
  ["Study Guide", "How to Study in Japan from Nepal", "A practical roadmap covering pathways, admissions, documents and preparation.", IMAGES.worldMap, "08 Feb 2026"],
  ["Visa", "Japan Student Visa: What Students Should Prepare", "Understand the core documents and prepare your application with confidence.", IMAGES.passport, "02 Feb 2026"],
  ["Language", "Choosing a Japanese Language School", "The important questions to ask about curriculum, location, support and progression.", IMAGES.kanjiText, "24 Jan 2026"],
  ["Student Life", "Cost of Living in Japan for Students", "Plan for housing, food, transport, insurance and day-to-day expenses.", IMAGES.yenCoins, "15 Jan 2026"],
  ["Japan Life", "A Student's Guide to Life in Tokyo", "How to commute, budget, study and make the most of this remarkable city.", IMAGES.shibuyaNight, "06 Jan 2026"],
];

export const DESTINATIONS: readonly [name: string, description: string, image: string][] = [
  ["Tokyo", "Japan's global centre for education, business and technology.", IMAGES.tokyo],
  ["Osaka", "A friendly commercial city known for energy and affordability.", IMAGES.osaka],
  ["Kyoto", "Renowned academics, history and creativity.", IMAGES.kyoto],
  ["Nagoya", "Strong in engineering and industry.", IMAGES.nagoya],
  ["Fukuoka", "A youthful, compact and welcoming city.", IMAGES.fukuoka],
  ["Sapporo", "A spacious northern city with a calm lifestyle.", IMAGES.sapporo],
];
