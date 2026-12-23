import PageFade from "../components/PageFade";
import SectionHeader from "../components/SectionHeader";
import Reveal from "../components/Reveal";

export const metadata = { title: "Teaching — Andreas Tersenov" };

type Row = { when: string; role: string; where: string; desc?: string };

const schools: Row[] = [
  { when: "July 2026",  role: "Organiser, AstroStat School, Rome", where: "dotcampus, Rome, Italy" },
  { when: "June 2026",  role: "Organiser and lecturer, AstroStat School, New York", where: "CUNY Graduate Center, New York, USA", desc: "Introduction to Bayesian inference, advanced sampling, and deep learning: lectures and hands-on tutorials." },
  { when: "Nov 2025",   role: "SOC and lecturer, Winter School for AstroStatistics", where: "SAASST, Sharjah, United Arab Emirates", desc: "Introduction to Bayesian inference, advanced sampling, and simulation-based inference: lectures and hands-on tutorials." },
  { when: "June 2025",  role: "Co-organiser and lecturer, Astrostatistics Summer School in Crete", where: "FORTH, Heraklion", desc: "MCMC and advanced sampling, simulation-based inference. About 35 participants selected from ~150 applicants across ~20 countries." },
  { when: "July 2024",  role: "Co-organiser and lecturer, Astrostatistics Summer School in Crete", where: "FORTH, Heraklion", desc: "Introduction to Bayesian inference, Bayesian model selection, simulation-based inference." },
];

const courses: Row[] = [
  { when: "Fall 2024",  role: "Assistant lecturer, Introduction to Data Science and Machine Learning", where: "University of Crete, undergraduate", desc: "Core ML lectures, supplementary advanced topics, weekly hands-on coding assignments, final-project mentorship." },
  { when: "Fall 2022, Spring 2022, Spring 2020", role: "Teaching assistant, Undergraduate physics laboratories", where: "University of Crete", desc: "Advanced Physics Lab I, Physics Lab III (Optics), Physics Lab II (Electricity)." },
];

function RowSection({ title, rows }: { title: string; rows: Row[] }) {
  return (
    <>
      <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 400, fontSize: 28, letterSpacing: "-0.3px", margin: "48px 0 8px" }}>
        {title}
      </h3>
      <Reveal stagger={0.05}>
        {rows.map((r, i) => (
          <div className="cv-row" data-reveal key={i}>
            <span className="when">{r.when}</span>
            <div className="what">
              <p className="role">{r.role}</p>
              <p className="where">{r.where}</p>
              {r.desc && <p className="desc">{r.desc}</p>}
            </div>
          </div>
        ))}
      </Reveal>
    </>
  );
}

export default function TeachingPage() {
  return (
    <PageFade>
      <section className="section">
        <div className="container-1200">
          <SectionHeader title="Teaching" />

          <RowSection title="Schools organised and lectured" rows={schools} />
          <RowSection title="University courses" rows={courses} />
        </div>
      </section>
    </PageFade>
  );
}
