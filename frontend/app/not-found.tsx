import type { Metadata } from "next";
import { ButtonLink, PageHero } from "@/components/ui";

export const metadata: Metadata = {
  title: "Page Not Found",
  robots: {
    index: false,
    follow: true,
  },
};

export default function NotFound() {
  return (
    <>
      <PageHero
        eyebrow="404 Not Found"
        title="The page you're looking for could not be found."
        text="It may have moved or the address might be slightly different. Explore our main pathways or speak with a counsellor."
      />
      <section className="section cream-section">
        <div className="container" style={{ textAlign: "center" }}>
          <div className="button-row" style={{ justifyContent: "center" }}>
            <ButtonLink to="/">Back to Home</ButtonLink>
            <ButtonLink to="/contact#book" variant="secondary">
              Book Free Counselling
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
