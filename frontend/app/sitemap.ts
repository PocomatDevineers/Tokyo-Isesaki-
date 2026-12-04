import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";

// The sitemap is built once per deploy, so this is the date the site was last published.
const LAST_MODIFIED = new Date();

const PUBLIC_ROUTES: readonly [
  path: string,
  priority: number,
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"],
][] = [
  ["/", 1.0, "weekly"],
  ["/study-in-japan", 0.9, "weekly"],
  ["/services", 0.9, "monthly"],
  ["/courses", 0.85, "monthly"],
  ["/schools", 0.85, "monthly"],
  ["/about", 0.8, "monthly"],
  ["/blog", 0.8, "weekly"],
  ["/contact", 0.9, "monthly"],
  ["/success-stories", 0.75, "monthly"],
];

export default function sitemap(): MetadataRoute.Sitemap {
  return PUBLIC_ROUTES.map(([path, priority, changeFrequency]) => ({
    url: path === "/" ? SITE_URL : `${SITE_URL}${path}`,
    lastModified: LAST_MODIFIED,
    changeFrequency,
    priority,
  }));
}
