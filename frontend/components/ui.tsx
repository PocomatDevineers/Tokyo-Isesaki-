import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronRight } from "lucide-react";
import { getBreadcrumbJsonLd } from "@/lib/seo";
import { IMAGES, type ArticleTuple } from "./site-data";

export function ButtonLink({
  children,
  to = "/contact#book",
  variant = "primary",
}: {
  children: ReactNode;
  to?: string;
  variant?: "primary" | "secondary" | "outline" | "white";
}) {
  return (
    <Link className={`btn btn-${variant}`} href={to}>
      {children}
      <ArrowRight size={18} />
    </Link>
  );
}

export function SectionTitle({
  eyebrow,
  title,
  text,
  center = false,
  light = false,
}: {
  eyebrow?: string;
  title: string;
  text?: string;
  center?: boolean;
  light?: boolean;
}) {
  return (
    <div
      className={`section-title ${center ? "center" : ""} ${light ? "light" : ""}`}
    >
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  );
}

export function PageHero({
  eyebrow,
  title,
  text,
  image = IMAGES.tokyo,
  imageAlt = "",
  imagePosition,
  path,
}: {
  eyebrow: string;
  title: string;
  text: string;
  image?: string;
  /** Leave empty when the hero photo is only decoration. */
  imageAlt?: string;
  /** Which part of the photo stays visible in the wide, short banner
   *  (CSS object-position, e.g. "50% 70%"). Defaults to the centre. */
  imagePosition?: string;
  path?: string;
}) {
  const breadcrumbJsonLd = path
    ? JSON.stringify(getBreadcrumbJsonLd(eyebrow, path))
    : null;

  return (
    <section className="page-hero">
      {breadcrumbJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: breadcrumbJsonLd }}
        />
      )}
      <Image
        src={image}
        alt={imageAlt}
        fill
        loading="eager"
        fetchPriority="high"
        sizes="100vw"
        style={imagePosition ? { objectPosition: imagePosition } : undefined}
      />
      <div className="page-hero-overlay" />
      <div className="sun-disc" />
      <span className="page-hero-jp" aria-hidden="true">
        東京 ・ 日本
      </span>
      <div className="container page-hero-content">
        <span className="eyebrow light-pill">{eyebrow}</span>
        <h1>{title}</h1>
        <p>{text}</p>
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <ChevronRight size={15} aria-hidden="true" />
          <span aria-current="page">{eyebrow}</span>
        </nav>
      </div>
    </section>
  );
}

export function CtaBand() {
  return (
    <section className="cta-band">
      <div className="pattern" />
      <div className="container cta-inner">
        <div>
          <span className="eyebrow light-pill">Your future is waiting</span>
          <h2>Ready to start your Japan journey?</h2>
          <p>
            Talk to our counsellors and discover the study pathway that fits
            your goals.
          </p>
        </div>
        <div className="button-row">
          <ButtonLink variant="white">Book Free Counselling</ButtonLink>
          <ButtonLink to="/contact" variant="outline">
            Contact Us
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}

export function ArticleCard({
  article: [cat, title, text, img, date],
}: {
  article: ArticleTuple;
}) {
  return (
    <article className="article-card">
      <div className="image-wrap">
        <Image
          src={img}
          alt={title}
          fill
          sizes="(max-width: 760px) 100vw, (max-width: 960px) 50vw, 380px"
        />
        <span>{cat}</span>
      </div>
      <div className="card-body">
        <small>{date} · 6 min read</small>
        <h3>{title}</h3>
        <p>{text}</p>
        <Link href="/blog">
          Read article <ArrowRight size={16} />
        </Link>
      </div>
    </article>
  );
}
