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
          <Link href="/counselling" className="footer-cta">
            Book an appointment <ArrowRight size={16} />
          </Link>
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
          <a href="#">Privacy Policy</a>
          <a href="#">Terms &amp; Conditions</a>
        </div>
      </div>
    </footer>
  );
}
