import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  CheckCircle2,
  Clock3,
  MapPin,
} from "lucide-react";
import { ARTICLES, IMAGES, PATHWAYS, SERVICES } from "@/components/site-data";
import {
  ArticleCard,
  ButtonLink,
  CtaBand,
  SectionTitle,
} from "@/components/ui";

// Hero check list. The IELTS line is still to be confirmed by the client:
// delete it if IELTS / English classes are not offered.
const HERO_POINTS = [
  "Japanese language, NAT and JLPT preparation classes",
  "Apply to the college and city of your choice",
  "IELTS and English language classes",
] as const;

const STATS: readonly [string, string][] = [
  ["10+", "Years in Japanese language education"],
  ["Free", "First counselling session"],
  // Non-breaking spaces keep each "·" with the word before it when the line wraps.
  ["NAT\u00a0· JLPT\u00a0· J-CERT", "Language exam preparation"],
  ["MOEST 899", "Registered with the Ministry of Education"],
];

// Short message cards; the full messages live only on the About page.
// [name, role, photo, width, height, alt, quote, link]
const MESSAGE_CARDS: readonly [
  string,
  string,
  string,
  number,
  number,
  string,
  string,
  string,
][] = [
  [
    "Raju Gautam",
    "Managing Director",
    "/images/raju-gautam.webp",
    380,
    475,
    "Raju Gautam, Managing Director",
    "Our mission is not simply to teach the Japanese language; it is to turn students' dreams into reality.",
    "/about#md-message",
  ],
  [
    "Mrs. Bhagawati Bhandari Gautam",
    "Counsellor and Documentation Officer",
    "/images/bhagawati-bhandari-gautam.webp",
    580,
    725,
    "Mrs. Bhagawati Bhandari Gautam, Counsellor and Documentation Officer",
    "If you are serious, disciplined and ready to learn, a wonderful future is waiting for you in Japan.",
    "/about#counsellor-message",
  ],
];

const POPULAR_DESTINATIONS: readonly [string, string, string][] = [
  ["Tokyo", IMAGES.tokyo, "Global, fast-paced, connected"],
  ["Kyoto", IMAGES.kyoto, "Historic, creative, inspiring"],
  ["Osaka", IMAGES.osaka, "Friendly, vibrant, entrepreneurial"],
  ["Nagoya", IMAGES.nagoya, "Innovative, practical, affordable"],
  ["Fukuoka", IMAGES.fukuoka, "Relaxed, youthful, welcoming"],
];

const TIMELINE_STEPS = [
  "Free counselling",
  "Choose your path",
  "Select institution",
  "Prepare documents",
  "Submit application",
  "Visa preparation",
  "Pre-departure",
  "Begin your journey",
] as const;

export default function HomePage() {
  return (
    <>
      <section className="home-hero">
        <div className="hero-image">
          <Image
            src="/images/orientation-farewell-students.webp"
            alt="Tokyo Isesaki students and staff at the Orientation and Farewell Programme"
            fill
            loading="eager"
            fetchPriority="high"
            sizes="100vw"
          />
          <div className="hero-overlay" />
        </div>
        <div className="hero-sun" />
        <span className="hero-route" aria-hidden="true">
          POKHARA <i /> TOKYO
        </span>
        <div className="container hero-content">
          <span className="eyebrow light-pill">
            MOEST 2072/73 Registered · Reg. No. 899
          </span>
          <div className="hero-eyebrow-ne">
            <span lang="ne">जापान जानको लागि विश्वासिलो इन्स्टिच्युट</span>
            <span className="visually-hidden">
              {" "}
              (A trusted institute for going to Japan)
            </span>
          </div>
          <h1>
            Study in <span>Japan</span>
          </h1>
          <p>A world of opportunity is waiting for you in Japan.</p>
          <ul className="hero-points">
            {HERO_POINTS.map((point) => (
              <li key={point}>
                <CheckCircle2 aria-hidden="true" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
          <div className="button-row">
            <ButtonLink>Get Free Counselling</ButtonLink>
            <ButtonLink to="/study-in-japan" variant="white">
              Explore Study in Japan
            </ButtonLink>
          </div>
          <div className="hero-trust">
            <div className="avatar-stack">
              <Image
                src={IMAGES.student}
                alt=""
                width={40}
                height={40}
                loading="eager"
                sizes="40px"
              />
              <Image
                src={IMAGES.student2}
                alt=""
                width={40}
                height={40}
                loading="eager"
                sizes="40px"
              />
              <span>10+</span>
            </div>
            <p>
              <strong>Years of guidance</strong>
              <br />
              helping Nepali students turn Japan study &amp; career dreams
              into reality.
            </p>
          </div>
        </div>
        <div className="hero-note">
          <BadgeCheck />
          <div>
            <strong>MOEST 2072/73 Registered</strong>
            <small>Reg. No. 899 · Pokhara, Nepal</small>
          </div>
        </div>
      </section>

      <section className="stats-section">
        <div className="container stats-grid msg-stats">
          {STATS.map(([n, l]) => (
            <div className="stat" key={l}>
              <strong>{n}</strong>
              <span>{l}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="section cream-section">
        <div className="container">
          <SectionTitle
            center
            eyebrow="Why Tokyo Isesaki"
            title="Guidance that goes beyond applications"
            text="A knowledgeable, caring team and a clear process help you make every decision with confidence."
          />
          <div className="feature-grid">
            {SERVICES.slice(0, 6).map(([Icon, title, text], i) => (
              <article className="feature-card" key={title}>
                <span className="feature-number">0{i + 1}</span>
                <div className="icon-box">
                  <Icon />
                </div>
                <h3>{title}</h3>
                <p>{text}</p>
                <Link href="/services">
                  Learn more
                  <span className="visually-hidden"> about {title}</span>
                  <ArrowRight size={16} />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container split-layout">
          <div className="image-composition">
            <Image
              className="main-image"
              src={IMAGES.pagodaFuji}
              alt="Chureito Pagoda overlooking Fujiyoshida with Mount Fuji behind"
              width={800}
              height={600}
              sizes="(max-width: 760px) 100vw, 540px"
            />
            <Image
              className="floating-image"
              src={IMAGES.autumnGarden}
              alt="Japanese garden pond in autumn colours"
              width={480}
              height={320}
              sizes="(max-width: 760px) 42vw, 240px"
            />
            <div className="vertical-japanese">日本で学ぶ</div>
          </div>
          <div>
            <SectionTitle
              eyebrow="Study in Japan"
              title="Build your future in a country of possibility"
              text="Japan combines world-class education, safe cities, innovation and rich culture—giving international students the confidence to grow."
            />
            <div className="check-list">
              {[
                "Globally respected education",
                "Career opportunities in growing industries",
                "Safe, connected and welcoming cities",
                "Unique culture and student life",
              ].map((x) => (
                <div key={x}>
                  <CheckCircle2 />
                  <span>{x}</span>
                </div>
              ))}
            </div>
            <ButtonLink to="/study-in-japan">Explore Study in Japan</ButtonLink>
          </div>
        </div>
      </section>

      <section className="section dark-section">
        <div className="container">
          <div className="title-row">
            <SectionTitle
              light
              eyebrow="Popular destinations"
              title="Find your place in Japan"
              text="Every destination offers a distinct student experience."
            />
            <ButtonLink to="/study-in-japan" variant="outline">
              View all cities
            </ButtonLink>
          </div>
          <div className="destination-row">
            {POPULAR_DESTINATIONS.map(([name, img, tag], i) => (
              <article className="destination-card" key={name}>
                <Image
                  src={img}
                  alt={name}
                  fill
                  sizes="(max-width: 760px) 100vw, (max-width: 1240px) 230px, 240px"
                />
                <div>
                  <span>0{i + 1}</span>
                  <h3>{name}</h3>
                  <p>{tag}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionTitle
            center
            eyebrow="Study pathways"
            title="Find the right path for you"
            text="Whatever your starting point, there is a practical route toward your future in Japan."
          />
          <div className="pathway-grid">
            {PATHWAYS.map(([title, text, img, time]) => (
              <article className="image-card" key={title}>
                <div className="image-wrap">
                  <Image
                    src={img}
                    alt={`${title} in Japan`}
                    fill
                    sizes="(max-width: 760px) 100vw, (max-width: 1240px) 50vw, 280px"
                  />
                  <span className="duration">
                    <Clock3 size={14} />
                    {time}
                  </span>
                </div>
                <div className="card-body">
                  <h3>{title}</h3>
                  <p>{text}</p>
                  <Link href="/courses">
                    Explore pathway <ArrowRight size={16} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section cream-section">
        <div className="container">
          <div className="title-row">
            <SectionTitle
              eyebrow="Complete student support"
              title="Everything you need, under one roof"
              text="Clear answers and hands-on help at every step."
            />
            <ButtonLink to="/services" variant="secondary">
              View all services
            </ButtonLink>
          </div>
          <div className="service-strip">
            {SERVICES.slice(6).map(([Icon, title, text]) => (
              <article key={title}>
                <Icon />
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section process-section">
        <div className="container">
          <SectionTitle
            center
            eyebrow="Your journey, simplified"
            title="How it works"
            text="A transparent eight-step process keeps you informed and prepared."
          />
          <div className="timeline">
            {TIMELINE_STEPS.map((x, i) => (
              <div className="timeline-step" key={x}>
                <span>{String(i + 1).padStart(2, "0")}</span>
                <h3>{x}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionTitle
            center
            eyebrow="Our network"
            title="Partner schools & institutions"
            text="Final recommendations are always based on your profile and goals."
          />
          <div className="partner-grid">
            {[1, 2, 3, 4].map((i) => (
              <article className="partner-card" key={i}>
                <div className="partner-logo">
                  TI<span>{i}</span>
                </div>
                <div>
                  <h3>Partner Institution {String(i).padStart(2, "0")}</h3>
                  <p>
                    <MapPin size={15} /> Japan · Language &amp; career programs
                  </p>
                  <Link href="/schools">
                    View institution <ArrowRight size={15} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section cream-section msg-section">
        <div className="container">
          <SectionTitle
            center
            eyebrow="Messages from our team"
            title="Guidance from the people who lead us"
          />
          <div className="msg-cards">
            {MESSAGE_CARDS.map(([name, role, img, w, h, alt, quote, href]) => (
              <article className="msg-card" key={name}>
                <div className="msg-card-photo">
                  <Image
                    src={img}
                    alt={alt}
                    width={w}
                    height={h}
                    sizes="(max-width: 360px) calc(100vw - 28px), 320px"
                  />
                </div>
                <div className="msg-card-body">
                  <h3>{name}</h3>
                  <p className="msg-card-role">{role}</p>
                  <blockquote className="msg-card-quote">
                    <p>“{quote}”</p>
                  </blockquote>
                  <Link className="msg-card-link" href={href}>
                    Read full message
                    <span className="visually-hidden"> from {name}</span>
                    <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionTitle
            center
            eyebrow="Beyond the classroom"
            title="Life as a student in Japan"
            text="Everyday life is part of the learning—from your first train ride to your new neighbourhood."
          />
          <div className="life-collage">
            <figure className="large">
              <Image
                src={IMAGES.shinkansen}
                alt="Shinkansen bullet train arriving at a station platform"
                fill
                sizes="(max-width: 760px) 100vw, 450px"
              />
              <figcaption>Connected cities</figcaption>
            </figure>
            <figure>
              <Image
                src={IMAGES.library}
                alt="Students studying together in a library"
                fill
                sizes="(max-width: 760px) 50vw, 360px"
              />
              <figcaption>Focused learning</figcaption>
            </figure>
            <figure>
              <Image
                src={IMAGES.lanternFestival}
                alt="Glowing paper lanterns at a Japanese night festival"
                fill
                sizes="(max-width: 760px) 50vw, 360px"
              />
              <figcaption>Culture &amp; seasons</figcaption>
            </figure>
            <figure className="wide">
              <Image
                src={IMAGES.shibuyaCrossing}
                alt="Crowds crossing the Shibuya scramble crossing in Tokyo"
                fill
                sizes="(max-width: 760px) 100vw, 720px"
              />
              <figcaption>Explore Japan</figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className="section cream-section">
        <div className="container">
          <div className="title-row">
            <SectionTitle
              eyebrow="Insights & guidance"
              title="Latest from Tokyo Isesaki"
              text="Practical, honest information to help you plan well."
            />
            <ButtonLink to="/blog" variant="secondary">
              Visit our blog
            </ButtonLink>
          </div>
          <div className="article-grid">
            {ARTICLES.slice(0, 3).map((a) => (
              <ArticleCard key={a[1]} article={a} />
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
