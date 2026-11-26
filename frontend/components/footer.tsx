import Link from "next/link";
import {
  ArrowRight,
  AtSign,
  Camera,
  Clock3,
  Mail,
  MapPin,
  Phone,
  Play,
  Video,
} from "lucide-react";
import { Logo } from "./header";
import { NAV_ITEMS } from "./site-data";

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
            Guiding ambitious Nepali students toward trusted education pathways
            and a confident future in Japan.
          </p>
          <div className="socials">
            <a href="#" aria-label="Facebook">
              <AtSign />
            </a>
            <a href="#" aria-label="Instagram">
              <Camera />
            </a>
            <a href="#" aria-label="TikTok">
              <Play />
            </a>
            <a href="#" aria-label="YouTube">
              <Video />
            </a>
          </div>
        </div>
        <FooterLinks title="Quick Links" items={NAV_ITEMS.slice(1, 7)} />
        <FooterLinks
          title="Our Services"
          items={[
            ["Student Counselling", "/services"],
            ["Application Support", "/services"],
            ["Visa Assistance", "/services"],
            ["Language Guidance", "/services"],
            ["Scholarships", "/services"],
            ["Pre-Departure", "/services"],
          ]}
        />
        <div className="footer-col">
          <h3>Visit Our Office</h3>
          <p>
            <MapPin /> Mahendrapool, Pokhara, Nepal
          </p>
          <p>
            <Phone /> +977 01 400 0000
          </p>
          <p>
            <Mail /> hello@tokyoishashaki.com
          </p>
          <p>
            <Clock3 /> Sun–Fri, 9:30 AM–5:30 PM
          </p>
          <Link href="/counselling" className="footer-cta">
            Book an appointment <ArrowRight size={16} />
          </Link>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© 2026 Tokyo Ishashaki. All Rights Reserved.</span>
        <div>
          <a href="#">Privacy Policy</a>
          <a href="#">Terms &amp; Conditions</a>
        </div>
      </div>
    </footer>
  );
}
