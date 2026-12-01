"use client"

import { FaDownload, FaExternalLinkAlt, FaFileAlt, FaMapMarkerAlt, FaPhone, FaEnvelope } from "react-icons/fa"
import resume from "../data/resume.json"

export default function CVContent() {
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? ""

  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="mx-auto max-w-5xl">
          <header className="mb-8 text-center">
            <p className="mb-2 text-sm font-semibold uppercase tracking-[0.18em] text-primary">Updated résumé</p>
            <h1 className="text-4xl font-bold text-foreground">{resume.name}</h1>
            <p className="mx-auto mt-3 max-w-2xl text-foreground/75">
              {resume.headline} — a complete, ATS-friendly résumé with experience, projects, education, and training.
            </p>
          </header>

          <div className="mb-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-sm text-foreground/75">
            <a className="inline-flex items-center gap-2 hover:text-primary" href={`mailto:${resume.email}`}>
              <FaEnvelope aria-hidden="true" /> {resume.email}
            </a>
            <a className="inline-flex items-center gap-2 hover:text-primary" href={`tel:${resume.phone}`}>
              <FaPhone aria-hidden="true" /> {resume.phone}
            </a>
            <span className="inline-flex items-center gap-2">
              <FaMapMarkerAlt aria-hidden="true" /> {resume.location}
            </span>
          </div>

          <div className="mb-8 flex flex-wrap justify-center gap-3">
            <a
              href={`${basePath}/Momen-Tarek-CV-Updated.pdf`}
              download
              className="inline-flex min-h-11 items-center gap-2 rounded-full bg-primary px-5 py-3 font-semibold text-primary-foreground transition hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
            >
              <FaDownload aria-hidden="true" /> Download updated PDF
            </a>
            <a
              href={`${basePath}/Momen-Tarek-CV-Updated.html`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-border bg-card px-5 py-3 font-semibold text-foreground transition hover:border-primary hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
            >
              <FaFileAlt aria-hidden="true" /> Editable HTML version <FaExternalLinkAlt className="text-xs" aria-hidden="true" />
            </a>
            <a
              href={`${basePath}/Momen-Tarek-CV.pdf`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-border px-5 py-3 text-sm text-foreground/75 transition hover:border-primary hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
            >
              View original CV
            </a>
          </div>

          <div className="overflow-hidden rounded-xl border border-border bg-card shadow-xl">
            <iframe
              title={`${resume.name} updated CV preview`}
              src={`${basePath}/Momen-Tarek-CV-Updated.html`}
              className="h-[1050px] w-full bg-white sm:h-[1250px] lg:h-[1450px]"
            />
          </div>
          <p className="mt-3 text-center text-xs text-foreground/60">
            The original PDF remains unchanged. The updated PDF and editable HTML are separate files.
          </p>
        </div>
      </div>
    </section>
  )
}
