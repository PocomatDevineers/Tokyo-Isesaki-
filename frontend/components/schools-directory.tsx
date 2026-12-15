"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { CircleDollarSign, Clock3, MapPin, Search } from "lucide-react";
import { IMAGES } from "./site-data";
import { ButtonLink } from "./ui";

const EXTRA_FILTERS: readonly [string, readonly string[]][] = [
  ["Location", ["All locations", "Tokyo", "Osaka", "Kyoto"]],
  ["Course Type", ["All courses", "Japanese", "Business", "Technology"]],
  ["Budget", ["Any budget", "Under ¥750k", "¥750k–¥1m"]],
];

// One cover per institution card, so no photo repeats in the list.
const SCHOOL_COVERS = [
  IMAGES.campus,
  IMAGES.campusTower,
  IMAGES.campusGate,
  IMAGES.campusPath,
  IMAGES.campusModern,
  IMAGES.clockTower,
] as const;

const ALL_SCHOOLS = [1, 2, 3, 4, 5, 6].map((n, i) => ({
  name: `Partner Institution ${String(n).padStart(2, "0")}`,
  location: ["Tokyo", "Osaka", "Kyoto"][i % 3],
  type: i % 2 ? "Vocational School" : "Language School",
  course: i % 2 ? "Business, IT & Hospitality" : "Japanese Language",
  duration: i % 2 ? "2 years" : "1–2 years",
  cover: SCHOOL_COVERS[i % SCHOOL_COVERS.length],
}));

export function SchoolsDirectory() {
  const [query, setQuery] = useState("");
  const [type, setType] = useState("All types");
  const [location, setLocation] = useState("All locations");
  const [courseType, setCourseType] = useState("All courses");

  const schools = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ALL_SCHOOLS.filter((s) => {
      const matchesQuery =
        !q ||
        s.name.toLowerCase().includes(q) ||
        s.location.toLowerCase().includes(q);
      const matchesType = type === "All types" || s.type === type;
      const matchesLocation =
        location === "All locations" || s.location === location;
      const matchesCourse =
        courseType === "All courses" ||
        (courseType === "Japanese" && s.course.includes("Japanese")) ||
        (courseType === "Business" && s.course.includes("Business")) ||
        (courseType === "Technology" && s.course.includes("IT"));
      return matchesQuery && matchesType && matchesLocation && matchesCourse;
    });
  }, [query, type, location, courseType]);

  return (
    <section className="section directory">
      <div className="container">
        <div className="filter-panel">
          <label className="search-field">
            <Search />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search institutions or locations"
            />
          </label>
          <label>
            <span>Institution Type</span>
            <select value={type} onChange={(e) => setType(e.target.value)}>
              <option>All types</option>
              <option>Language School</option>
              <option>Vocational School</option>
            </select>
          </label>
          {EXTRA_FILTERS.map(([label, opts]) => (
            <label key={label}>
              <span>{label}</span>
              <select
                value={
                  label === "Location"
                    ? location
                    : label === "Course Type"
                      ? courseType
                      : undefined
                }
                onChange={
                  label === "Location"
                    ? (e) => setLocation(e.target.value)
                    : label === "Course Type"
                      ? (e) => setCourseType(e.target.value)
                      : undefined
                }
              >
                {opts.map((o) => (
                  <option key={o}>{o}</option>
                ))}
              </select>
            </label>
          ))}
        </div>
        <div className="results-head">
          <div>
            <strong>{schools.length} institutions</strong>
            <span>Based on your current filters</span>
          </div>
          <select aria-label="Sort institutions">
            <option>Recommended</option>
            <option>Tuition: low to high</option>
          </select>
        </div>
        <div className="school-grid">
          {schools.map((s) => (
            <article className="school-card" key={s.name}>
              <div className="school-cover">
                <Image
                  src={s.cover}
                  alt=""
                  fill
                  sizes="(max-width: 760px) 100vw, (max-width: 960px) 50vw, 380px"
                />
                <span>{s.type}</span>
              </div>
              <div className="card-body">
                <div className="school-logo">TI</div>
                <h3>{s.name}</h3>
                <p className="location">
                  <MapPin size={15} />
                  {s.location}, Japan
                </p>
                <p>{s.course}</p>
                <div className="school-meta">
                  <span>
                    <Clock3 />
                    {s.duration}
                  </span>
                  <span>
                    <CircleDollarSign />
                    Tuition on enquiry
                  </span>
                </div>
                <ButtonLink to="/contact" variant="secondary">
                  View details
                </ButtonLink>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
