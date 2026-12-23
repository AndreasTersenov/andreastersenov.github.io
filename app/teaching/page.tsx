import PageFade from "../components/PageFade";
import SectionHeader from "../components/SectionHeader";
import Reveal from "../components/Reveal";

export const metadata = {
  title: "Teaching — Andreas Tersenov",
  description: "AstroStat Academy schools and university courses in statistics and machine learning.",
};

const ACADEMY = "https://www.astrostat.academy";
const CRETE = "https://astro.physics.uoc.gr/Conferences/Astrostatistics_School_Crete";

type Row = { when: string; title: string; where: string; desc?: string; site?: string; materials?: string };

const schools: Row[] = [
  {
    when: "July 2026",
    title: "AstroStat School, Rome",
    where: "Organiser, dotcampus, Rome, Italy",
    site: "https://astrostat-academy.github.io/website-school-7/",
    materials: "https://github.com/AstroStat-Academy/astrostat-school-7",
  },
  {
    when: "June 2026",
    title: "AstroStat School, New York",
    where: "Organiser and lecturer, CUNY Graduate Center, New York, USA",
    desc: "Bayesian inference, advanced sampling, deep learning.",
    site: "https://astrostat-academy.github.io/website-school-8/",
    materials: "https://github.com/AstroStat-Academy/astrostat-school-8",
  },
  {
    when: "Nov 2025",
    title: "Winter School for AstroStatistics",
    where: "SOC and lecturer, SAASST, Sharjah, United Arab Emirates",
    desc: "Bayesian inference, advanced sampling, simulation-based inference.",
    site: "https://www.sharjah.ac.ae/ssah/astrostat2025",
  },
  {
    when: "June 2025",
    title: "Astrostatistics Summer School in Crete",
    where: "Co-organiser and lecturer, FORTH, Heraklion, Greece",
    desc: "MCMC and advanced sampling, simulation-based inference. About 35 participants selected from ~150 applicants across ~20 countries.",
    site: `${CRETE}_2025/`,
    materials: "https://github.com/astrostatistics-in-crete/2025_summer_school",
  },
  {
    when: "July 2024",
    title: "Astrostatistics Summer School in Crete",
    where: "Co-organiser and lecturer, FORTH, Heraklion, Greece",
    desc: "Bayesian inference, Bayesian model selection, simulation-based inference.",
    site: `${CRETE}_2024/`,
    materials: "https://github.com/astrostatistics-in-crete/2024_summer_school",
  },
];

const courses: Row[] = [
  {
    when: "Fall 2024",
    title: "Introduction to Data Science and Machine Learning",
    where: "Assistant lecturer, University of Crete, undergraduate",
    desc: "Core ML lectures, supplementary advanced topics, weekly hands-on coding assignments, final-project mentorship.",
  },
  {
    when: "Fall 2022, Spring 2022, Spring 2020",
    title: "Undergraduate physics laboratories",
    where: "Teaching assistant, University of Crete",
    desc: "Advanced Physics Lab I, Physics Lab III (Optics), Physics Lab II (Electricity).",
  },
];

const h3 = { fontFamily: "var(--font-display)", fontWeight: "var(--heading-weight)", fontSize: 26, letterSpacing: "-0.01em", margin: "48px 0 8px" } as const;

function Rows({ rows }: { rows: Row[] }) {
  return (
    <Reveal stagger={0.05}>
      {rows.map((r) => (
        <div className="cv-row" data-reveal key={r.when + r.title}>
          <span className="when">{r.when}</span>
          <div className="what">
            <p className="role">{r.title}</p>
            <p className="where">{r.where}</p>
            {r.desc && <p className="desc">{r.desc}</p>}
            {r.site && (
              <p className="desc" style={{ display: "flex", gap: 16, marginTop: 6 }}>
                <a className="pub-link" href={r.site} target="_blank" rel="noreferrer">Website</a>
                {r.materials && (
                  <a className="pub-link" href={r.materials} target="_blank" rel="noreferrer">Materials</a>
                )}
              </p>
            )}
          </div>
        </div>
      ))}
    </Reveal>
  );
}

export default function TeachingPage() {
  return (
    <PageFade>
      <section className="section">
        <div className="container-1200">
          <SectionHeader
            title="Teaching"
            meta={
              <a className="pub-link" href={ACADEMY} target="_blank" rel="noreferrer">
                astrostat.academy
              </a>
            }
          />

          <p style={{ maxWidth: 680 }}>
            I am a co-founder of the{" "}
            <a href={ACADEMY} target="_blank" rel="noreferrer">AstroStat Academy</a> and a member of its
            administration board. The Academy teaches statistics and machine learning to researchers,
            mostly through week-long schools that pair lectures with hands-on Python notebooks. The
            AstroStat School has run eight editions since 2019, with participants from more than 60
            countries.
          </p>

          <h3 style={h3}>Schools</h3>
          <Rows rows={schools} />

          <h3 style={h3}>University courses</h3>
          <Rows rows={courses} />
        </div>
      </section>
    </PageFade>
  );
}
