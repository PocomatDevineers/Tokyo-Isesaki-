import type { Metadata } from "next";
import {
  ArrowRight,
  CalendarDays,
  Check,
  FileCheck2,
  FileText,
  MessageCircle,
  type LucideIcon,
} from "lucide-react";
import { ButtonLink } from "@/components/ui";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Student Portal",
  description: "Tokyo Isesaki student application progress dashboard.",
  path: "/portal",
  noIndex: true,
});

const PORTAL_CARDS: readonly [LucideIcon, string, string, string][] = [
  [FileCheck2, "Application Status", "Institution review", "60%"],
  [FileText, "Documents", "8 of 11 complete", "72%"],
  [CalendarDays, "Next Appointment", "18 Feb · 2:00 PM", ""],
  [MessageCircle, "Messages", "2 unread messages", ""],
];

const PROGRESS_STEPS = [
  "Counselling completed",
  "Study path confirmed",
  "Institution selected",
  "Documents prepared",
  "Application submitted",
  "Institution decision",
  "Visa preparation",
  "Pre-departure",
] as const;

export default function PortalPage() {
  return (
    <section className="portal-page">
      <div className="portal-top">
        <div>
          <span>Student Portal</span>
          <h1>Good morning, Aarati.</h1>
          <p>Here&apos;s what&apos;s happening with your Japan study journey.</p>
        </div>
        <ButtonLink to="/contact" variant="secondary">
          Message counsellor
        </ButtonLink>
      </div>
      <div className="portal-cards">
        {PORTAL_CARDS.map(([Icon, t, d, p]) => (
          <article key={t}>
            <div className="icon-box">
              <Icon />
            </div>
            <span>{t}</span>
            <h3>{d}</h3>
            {p && (
              <div className="progress">
                <i style={{ width: p }} />
                <small>{p}</small>
              </div>
            )}
            <a href="#">
              View details <ArrowRight size={15} />
            </a>
          </article>
        ))}
      </div>
      <div className="portal-main">
        <article>
          <div className="portal-heading">
            <div>
              <span>Application progress</span>
              <h2>Japanese Language Program · Tokyo</h2>
            </div>
            <strong>5 of 8 steps</strong>
          </div>
          <div className="progress-list">
            {PROGRESS_STEPS.map((x, i) => (
              <div className={i < 5 ? "done" : ""} key={x}>
                <span>{i < 5 ? <Check /> : i + 1}</span>
                <p>{x}</p>
                <small>
                  {i < 5 ? "Completed" : i === 5 ? "In progress" : "Upcoming"}
                </small>
              </div>
            ))}
          </div>
        </article>
        <aside>
          <h2>Upcoming</h2>
          <div className="appointment">
            <CalendarDays />
            <div>
              <span>Document review</span>
              <strong>18 February, 2:00 PM</strong>
              <small>With Maya Shrestha</small>
            </div>
          </div>
          <h2>Recent notifications</h2>
          {[
            "Your passport copy was approved.",
            "New message from your counsellor.",
            "Financial documents checklist updated.",
          ].map((x) => (
            <p className="notification" key={x}>
              <span />
              {x}
            </p>
          ))}
        </aside>
      </div>
    </section>
  );
}
