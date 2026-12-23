"use client";

import { useRef, type ReactNode } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "../lib/gsap";

type Props = {
  title: string;
  meta?: ReactNode;
};

export default function SectionHeader({ title, meta }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!ref.current) return;
      const h2 = ref.current.querySelector("h2");
      const metaEl = ref.current.querySelector(".meta");

      gsap.set([h2, metaEl].filter(Boolean), { opacity: 0, y: 12 });

      gsap.to([h2, metaEl].filter(Boolean), {
        opacity: 1,
        y: 0,
        duration: 0.7,
        ease: "power3.out",
        stagger: 0.08,
        scrollTrigger: {
          trigger: ref.current,
          start: "top 88%",
          once: true,
        },
      });
    },
    { scope: ref, dependencies: [] }
  );

  return (
    <div className="section-h" ref={ref}>
      <div className="title-block">
        <h2>{title}</h2>
      </div>
      {meta != null && (
        <span className="meta">{meta}</span>
      )}
    </div>
  );
}
