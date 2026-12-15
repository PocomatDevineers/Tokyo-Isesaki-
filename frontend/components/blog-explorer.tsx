"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { CalendarDays, Search } from "lucide-react";
import { ARTICLES, IMAGES } from "./site-data";
import { ArticleCard, ButtonLink } from "./ui";

const CATEGORIES = [
  "All",
  "Study in Japan",
  "Visa",
  "Scholarships",
  "Japanese Language",
  "Student Life",
  "Career",
] as const;

export function BlogExplorer() {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ARTICLES.filter((a) => {
      if (q && !a[1].toLowerCase().includes(q)) return false;
      if (activeCategory === "All") return true;
      if (activeCategory === "Study in Japan") {
        return a[0] === "Study Guide" || a[0] === "Japan Life";
      }
      if (activeCategory === "Japanese Language") {
        return a[0] === "Language";
      }
      return a[0] === activeCategory;
    });
  }, [query, activeCategory]);

  return (
    <section className="section">
      <div className="container">
        <article className="featured-article">
          <Image
            src={IMAGES.fujiSunset}
            alt="Snow-capped Mount Fuji under a clear evening sky"
            width={800}
            height={560}
            sizes="(max-width: 960px) 100vw, 620px"
          />
          <div>
            <span className="eyebrow">Featured guide</span>
            <h2>How to plan your study journey to Japan in 2026</h2>
            <p>
              A complete introduction to choosing your pathway, building a
              realistic budget, preparing documents and creating a strong
              timeline.
            </p>
            <div className="article-byline">
              <CalendarDays /> 12 Feb 2026 · 10 min read
            </div>
            <ButtonLink to="/contact" variant="secondary">
              Read full guide
            </ButtonLink>
          </div>
        </article>
        <div className="blog-toolbar">
          <div className="categories">
            {CATEGORIES.map((x) => (
              <button
                type="button"
                className={x === activeCategory ? "active" : ""}
                key={x}
                onClick={() => setActiveCategory(x)}
              >
                {x}
              </button>
            ))}
          </div>
          <label className="search-field">
            <Search />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search articles"
            />
          </label>
        </div>
        <div className="article-grid">
          {filtered.map((a) => (
            <ArticleCard key={a[1]} article={a} />
          ))}
        </div>
      </div>
    </section>
  );
}
