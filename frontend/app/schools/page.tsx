import type { Metadata } from "next";
import { SchoolsDirectory } from "@/components/schools-directory";
import { IMAGES } from "@/components/site-data";
import { CtaBand, PageHero } from "@/components/ui";

export const metadata: Metadata = {
  title: "Schools & Universities",
};

export default function SchoolsPage() {
  return (
    <>
      <PageHero
        eyebrow="Schools & Universities"
        title="Find an institution that fits your ambitions."
        text="Search and compare study options by destination, institution type, program and budget."
        image={IMAGES.campus}
      />
      <SchoolsDirectory />
      <CtaBand />
    </>
  );
}
