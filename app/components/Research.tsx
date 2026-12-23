import type { ReactNode } from "react";
import SectionHeader from "./SectionHeader";
import RatioPlot from "./RatioPlot";
import Reveal from "./Reveal";

type Topic = {
  title: string;
  body: ReactNode;
  papers: { label: string; arxiv: string }[];
  figure: ReactNode;
  caption: ReactNode;
};

const maps = [
  { src: "/research/shear.jpg", label: "Measured shear", alt: "One component of the noisy shear field, with masked regions left blank" },
  { src: "/research/reconstruction.jpg", label: "Reconstruction", alt: "The mass map reconstructed from the shear by PnPMass" },
  { src: "/research/truth.jpg", label: "True mass map", alt: "The true mass map of the simulation" },
];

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
    figure: (
      <div className="map-trio">
        {maps.map((m) => (
          <div key={m.src}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={m.src} alt={m.alt} width={452} height={452} loading="lazy" />
            <span>{m.label}</span>
          </div>
        ))}
      </div>
    ),
    caption: "PnPMass on simulated data. Panels from Leterme et al. 2026.",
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
    figure: (
      <RatioPlot
        reference="Power spectrum"
        min={0.8}
        max={3.1}
        rows={[
          { label: "2,000 deg²", value: 1.15, err: 0.18 },
          { label: "5,000 deg²", value: 1.6, err: 0.19 },
          { label: "14,000 deg²", value: 1.8, err: 0.58 },
          { label: "Full sky", value: 2.61, err: 0.41 },
        ]}
      />
    ),
    caption:
      "Figure of merit of the starlet ℓ1-norm relative to the power spectrum, by survey area, on scales safe from feedback. Higher means tighter constraints.",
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
    figure: (
      <RatioPlot
        reference="Neural network"
        min={0.65}
        max={1.1}
        rows={[
          { label: "ℓ1, separate bins", value: 0.74, err: 0.01 },
          { label: "ℓ1 + bin products", value: 0.92, err: 0.06 },
          { label: "Joint ℓ1", value: 1.01, err: 0.03 },
        ]}
      />
    ),
    caption: "Figure of merit of three versions of the ℓ1-norm relative to the neural network. Higher means tighter constraints.",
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
              <div>
                <h3>{t.title}</h3>
                <p>{t.body}</p>
                <p className="topic-papers">
                  {t.papers.map((p) => (
                    <a className="pub-link" key={p.arxiv} href={`https://arxiv.org/abs/${p.arxiv}`} target="_blank" rel="noreferrer">
                      {p.label} ↗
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
