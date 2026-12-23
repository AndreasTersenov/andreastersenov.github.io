import Link from "next/link";
import PageFade from "../components/PageFade";
import SectionHeader from "../components/SectionHeader";
import Reveal from "../components/Reveal";

export const metadata = { title: "Blog — Andreas Tersenov", description: "Essays and research notes on cosmology, inference and AI." };

type Post = { title: string; excerpt: string; date: string; tag: string; href: string };

const posts: Post[] = [
  {
    title: "What does it take to discover science?",
    excerpt:
      "Language models are already good at searching within an existing scientific description. The harder thing is deciding when that description itself has to change, and the training record we give them, plus the objectives we score them on, may be exactly the wrong ones for that.",
    date: "August 30, 2026",
    tag: "Essay",
    href: "/blog/what-does-it-take-to-discover-science/",
  },
  {
    title: "Sampling is sampling: an outsider's audit of LLM test-time compute",
    excerpt:
      "The benchmark-winning way of making an LLM think harder samples the wrong distribution and silently destroys its own confidence signal. With an interactive replay of real runs, a seventy-year-old fix, and a dictionary between cosmology and test-time compute.",
    date: "July 2, 2026",
    tag: "Research",
    href: "/blog/sampling-is-sampling/",
  },
];

export default function BlogPage() {
  return (
    <PageFade>
      <section className="section">
        <div className="container-1200">
          <SectionHeader title="Blog" />

          <Reveal stagger={0.08}>
            <div className="blog-list">
              {posts.map((p, i) => (
                <article className="blog-row" data-reveal key={i}>
                  <div className="blog-meta">
                    <span className="badge">{p.tag}</span>
                    <span className="caption" style={{ marginTop: 8 }}>
                      {p.date}
                    </span>
                  </div>
                  <div>
                    <h3 className="blog-title">{p.title}</h3>
                    <p className="blog-excerpt">{p.excerpt}</p>
                    <Link className="pub-link" href={p.href}>
                      Read
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </Reveal>

        </div>
      </section>
    </PageFade>
  );
}
