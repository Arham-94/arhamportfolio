"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Award } from "lucide-react";

export interface CertificateItem {
  title: string;
  path: string;
  width: number;
  height: number;
}

function CertificateLoader() {
  return (
    <div className="certificate-loader">
      <div className="certificate-loader-paper">
        <div className="certificate-loader-line certificate-loader-line-lg" />
        <div className="certificate-loader-line certificate-loader-line-md" />
        <div className="certificate-loader-seal" />
        <div className="certificate-loader-content">
          <span />
          <span />
          <span />
          <span />
        </div>
      </div>
      <span className="certificate-loading-text">Loading certificate...</span>
    </div>
  );
}

export default function CertificateViewer({
  certificates,
}: {
  certificates: CertificateItem[];
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [loadedImages, setLoadedImages] = useState<Set<string>>(
    () => new Set(),
  );

  const activeCertificate = certificates[activeIndex];
  const isLoading = !loadedImages.has(activeCertificate.path);

  const markLoaded = (path: string) => {
    setLoadedImages((previous) => {
      if (previous.has(path)) return previous;
      const next = new Set(previous);
      next.add(path);
      return next;
    });
  };

  const previousCertificate = () => {
    setActiveIndex((current) =>
      current === 0 ? certificates.length - 1 : current - 1,
    );
  };

  const nextCertificate = () => {
    setActiveIndex((current) =>
      current === certificates.length - 1 ? 0 : current + 1,
    );
  };

  return (
    <div className="certificates-showcase">
      {/* MOBILE / TABLET TOPBAR */}
      <div className="certificate-mobile-topbar">
        <span className="certificate-counter">
          {String(activeIndex + 1).padStart(2, "0")} /{" "}
          {String(certificates.length).padStart(2, "0")}
        </span>

        <span className="certificate-active-title">
          {activeCertificate.title}
        </span>
      </div>

      {/* THUMBNAILS */}
      <div className="certificates-thumbnails-wrapper">
        <div className="certificates-thumbnails">
          {certificates.map((certificate, index) => {
            const isActive = index === activeIndex;
            return (
              <button
                key={certificate.title}
                type="button"
                className={`certificate-thumbnail ${
                  isActive ? "is-active" : ""
                }`}
                onClick={() => setActiveIndex(index)}
                aria-pressed={isActive}
              >
                <div className="certificate-thumbnail-image">
                  <Image
                    src={certificate.path}
                    alt=""
                    fill
                    loading="lazy"
                    sizes="105px"
                    className="object-cover"
                  />
                </div>

                <div className="certificate-thumbnail-info">
                  <span className="certificate-thumbnail-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="certificate-thumbnail-title">
                    {certificate.title}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* MAIN VIEWER */}
      <div className="certificate-viewer">
        <div className="certificate-viewer-top">
          <div className="certificate-viewer-label">
            <Award size={15} aria-hidden="true" />
            <span>Certificate</span>
          </div>

          <span className="certificate-viewer-index">
            {String(activeIndex + 1).padStart(2, "0")}
          </span>
        </div>

        <div className="certificate-image-stage">
          {isLoading && <CertificateLoader />}

          <Image
            key={activeCertificate.path}
            className={`certificate-main-image ${
              isLoading ? "is-loading" : "is-loaded"
            }`}
            src={activeCertificate.path}
            alt={`${activeCertificate.title} certificate awarded to Arham Khan`}
            width={activeCertificate.width}
            height={activeCertificate.height}
            loading="lazy"
            sizes="(max-width: 768px) 90vw, (max-width: 1200px) 65vw, 900px"
            onLoad={() => markLoaded(activeCertificate.path)}
            onError={() => markLoaded(activeCertificate.path)}
          />

          <div className="certificate-navigation">
            <button
              type="button"
              className="certificate-nav-button"
              onClick={previousCertificate}
              aria-label="Previous certificate"
            >
              <ChevronLeft size={18} aria-hidden="true" />
            </button>

            <button
              type="button"
              className="certificate-nav-button"
              onClick={nextCertificate}
              aria-label="Next certificate"
            >
              <ChevronRight size={18} aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="certificate-viewer-bottom">
          <div>
            <span className="certificate-viewer-number">
              {String(activeIndex + 1).padStart(2, "0")}
            </span>
            <h3>{activeCertificate.title}</h3>
          </div>

          <span className="certificate-viewer-total">
            {String(certificates.length).padStart(2, "0")} certificates
          </span>
        </div>
      </div>
    </div>
  );
}
