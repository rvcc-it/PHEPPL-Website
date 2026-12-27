"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Shield, Building2, Globe2 } from "lucide-react";
import { AboutData } from "@/sanity/lib/fallback-data";

interface CompanyIntroSectionProps {
  data: AboutData;
}

const COVER_IMAGE = "/images/projects/bhel-space-frame-cover.webp";

export function CompanyIntroSection({ data }: CompanyIntroSectionProps) {
  const imageSrc = data.imageUrl || COVER_IMAGE;
  // The caption describes the cover photo only, not a replacement set in the CMS.
  const isCover = imageSrc === COVER_IMAGE;

  return (
    <section className="py-20 lg:py-28 bg-panel/25 relative overflow-hidden border-t border-line">
      {/* Background technical accents */}
      <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Project photograph and certification strip */}
          <div className="lg:col-span-6 space-y-4">
            <figure className="rounded-2xl overflow-hidden border border-line bg-panel shadow-2xl group">
              <div className="relative aspect-[17/10] w-full overflow-hidden">
                <Image
                  src={imageSrc}
                  alt={isCover ? "Coal handling unit space frame for BHEL at Udankudi, Tamil Nadu" : "PHEPPL engineering works"}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              {isCover && (
                <figcaption className="flex flex-wrap items-center justify-between gap-4 p-5 border-t border-line">
                  <div className="space-y-1">
                    <div className="text-[11px] font-bold uppercase tracking-widest text-[#20A84A]">
                      Featured Project · BHEL
                    </div>
                    <div className="text-sm sm:text-base font-bold font-heading text-heading">
                      Coal Handling Unit Space Frame, Udankudi
                    </div>
                    <div className="text-xs text-muted">1,488 MT structural steel · Tamil Nadu, India</div>
                  </div>
                  <Link
                    href="/projects/bhel-coal-handling-space-frame-udankudi"
                    className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-body hover:text-[#20A84A] transition-colors"
                  >
                    <span>View Project</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </figcaption>
              )}
            </figure>

            <div className="flex items-center gap-4 rounded-xl border border-[#20A84A]/30 bg-page p-5 shadow-lg">
              <div className="flex items-center justify-center w-11 h-11 rounded-lg bg-[#20A84A]/10 text-[#20A84A] flex-shrink-0 border border-[#20A84A]/20">
                <Shield className="w-6 h-6" />
              </div>
              <div>
                <div className="text-base font-black font-heading text-heading">ISO CERTIFIED</div>
                <div className="text-xs text-[#20A84A] font-semibold mt-0.5">
                  9001:2015 • 14001:2015 • 45001:2015
                </div>
                <p className="text-[11px] text-muted mt-1">
                  Registered with MSME Development Board of India
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Editorial Company Introduction */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-[#20A84A]/10 border border-[#20A84A]/25 text-xs font-bold uppercase tracking-widest text-[#20A84A]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#20A84A]" />
              {data.sectionLabel || "WHO WE ARE"}
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black font-heading text-heading tracking-tight uppercase leading-[1.15]">
              {data.heading || "Engineering Expertise. Trusted Execution."}
            </h2>

            <div className="space-y-4 text-body text-base leading-relaxed">
              <p>
                <strong>Paanayil Heavy Engineering Projects Private Limited (PHEPPL)</strong> is an
                engineering and construction company established in <strong>2018</strong> in <strong>Coimbatore, India</strong>.
              </p>
              <p>
                The company states that it holds accredited <strong>ISO 9001:2015</strong>, <strong>ISO 14001:2015</strong>, and <strong>ISO 45001:2015</strong> certifications, and is registered with the <strong>MSME Development Board of India</strong>.
              </p>
              <p>
                Operating as a sister concern of <strong>Riyadh Villas Contracting Est. (RVCC), Riyadh, Saudi Arabia</strong>, PHEPPL brings international engineering execution disciplines to heavy structural steel fabrication, turnkey industrial plant construction, and high-specification civil infrastructure.
              </p>
            </div>

            {/* Core Capability Checklist */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <div className="flex items-center gap-2.5 text-xs font-semibold text-body">
                <CheckCircle2 className="w-4 h-4 text-[#20A84A] flex-shrink-0" />
                <span>Heavy Structural Steel Fabrication</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs font-semibold text-body">
                <CheckCircle2 className="w-4 h-4 text-[#20A84A] flex-shrink-0" />
                <span>Turnkey EPC Project Management</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs font-semibold text-body">
                <CheckCircle2 className="w-4 h-4 text-[#20A84A] flex-shrink-0" />
                <span>Plant Construction & Process Piping</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs font-semibold text-body">
                <CheckCircle2 className="w-4 h-4 text-[#20A84A] flex-shrink-0" />
                <span>Zero-Harm Safety Management</span>
              </div>
            </div>

            {/* Action CTA */}
            <div className="pt-4">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-surface hover:bg-[#20A84A] text-heading hover:text-white font-bold text-xs uppercase tracking-wider rounded-md border border-line hover:border-transparent transition-all shadow-lg active:scale-95 group"
              >
                <span>Learn More About PHEPPL</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

