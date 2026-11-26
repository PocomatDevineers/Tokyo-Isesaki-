import type { Metadata } from "next";
import { BlogExplorer } from "@/components/blog-explorer";
import { IMAGES } from "@/components/site-data";
import { CtaBand, PageHero } from "@/components/ui";

export const metadata: Metadata = {
  title: "Blog & Insights",
};

export default function BlogPage() {
  return (
    <>
      <PageHero
        eyebrow="Blog & Insights"
        title="Clear guidance for a confident decision."
        text="Practical resources on study pathways, visas, language, scholarships and everyday life in Japan."
        image={IMAGES.city}
      />
      <BlogExplorer />
      <CtaBand />
    </>
  );
}
