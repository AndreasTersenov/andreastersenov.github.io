import PageFade from "../components/PageFade";
import SectionHeader from "../components/SectionHeader";
import Reveal from "../components/Reveal";

export const metadata = { title: "Presentations — Andreas Tersenov", description: "Talks, seminars and posters on weak lensing, with slides." };

const SLIDES_BASE = "https://andreastersenov.github.io/talks";

type Talk = { date: string; title: string; event: string; location?: string; slug?: string };
type Poster = { date: string; title: string; event: string; location: string };
type YearGroup = { year: string; talks: Talk[] };

const groups: YearGroup[] = [
  {
    year: "2026",
    talks: [
      { date: "29 Oct 2026", title: "Trustworthy Non-Gaussian Inference for Weak-Lensing Cosmology in the Euclid Era", event: "Astronomy colloquium", location: "University of Virginia & NRAO", slug: "UVA_NRAO_colloquium" },
      { date: "16 Sep 2026", title: "Machine Learning for Non-Gaussian Weak-Lensing Cosmology", event: "Physics-Informed Machine Learning Workshop", location: "FORTH, Heraklion", slug: "PIML_FORTH_2026" },
      { date: "14 Sep 2026", title: "Trustworthy Non-Gaussian Inference for Weak-Lensing Cosmology", event: "PhD defense", location: "University of Crete", slug: "PhD_Defense_2026" },
      { date: "24–28 Aug 2026", title: "Unlocking Non-Gaussian Information in Weak Lensing", event: "COSMO-26", location: "Leiden", slug: "cosmo26" },
      { date: "16 Jun 2026", title: "Do Baryons Break Higher-Order Statistics?", event: "The Non-Gaussian Universe", location: "FORTH, Heraklion", slug: "NonGaussian_Universe_2026" },
      { date: "16 Apr 2026", title: "Reconstructing the Non-Gaussian Universe: Mass Mapping, Higher-Order Statistics, and SBI in Weak Lensing", event: "LAM coffee club", location: "Marseille", slug: "LAM_2026" },
      { date: "17 Mar 2026", title: "Reconstructing the Non-Gaussian Universe: Mass Mapping, Higher-Order Statistics, and SBI in Weak Lensing", event: "ENS scattering club", location: "Paris", slug: "ENS_seminar_2026" },
      { date: "09 Mar 2026", title: "Weak Lensing Mass Mapping, Higher-Order Statistics, and Cosmology Inference", event: "Ciela Institute", location: "Montréal", slug: "JournalClub_Montreal_2026" },
    ],
  },
  {
    year: "2025",
    talks: [
      { date: "02 Dec 2025", title: "Weak Lensing Mass Mapping and Higher-Order Statistics for Precision Cosmology", event: "PhD Day", slug: "PhD_Day_2025" },
      { date: "Fall 2025", title: "Impact of Mass-Mapping and Baryonic Effects on Cosmology Inference", event: "Euclid WL-SWG and OU-SHE meeting", location: "Marseille" },
      { date: "11 Jun 2025", title: "Impact of Weak Lensing Mass-Mapping Algorithms on Cosmology Inference", event: "COLOURS workshop", location: "Saclay", slug: "COLOURS_Saclay_2025" },
      { date: "28 Mar 2025", title: "Advanced Inference in Weak Lensing: Mass Mapping and Higher-Order Statistics for Precision Cosmology", event: "CCA · Flatiron Institute", slug: "CCA_Predoc_2025" },
      { date: "16 Jan 2025", title: "Impact of Weak Lensing Mass-Mapping Algorithms on Cosmology Inference", event: "TITAN meeting", location: "Saclay", slug: "TITAN_Saclay_2025" },
    ],
  },
  {
    year: "2024",
    talks: [
      { date: "24 Jun 2024", title: "Impact of Mass Mapping for Cosmological Parameter Estimation", event: "UNIONS meeting", location: "Paris", slug: "UNIONS_Paris_2024" },
      { date: "12 Jun 2024", title: "Mass Mapping & Higher-Order Statistics — Project Review", event: "TITAN review", slug: "TITAN_Eval_2024" },
      { date: "06 Jun 2024", title: "Impact of Mass Mapping for Cosmological Parameter Estimation", event: "TITAN meeting", location: "FORTH, Crete", slug: "TITAN_Crete_2024" },
      { date: "26 Apr 2024", title: "Journal club — paper discussion", event: "IA-FORTH journal club", slug: "AstroML_JC_Mar24" },
      { date: "Feb 2024", title: "Mass-Mapping Algorithms and Higher-Order Statistics", event: "TITAN meeting", location: "Saclay", slug: "TITAN_Saclay_2024" },
    ],
  },
];

const posters: Poster[] = [
  { date: "Fall 2025", title: "SBI for robust beyond-two-point cosmology", event: "MINOAS Workshop", location: "Heraklion" },
  { date: "Fall 2025", title: "Impact of baryonic feedback on weak-lensing higher-order statistics", event: "Beyond-Two-Point Statistics Meet Survey Systematics", location: "Kashiwa" },
  { date: "Spring 2024", title: "Impact of mass mapping algorithms on cosmology inference", event: "COSMO 21", location: "Chania" },
  { date: "Winter 2023", title: "Mass mapping and cosmology", event: "Tonale Winter School on Cosmology", location: "Tonale" },
];

export default function PresentationsPage() {
  return (
    <PageFade>
      <section className="section">
        <div className="container-1200">
          <SectionHeader
            title="Presentations"
            meta={
              <a className="pub-link" href={`${SLIDES_BASE}/`} target="_blank" rel="noreferrer">
                andreastersenov.github.io/talks ↗
              </a>
            }
          />

          {groups.map((g) => (
            <div key={g.year}>
              <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 400, fontSize: 28, letterSpacing: "-0.3px", margin: "48px 0 8px" }}>
                {g.year}
              </h3>
              <Reveal stagger={0.04}>
                <div style={{ display: "flex", flexDirection: "column" }}>
                  {g.talks.map((t) => (
                    <div className="cv-row" data-reveal key={t.date + t.title}>
                      <span className="when">{t.date}</span>
                      <div className="what">
                        <p className="role" style={{ fontSize: 18, letterSpacing: "-0.2px" }}>{t.title}</p>
                        <p className="where">{t.location ? `${t.event} · ${t.location}` : t.event}</p>
                        {t.slug && (
                          <p className="desc" style={{ marginTop: 6 }}>
                            <a className="pub-link" href={`${SLIDES_BASE}/${t.slug}/`} target="_blank" rel="noreferrer">
                              Slides ↗
                            </a>
                          </p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </Reveal>
            </div>
          ))}

          <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 400, fontSize: 28, letterSpacing: "-0.3px", margin: "48px 0 8px" }}>
            Posters
          </h3>
          <Reveal stagger={0.04}>
            {posters.map((p) => (
              <div className="cv-row" data-reveal key={p.title}>
                <span className="when">{p.date}</span>
                <div className="what">
                  <p className="role" style={{ fontSize: 18, letterSpacing: "-0.2px" }}>{p.title}</p>
                  <p className="where">{p.event} · {p.location}</p>
                </div>
              </div>
            ))}
          </Reveal>
        </div>
      </section>
    </PageFade>
  );
}
