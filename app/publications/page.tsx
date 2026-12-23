"use client";

import { useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "../lib/gsap";
import PageFade from "../components/PageFade";
import SectionHeader from "../components/SectionHeader";
import PublicationCard from "../components/PublicationCard";
import { publications } from "../lib/publications";

const years = publications.flatMap((p) => p.year ?? []);
const span = `${Math.min(...years)}–${Math.max(...years)}`;

const filters = [
  { id: "all",     label: "All" },
  { id: "lensing", label: "Weak lensing" },
  { id: "stats",   label: "Higher-order statistics" },
  { id: "ml",      label: "ML & uncertainty" },
  { id: "other",   label: "Earlier work" },
] as const;

export default function PublicationsPage() {
  const [filter, setFilter] = useState<(typeof filters)[number]["id"]>("all");
  const filtered = filter === "all" ? publications : publications.filter((p) => p.topic === filter);
  const listRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!listRef.current) return;
      const cards = listRef.current.querySelectorAll(".pub");
      gsap.fromTo(
        cards,
        { opacity: 0, y: 14 },
        { opacity: 1, y: 0, duration: 0.5, ease: "power3.out", stagger: 0.06 }
      );
    },
    { scope: listRef, dependencies: [filter] }
  );

  return (
    <PageFade>
      <section className="section">
        <div className="container-1200">
          <SectionHeader title="Publications" meta={`${publications.length} works · ${span}`} />

          <div className="filters" style={{ marginBottom: 32 }}>
            {filters.map((f) => (
              <button
                key={f.id}
                type="button"
                className={`filter ${filter === f.id ? "active" : ""}`}
                onClick={() => setFilter(f.id)}
              >
                {f.label}
              </button>
            ))}
          </div>

          <div ref={listRef} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {filtered.map((p, i) => (
              <PublicationCard key={`${filter}-${i}`} pub={p} />
            ))}
          </div>
        </div>
      </section>
    </PageFade>
  );
}
