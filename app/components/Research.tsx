import type { ReactNode } from "react";
import SectionHeader from "./SectionHeader";
import FeedbackFigure from "./FeedbackFigure";
import JointFigure from "./JointFigure";
import LensingFigure from "./LensingFigure";
import Reveal from "./Reveal";

type Topic = {
  title: string;
  body: ReactNode;
  papers: { label: string; arxiv: string }[];
  figure: ReactNode;
  caption: ReactNode;
};

const topics: Topic[] = [
  {
    title: "Mapping dark matter",
    body: (
      <>
        Lensing surveys measure the distortion of galaxy shapes, which is noisy and has gaps where the
        sky is masked. Recovering the mass map behind it is an inverse problem, and the choice of
        method carries through to the cosmology: in simulations, changing only the mapping algorithm
        improved the constraints by up to 157%. PnPMass, led by Hubert Leterme, needs a single trained
        network whatever the noise of the survey, and returns calibrated error bars.
      </>
    ),
    papers: [
      { label: "Tersenov et al. 2025", arxiv: "2501.06961" },
      { label: "Leterme et al. 2026", arxiv: "2603.22006" },
    ],
    figure: <LensingFigure />,
    caption:
      "Drag to compare. An illustration based on a simulated mass map from Leterme et al. 2026, with the distortion exaggerated.",
  },
  {
    title: "Cosmology that survives galaxy feedback",
    body: (
      <>
        Gas driven out of galaxies changes the matter distribution on small scales, where higher-order
        statistics gain much of their information. Left unmodelled, it biases the results of a
        Euclid-sized survey by more than 2σ. We measured which scales are safe to use. On those scales
        alone, and for a survey of that size, the starlet ℓ1-norm still reaches almost twice the
        figure of merit of the power spectrum.
      </>
    ),
    papers: [{ label: "Tersenov et al. 2026a", arxiv: "2609.09131" }],
    figure: <FeedbackFigure />,
    caption:
      "Constraints (68% and 95%) from a simulated 14,000 deg² survey with galaxy feedback, before and after dropping the affected scales; for the power spectrum, everything above multipole 460. Map (simulated, without noise) and contours from Tersenov et al. 2026a.",
  },
  {
    title: "Wavelets and neural networks",
    body: (
      <>
        Neural networks are often taken as the best way to compress a lensing map into a few numbers.
        We compared one with the joint ℓ1-norm, a wavelet statistic that reads the redshift bins
        together and needs no training. On the same simulations the two give the same constraints
        within the uncertainties, and every step of the wavelet statistic can be inspected.
      </>
    ),
    papers: [{ label: "Tersenov et al. 2026b", arxiv: "2611.38212" }],
    figure: <JointFigure />,
    caption:
      "Point at a cell to see which pixels it collects. One wavelet scale of two simulated maps; the constraints (68% and 95%) use all scales and four bins. Maps and contours from Tersenov et al. 2026b.",
  },
];

export default function Research() {
  return (
    <section className="section" id="research">
      <div className="container-1200">
        <SectionHeader title="Research" />
        <div className="topic-list">
        {topics.map((t) => (
          <Reveal key={t.title}>
            <article className="topic">
              <h3>{t.title}</h3>
              <div className="topic-text">
                <p>{t.body}</p>
                <p className="topic-papers">
                  {t.papers.map((p) => (
                    <a className="pub-link" key={p.arxiv} href={`https://arxiv.org/abs/${p.arxiv}`} target="_blank" rel="noreferrer">
                      {p.label}
                    </a>
                  ))}
                </p>
              </div>
              <figure>
                {t.figure}
                <figcaption>{t.caption}</figcaption>
              </figure>
            </article>
          </Reveal>
        ))}
        </div>
      </div>
    </section>
  );
}
