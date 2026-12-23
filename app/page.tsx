import Hero from "./components/Hero";
import AffiliationsStrip from "./components/AffiliationsStrip";
import Research from "./components/Research";
import NewsStrip from "./components/NewsStrip";
import SectionHeader from "./components/SectionHeader";
import PublicationCard from "./components/PublicationCard";
import Reveal from "./components/Reveal";
import { publications } from "./lib/publications";
import Link from "next/link";

const selected = publications.filter((p) => p.selected);

export default function HomePage() {
  return (
    <>
      <Hero />
      <AffiliationsStrip />
      <Research />
      <NewsStrip />

      <section className="section section-soft">
        <div className="container-1200">
          <SectionHeader
            title="Selected publications"
            meta={<Link href="/publications" style={{ color: "var(--accent-text)" }}>All publications</Link>}
          />
          <Reveal stagger={0.1}>
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              {selected.map((p, i) => (
                <PublicationCard key={i} pub={p} />
              ))}
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
