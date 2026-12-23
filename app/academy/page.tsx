import PageFade from "../components/PageFade";
import SectionHeader from "../components/SectionHeader";
import Reveal from "../components/Reveal";

export const metadata = { title: "AstroStat Academy — Andreas Tersenov" };

type School = { when: string; title: string; venue: string; role: string; site: string; materials?: string };

const ACADEMY = "https://www.astrostat.academy";

const editions: School[] = [
  { when: "Jul 2026", title: "AstroStat School, Rome", venue: "dotcampus, Rome", role: "Organiser", site: "https://astrostat-academy.github.io/website-school-7/", materials: "https://github.com/AstroStat-Academy/astrostat-school-7" },
  { when: "Jun 2026", title: "AstroStat School, New York", venue: "CUNY Graduate Center, New York", role: "Organiser and lecturer", site: "https://astrostat-academy.github.io/website-school-8/", materials: "https://github.com/AstroStat-Academy/astrostat-school-8" },
  { when: "Nov 2025", title: "Winter School for AstroStatistics", venue: "SAASST, Sharjah", role: "SOC and lecturer", site: "https://www.sharjah.ac.ae/ssah/astrostat2025" },
  { when: "Jun 2025", title: "Astrostatistics Summer School in Crete", venue: "FORTH, Heraklion", role: "Co-organiser and lecturer", site: "https://astro.physics.uoc.gr/Conferences/Astrostatistics_School_Crete_2025/", materials: "https://github.com/astrostatistics-in-crete/2025_summer_school" },
  { when: "Jul 2024", title: "Astrostatistics Summer School in Crete", venue: "FORTH, Heraklion", role: "Co-organiser and lecturer", site: "https://astro.physics.uoc.gr/Conferences/Astrostatistics_School_Crete_2024/", materials: "https://github.com/astrostatistics-in-crete/2024_summer_school" },
];

export default function AcademyPage() {
  return (
    <PageFade>
      <section className="section">
        <div className="container-1200">
          <SectionHeader
            title="AstroStat Academy"
            meta={
              <a className="pub-link" href={ACADEMY} target="_blank" rel="noreferrer">
                astrostat.academy ↗
              </a>
            }
          />

          <div style={{ display: "grid", gap: 16, maxWidth: 680 }}>
            <p>
              I am a co-founder of the AstroStat Academy and a member of its administration board.
              The Academy teaches statistics and machine learning to researchers, mostly through
              week-long schools that pair lectures with hands-on Python notebooks.
            </p>
            <p>
              The AstroStat School has run eight editions since 2019, with participants from more
              than 60 countries. The Academy also organises hackathons and offers statistical
              consulting.
            </p>
          </div>

          <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 400, fontSize: 28, letterSpacing: "-0.3px", margin: "48px 0 8px" }}>
            Recent editions
          </h3>
          <Reveal stagger={0.04}>
            {editions.map((s) => (
              <div className="cv-row" data-reveal key={s.site}>
                <span className="when">{s.when}</span>
                <div className="what">
                  <p className="role">{s.title}</p>
                  <p className="where">{s.role} · {s.venue}</p>
                  <p className="desc" style={{ display: "flex", gap: 16 }}>
                    <a className="pub-link" href={s.site} target="_blank" rel="noreferrer">Website ↗</a>
                    {s.materials && (
                      <a className="pub-link" href={s.materials} target="_blank" rel="noreferrer">Materials ↗</a>
                    )}
                  </p>
                </div>
              </div>
            ))}
          </Reveal>
          <p style={{ marginTop: 32 }}>
            <a className="pub-link" href={`${ACADEMY}/schools/`} target="_blank" rel="noreferrer">All editions ↗</a>
          </p>
        </div>
      </section>
    </PageFade>
  );
}
