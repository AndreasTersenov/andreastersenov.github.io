"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "../lib/gsap";

type Group = { label: string; past?: boolean; items: { name: string; sub: string }[] };

const groups: Group[] = [
  {
    label: "Current position",
    items: [{ name: "University of Virginia", sub: "Department of Astronomy" }],
  },
  {
    label: "Collaborations",
    items: [
      { name: "Euclid", sub: "ESA space mission" },
      { name: "DESI",   sub: "Spectroscopic survey" },
      { name: "UNIONS", sub: "Imaging survey" },
    ],
  },
  {
    label: "Previously: PhD, 2023–2026",
    past: true,
    items: [
      { name: "FORTH",      sub: "Institute of Astrophysics" },
      { name: "CEA Saclay", sub: "CosmoStat lab" },
    ],
  },
];

export default function AffiliationsStrip() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (!ref.current) return;
      const items = ref.current.querySelectorAll(".affil .item");
      gsap.set(items, { opacity: 0, y: 10 });
      gsap.to(items, {
        opacity: 1,
        y: 0,
        duration: 0.6,
        ease: "power3.out",
        stagger: 0.08,
        scrollTrigger: {
          trigger: ref.current,
          start: "top 85%",
          once: true,
        },
      });
    },
    { scope: ref, dependencies: [] }
  );

  return (
    <section className="section section-tight" ref={ref} aria-label="Affiliations and collaborations">
      <div className="container-1200">
        <div className="affil">
          {groups.map((g) => (
            <div className={g.past ? "group past" : "group"} key={g.label}>
              <div className="label">{g.label}</div>
              <div className="items">
                {g.items.map((a) => (
                  <div className="item" key={a.name}>
                    {a.name}
                    <span className="sub">{a.sub}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
