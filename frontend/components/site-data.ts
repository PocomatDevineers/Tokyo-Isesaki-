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

export const IMAGES = {
  hero: "https://images.unsplash.com/photo-1513407030348-c983a97b98d8?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=88&w=1800",
  tokyo: "https://images.unsplash.com/photo-1606044466411-207a9a49711f?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=88&w=1400",
  sakura: "https://images.unsplash.com/photo-1542931287-023b922fa89b?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=88&w=1200",
  campus: "https://images.unsplash.com/photo-1747581607991-c8b6aed9ec45?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=85&w=1200",
  study: "https://images.unsplash.com/photo-1763890965393-1cea435581ab?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=88&w=1200",
  group: "https://images.unsplash.com/photo-1758270704524-596810e891b5?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=88&w=1200",
  student: "https://images.unsplash.com/photo-1763890965405-a376a73dc8ed?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=88&w=900",
  student2: "https://images.unsplash.com/photo-1770235621081-030607a06cee?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=88&w=900",
  station: "https://images.unsplash.com/photo-1745666890351-f405d823c0e4?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=88&w=1000",
  train: "https://images.unsplash.com/photo-1747449010102-3a2371081871?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=88&w=1000",
  city: "https://images.unsplash.com/photo-1761292421196-362ca7eeee66?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=88&w=1200",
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
  ["Japanese Language School", "Build strong language foundations and prepare for further study or work.", IMAGES.study, "1–2 years"],
  ["Vocational / Senmon School", "Practical, industry-connected training for career-focused learners.", IMAGES.campus, "2–3 years"],
  ["Undergraduate Study", "Earn an internationally respected bachelor's degree in your chosen field.", IMAGES.group, "4 years"],
  ["Graduate Study", "Advance your expertise through master's and research opportunities.", IMAGES.city, "2+ years"],
];

export type ArticleTuple = readonly [category: string, title: string, excerpt: string, image: string, date: string];

export const ARTICLES: readonly ArticleTuple[] = [
  ["Study Guide", "How to Study in Japan from Nepal", "A practical roadmap covering pathways, admissions, documents and preparation.", IMAGES.sakura, "08 Feb 2026"],
  ["Visa", "Japan Student Visa: What Students Should Prepare", "Understand the core documents and prepare your application with confidence.", IMAGES.city, "02 Feb 2026"],
  ["Language", "Choosing a Japanese Language School", "The important questions to ask about curriculum, location, support and progression.", IMAGES.study, "24 Jan 2026"],
  ["Student Life", "Cost of Living in Japan for Students", "Plan for housing, food, transport, insurance and day-to-day expenses.", IMAGES.station, "15 Jan 2026"],
  ["Japan Life", "A Student's Guide to Life in Tokyo", "How to commute, budget, study and make the most of this remarkable city.", IMAGES.tokyo, "06 Jan 2026"],
];

export const DESTINATIONS: readonly [name: string, description: string, image: string][] = [
  ["Tokyo", "Japan's global centre for education, business and technology.", IMAGES.tokyo],
  ["Osaka", "A friendly commercial city known for energy and affordability.", IMAGES.city],
  ["Kyoto", "Renowned academics, history and creativity.", IMAGES.sakura],
  ["Nagoya", "Strong in engineering and industry.", IMAGES.train],
  ["Fukuoka", "A youthful, compact and welcoming city.", IMAGES.campus],
  ["Sapporo", "A spacious northern city with a calm lifestyle.", IMAGES.station],
];
