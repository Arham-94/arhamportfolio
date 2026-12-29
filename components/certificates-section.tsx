"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import type { CertificateItem } from "./certificate-viewer";

export const certificates: CertificateItem[] = [
  {
    title: "Prompt Engineering",
    path: "/certificates/promptengineering.png",
    width: 1200,
    height: 849,
  },
  {
    title: "Claude AI fluency",
    path: "/certificates/anthropicai.png",
    width: 1200,
    height: 927,
  },
  {
    title: "React JS",
    path: "/certificates/reactjs.png",
    width: 1200,
    height: 849,
  },
  {
    title: "Web Development with AI",
    path: "/certificates/aiforwebdev.png",
    width: 1200,
    height: 849,
  },
  {
    title: "Python",
    path: "/certificates/pythondeveloper.png",
    width: 1200,
    height: 848,
  },
  {
    title: "Django",
    path: "/certificates/pythondjango.png",
    width: 1200,
    height: 849,
  },
];

const LazyCertificateViewer = dynamic(() => import("./certificate-viewer"), {
  ssr: false,
  loading: () => (
    <div className="certificates-showcase flex items-center justify-center">
      <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
        Loading certificates…
      </span>
    </div>
  ),
});

export default function CertificatesSection() {
  const [shouldLoad, setShouldLoad] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || shouldLoad) return;
    if (typeof IntersectionObserver === "undefined") {
      setShouldLoad(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: "400px 0px" },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [shouldLoad]);

  return (
    <section
      ref={sectionRef}
      id="certificates"
      className="certificates-section"
    >
      <div className="certificates-header">
        <div>
          <span className="certificates-eyebrow">CERTIFICATIONS</span>

          <h2 className="certificates-title">
            Proof of
            <br />
            <span>continuous learning.</span>
          </h2>
        </div>

        <p className="certificates-description">
          A collection of certifications and achievements representing my
          journey across web development, AI, and modern technologies.
        </p>
      </div>

      {shouldLoad ? (
        <LazyCertificateViewer certificates={certificates} />
      ) : (
        <div className="certificates-showcase flex items-center justify-center">
          <ul className="sr-only">
            {certificates.map((cert) => (
              <li key={cert.title}>{cert.title}</li>
            ))}
          </ul>
          <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
            {certificates.length} certifications ready on scroll
          </span>
        </div>
      )}
    </section>
  );
}
