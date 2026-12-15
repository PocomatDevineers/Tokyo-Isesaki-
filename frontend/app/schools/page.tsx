import type { Metadata } from "next";
import { SchoolsDirectory } from "@/components/schools-directory";
import { IMAGES } from "@/components/site-data";
import { CtaBand, PageHero } from "@/components/ui";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Partner Japanese Language Schools & Colleges",
  description:
    "Search and compare partner Japanese language schools and vocational colleges across Tokyo, Osaka, and Kyoto by institution type, program, and budget.",
  path: "/schools",
});

export default function SchoolsPage() {
  return (
    <>
      <PageHero
        eyebrow="Schools & Universities"
        title="Find an institution that fits your ambitions."
        text="Search and compare study options by destination, institution type, program and budget."
        image={IMAGES.campusLawn}
        path="/schools"
      />
      <SchoolsDirectory />
      <CtaBand />
    </>
  );
}
