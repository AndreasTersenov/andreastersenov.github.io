import PageFade from "../components/PageFade";
import SectionHeader from "../components/SectionHeader";
import Reveal from "../components/Reveal";
import { repos } from "../lib/repos";

export const metadata = { title: "Repositories — Andreas Tersenov", description: "Open-source software for weak lensing and simulation-based inference." };

export default function RepositoriesPage() {
  return (
    <PageFade>
      <section className="section">
        <div className="container-1200">
          <SectionHeader title="Repositories" meta="Open-source software I author or maintain" />
          <Reveal stagger={0.08}>
            <div className="repo-grid">
              {repos.map((r) => (
                <article className="repo-card" data-reveal key={r.name}>
                  <header className="repo-head">
                    <code className="repo-name">{r.name}</code>
                  </header>
                  <p className="repo-role">{r.role}</p>
                  <p className="repo-desc">{r.desc}</p>
                  <div className="repo-tags">
                    {r.tags.map((t) => (
                      <span className="badge" key={t}>
                        {t}
                      </span>
                    ))}
                  </div>
                  <footer className="repo-foot">
                    <a className="pub-link" href={r.url} target="_blank" rel="noreferrer">
                      View on GitHub
                    </a>
                  </footer>
                </article>
              ))}
            </div>
          </Reveal>
        </div>
      </section>
    </PageFade>
  );
}
