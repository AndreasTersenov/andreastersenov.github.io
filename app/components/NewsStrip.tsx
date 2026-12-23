"use client";

import { useRef, type ReactNode } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "../lib/gsap";
import SectionHeader from "./SectionHeader";

type News = { date: string; body: ReactNode };

const items: News[] = [
  {
    date: "Nov 30, 2026",
    body: (
      <>
        New paper on arXiv, led by Seung-gyu Hwang:{" "}
        <a href="https://arxiv.org/abs/2611.40745">
          Impact of source clustering on weak lensing higher-order statistics
        </a>.
      </>
    ),
  },
  {
    date: "Nov 27, 2026",
    body: (
      <>
        New paper on arXiv:{" "}
        <a href="https://arxiv.org/abs/2611.38212">
          The joint wavelet ℓ1-norm matches neural compression for tomographic weak-lensing inference
        </a>.
      </>
    ),
  },
  {
    date: "Nov 06, 2026",
    body: (
      <>
        The <a href="https://arxiv.org/abs/2611.10228">paper on the FAIR Universe Weak Lensing Challenge</a>{" "}
        (NeurIPS 2025), where our team placed <strong>2nd</strong>, is on arXiv.
      </>
    ),
  },
  {
    date: "Oct 29, 2026",
    body: (
      <>
        Astronomy colloquium at the University of Virginia and NRAO: &ldquo;<em>Trustworthy
        non-Gaussian inference for weak-lensing cosmology in the Euclid era</em>&rdquo;{" "}
        (<a href="https://andreastersenov.github.io/talks/UVA_NRAO_colloquium/">slides</a>).
      </>
    ),
  },
  {
    date: "Oct 2026",
    body: (
      <>
        Joined the Department of Astronomy at the <strong>University of Virginia</strong> as a GECO
        postdoctoral fellow.
      </>
    ),
  },
  {
    date: "Sep 14, 2026",
    body: (
      <>
        Defended my PhD thesis, &ldquo;<em>Trustworthy non-Gaussian inference for weak-lensing
        cosmology</em>&rdquo;, at the University of Crete{" "}
        (<a href="https://andreastersenov.github.io/talks/PhD_Defense_2026/">slides</a>).
      </>
    ),
  },
  {
    date: "Sep 08, 2026",
    body: (
      <>
        New paper on arXiv:{" "}
        <a href="https://arxiv.org/abs/2609.09131">
          Mitigating baryonic effects in weak lensing with higher-order statistics
        </a>, since accepted in Astronomy &amp; Astrophysics.
      </>
    ),
  },
];

export default function NewsStrip() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (!ref.current) return;
      const rows = ref.current.querySelectorAll(".news-row");
      gsap.set(rows, { opacity: 0, y: 14 });
      gsap.to(rows, {
        opacity: 1,
        y: 0,
        duration: 0.6,
        ease: "power3.out",
        stagger: 0.07,
        scrollTrigger: {
          trigger: ref.current,
          start: "top 80%",
          once: true,
        },
      });
    },
    { scope: ref, dependencies: [] }
  );

  return (
    <section className="section" ref={ref}>
      <div className="container-1200">
        <SectionHeader title="News" />
        <div className="newslist">
          {items.map((n, i) => (
            <div className="news-row" key={i}>
              <span className="date">{n.date}</span>
              <span className="body">{n.body}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
