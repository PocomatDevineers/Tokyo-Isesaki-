import type { Metadata } from "next";
import { BlogExplorer } from "@/components/blog-explorer";
import { IMAGES } from "@/components/site-data";
import { CtaBand, PageHero } from "@/components/ui";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Japan Study & Visa Blog",
  description:
    "Practical guides and insights on studying in Japan from Nepal, student visa checklists, choosing a Japanese language school, scholarships, and living costs in Japan.",
  path: "/blog",
});

export default function BlogPage() {
  return (
    <>
      <PageHero
        eyebrow="Blog & Insights"
        title="Clear guidance for a confident decision."
        text="Practical resources on study pathways, visas, language, scholarships and everyday life in Japan."
        image={IMAGES.notebook}
        path="/blog"
      />
      <BlogExplorer />
      <CtaBand />
    </>
  );
}
