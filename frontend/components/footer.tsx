import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  AtSign,
  Clock3,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { Logo } from "./logo";
import { NAV_ITEMS } from "./site-data";

type Partner = {
  name: string;
  logo: string;
  /** Partner website or Facebook page. Leave empty for a logo without a link. */
  href?: string;
};

type Contributor = {
  name: string;
  /** Profile link (e.g. LinkedIn). Leave empty for a name without a link. */
  href?: string;
};

// Partner organisations shown in the footer ("In Partnership With").
const PARTNERS: Partner[] = [
  {
    name: "Pocomat Devineers",
    logo: "/partners/pocomat-devineers.webp",
    href: "https://pocomat.com/pocomatdevineers-home",
  },
  {
    name: "Pocomat",
    logo: "/partners/pocomat.webp",
    href: "https://pocomat.com/computeracademy-home",
  },
];

// People credited in the footer ("Contributors").
const CONTRIBUTORS: Contributor[] = [
  { name: "Aditya Karki", href: "https://www.linkedin.com/in/aditya-karki-749444290/" },
  { name: "Sujal Tiwari", href: "https://www.linkedin.com/in/sujal-tiwari-b72945381/" },
  { name: "Sachin Gurung", href: "https://www.linkedin.com/in/sachin-gurung-90b45a359/" },
  { name: "Anita Poudel", href: "https://www.linkedin.com/in/anita-paudel-55300236b/" },
];

const initials = (name: string) =>
  name
    .split(" ")
    .map((part) => part[0])
    .join("");

function FooterLinks({
  title,
  items,
}: {
  title: string;
  items: readonly (readonly [string, string])[];
}) {
  return (
    <div className="footer-col">
      <h3>{title}</h3>
      {items.map(([label, href]) => (
        <Link key={label} href={href}>
          {label}
        </Link>
      ))}
    </div>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <Logo light />
          <p>
            Tokyo Isesaki International Education Foundation Pvt. Ltd. — MOEST
            2082/83 registered (Reg. No. 899) offering Japanese language
            teaching and Japan study &amp; work counselling in Pokhara.
          </p>
          <div className="socials">
            <a
              href="https://www.facebook.com/p/Tokyo-isesaki-International-education-foundation-100041318187193/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
            >
              <AtSign />
            </a>
          </div>
        </div>
        <FooterLinks title="Quick Links" items={NAV_ITEMS.slice(1, 7)} />
        <FooterLinks
          title="Our Services"
          items={[
            ["Japanese Language Teaching", "/services"],
            ["Study & Work Counselling", "/services"],
            ["Application Support", "/services"],
            ["Visa Assistance", "/services"],
            ["Scholarships", "/services"],
            ["Pre-Departure", "/services"],
          ]}
        />
        <div className="footer-col">
          <h3>Visit Our Office</h3>
          <p>
            <MapPin /> Near Baby Land, Ward 9, New Road, Pokhara, Gandaki
            Province 33700
          </p>
          <p>
            <Phone />{" "}
            <span>
              <a href="tel:+97761577526">+977 61-577526</a> /{" "}
              <a href="tel:+9779846574759">+977 984-6574759</a>
            </span>
          </p>
          <p>
            <Mail />{" "}
            <a href="mailto:tokyoisesaki88@gmail.com">
              tokyoisesaki88@gmail.com
            </a>
          </p>
          <p>
            <Clock3 /> Sunday–Friday, 6:00 AM – 6:00 PM
          </p>
          <Link href="/contact#book" className="footer-cta">
            Book an appointment <ArrowRight size={16} />
          </Link>
        </div>
      </div>
      <div className="container footer-credits">
        <figure className="footer-quote">
          <blockquote>
            <p className="footer-quote-jp" lang="ja">
              {"\u5343\u91cc\u306e\u9053\u3082\u4e00\u6b69\u304b\u3089"}
            </p>
            <p className="footer-quote-en">
              &ldquo;A journey of a thousand miles begins with a single step.&rdquo;
            </p>
          </blockquote>
          <figcaption>Japanese proverb</figcaption>
        </figure>
        <div className="footer-credit-cards">
          <section className="footer-card" aria-labelledby="footer-partners-title">
            <h3 id="footer-partners-title">In Partnership With</h3>
            <p className="footer-card-note">Trusted organisations we work alongside.</p>
            <ul className="footer-partner-list">
              {PARTNERS.map((partner) => {
                const content = (
                  <>
                    <span className="footer-partner-badge">
                      <Image
                        src={partner.logo}
                        alt={`${partner.name} logo`}
                        width={60}
                        height={60}
                      />
                    </span>
                    <span className="footer-partner-name">
                      {partner.name}
                      {partner.href ? <ArrowUpRight size={13} aria-hidden="true" /> : null}
                    </span>
                  </>
                );
                return (
                  <li key={partner.name}>
                    {partner.href ? (
                      <a
                        className="footer-partner"
                        href={partner.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${partner.name} (opens in a new tab)`}
                        title={`Visit ${partner.name}`}
                      >
                        {content}
                      </a>
                    ) : (
                      <span className="footer-partner">{content}</span>
                    )}
                  </li>
                );
              })}
            </ul>
          </section>
          <section className="footer-card" aria-labelledby="footer-contributors-title">
            <h3 id="footer-contributors-title">Contributors</h3>
            <p className="footer-card-note">With thanks to the people who contributed to this project.</p>
            <ul className="footer-contributor-list">
              {CONTRIBUTORS.map((person) => {
                const content = (
                  <>
                    <span className="contributor-initials" aria-hidden="true">
                      {initials(person.name)}
                    </span>
                    {person.name}
                    {person.href ? <ArrowUpRight size={14} aria-hidden="true" /> : null}
                  </>
                );
                return (
                  <li key={person.name}>
                    {person.href ? (
                      <a
                        className="footer-contributor"
                        href={person.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${person.name} on LinkedIn (opens in a new tab)`}
                        title={`${person.name} on LinkedIn`}
                      >
                        {content}
                      </a>
                    ) : (
                      <span className="footer-contributor">{content}</span>
                    )}
                  </li>
                );
              })}
            </ul>
          </section>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>
          © 2026 Tokyo Isesaki International Education Foundation Pvt. Ltd.
          (MOEST 2082/83 Reg. No. 899). All Rights Reserved.
        </span>
        <div>
          <a
            href="https://www.facebook.com/p/Tokyo-isesaki-International-education-foundation-100041318187193/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Facebook Page
          </a>
          <a
            href="https://www.bestforstudies.com/consultancy/tokyo-isesaki-international-education-foundation-pvt-ltd"
            target="_blank"
            rel="noopener noreferrer"
          >
            Best For Studies
          </a>
        </div>
      </div>
    </footer>
  );
}
