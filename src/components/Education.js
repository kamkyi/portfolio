import { useCallback, useEffect, useRef, useState } from "react";
import { CREDENTIALS, EDUCATION } from "../portfolioData";
import { asset } from "../lib/env";
import { ExternalLink, Reveal, SectionHeader } from "./primitives";

/* Google's four-colour "G" keeps its own colours on a light disc, per brand guidelines. */
function GoogleMark() {
  return (
    <span className="google-mark" aria-hidden="true">
      <svg viewBox="0 0 24 24" focusable="false">
        <path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z" />
        <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z" />
        <path fill="#FBBC05" d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.13-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z" />
        <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09C6.22 6.86 8.87 4.75 12 4.75z" />
      </svg>
    </span>
  );
}

function DocumentViewer({ credential, onClose }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) {
      return undefined;
    }
    if (credential) {
      if (typeof dialog.showModal === "function" && !dialog.open) {
        dialog.showModal();
      } else {
        dialog.setAttribute("open", "");
      }
      document.body.classList.add("is-locked");
    } else if (dialog.open) {
      if (typeof dialog.close === "function") {
        dialog.close();
      } else {
        dialog.removeAttribute("open");
      }
    }
    return () => document.body.classList.remove("is-locked");
  }, [credential]);

  return (
    <dialog
      ref={dialogRef}
      className="viewer"
      aria-labelledby="viewer-title"
      onClose={onClose}
      onCancel={onClose}
      onClick={(event) => {
        if (event.target === dialogRef.current) {
          onClose();
        }
      }}
    >
      {credential ? (
        <div className="viewer-inner">
          <div className="viewer-head">
            <div>
              <p className="viewer-issuer">{credential.issuer}</p>
              <h3 id="viewer-title">{credential.title}</h3>
            </div>
            <button type="button" className="icon-btn" onClick={onClose} aria-label="Close document preview" autoFocus>
              <i className="bi bi-x-lg" aria-hidden="true"></i>
            </button>
          </div>
          <img src={asset(credential.preview)} alt={credential.alt} decoding="async" />
          <div className="viewer-foot">
            <ExternalLink className="btn btn-ghost btn-sm" href={asset(credential.original)}>
              <i className="bi bi-box-arrow-up-right" aria-hidden="true"></i>
              <span>Open original</span>
            </ExternalLink>
            {credential.credentialUrl ? (
              <ExternalLink className="btn btn-primary btn-sm" href={credential.credentialUrl}>
                <i className="bi bi-patch-check" aria-hidden="true"></i>
                <span>Verify credential</span>
              </ExternalLink>
            ) : null}
          </div>
        </div>
      ) : null}
    </dialog>
  );
}

export default function Education() {
  const [open, setOpen] = useState(null);
  const lastTrigger = useRef(null);
  const featured = CREDENTIALS.find((item) => item.featured);
  const documents = CREDENTIALS.filter((item) => !item.featured);

  const show = (credential, event) => {
    lastTrigger.current = event.currentTarget;
    setOpen(credential);
  };
  const close = useCallback(() => {
    setOpen(null);
    lastTrigger.current?.focus();
  }, []);

  return (
    <section id="education" className="section section-alt" aria-labelledby="education-title">
      <div className="shell">
        <SectionHeader
          id="education-title"
          index="06"
          label="Education"
          title="Computer science degree, with the paperwork to prove it."
        />

        <div className="edu-grid">
          <Reveal as="article" className="edu-degree">
            <p className="edu-period">{EDUCATION.period}</p>
            <h3>{EDUCATION.degree}</h3>
            <p className="edu-school">{EDUCATION.school}</p>
            <p className="edu-loc">{EDUCATION.location}</p>
            <div className="edu-langs">
              <h4>Languages</h4>
              <ul>
                {EDUCATION.languages.map((language) => (
                  <li key={language.name}>
                    <span>{language.name}</span>
                    <span>{language.level}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          {featured ? (
            <Reveal as="article" className="credential-featured" aria-labelledby="credential-featured-title">
              <button type="button" className="credential-thumb" onClick={(event) => show(featured, event)}>
                <img src={asset(featured.thumb)} alt="" width="320" height="247" loading="lazy" decoding="async" />
                <span className="sr-only">Preview {featured.title} certificate</span>
              </button>
              <div className="credential-body">
                <p className="credential-issuer">
                  <GoogleMark />
                  <span>
                    {featured.issuer} · {featured.type}
                  </span>
                </p>
                <h3 id="credential-featured-title">{featured.title}</h3>
                <p className="credential-copy">
                  {featured.copy} {featured.issuerNote}.
                </p>
                <p className="credential-id">
                  ID <strong>{featured.credentialId}</strong> · Issued {featured.date}
                </p>
                <div className="credential-actions">
                  <ExternalLink className="btn btn-primary btn-sm" href={featured.credentialUrl}>
                    <i className="bi bi-patch-check" aria-hidden="true"></i>
                    <span>Verify on Coursera</span>
                  </ExternalLink>
                  <button type="button" className="btn btn-ghost btn-sm" onClick={(event) => show(featured, event)}>
                    <i className="bi bi-eye" aria-hidden="true"></i>
                    <span>Preview</span>
                  </button>
                </div>
              </div>
            </Reveal>
          ) : null}
        </div>

        <Reveal className="docs">
          <h3 className="docs-heading">Training certificates & academic records</h3>
          <ul className="docs-grid">
            {documents.map((doc) => (
              <li key={doc.id}>
                <button type="button" className="doc" onClick={(event) => show(doc, event)}>
                  <span className="doc-thumb">
                    <img src={asset(doc.thumb)} alt="" loading="lazy" decoding="async" width="160" height="220" />
                  </span>
                  <span className="doc-text">
                    <span className="doc-type">
                      {doc.type}
                      {doc.date ? ` · ${doc.date.slice(-4)}` : ""}
                    </span>
                    <span className="doc-title">{doc.title}</span>
                    <span className="doc-issuer">{doc.issuer}</span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>

      <DocumentViewer credential={open} onClose={close} />
    </section>
  );
}
