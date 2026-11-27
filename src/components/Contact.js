import { useState } from "react";
import { CONTACT, RESUME } from "../portfolioData";
import { asset } from "../lib/env";
import { Reveal, SectionHeader } from "./primitives";

/* Existing Cloudflare Worker that relays messages to Telegram. The bot token
   lives in the worker's environment, never in this bundle. */
const MESSAGE_ENDPOINT = "https://portfolio.waihynhtun1994.workers.dev";

function MessageForm() {
  const [fields, setFields] = useState({ name: "", message: "" });
  const [status, setStatus] = useState({ text: "", tone: "", sending: false });

  const update = (key) => (event) => setFields((current) => ({ ...current, [key]: event.target.value }));

  const submit = async (event) => {
    event.preventDefault();
    const name = fields.name.trim();
    const message = fields.message.trim();
    if (!name || !message || status.sending) {
      return;
    }
    setStatus({ text: "Sending…", tone: "", sending: true });
    try {
      const response = await fetch(MESSAGE_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, message }),
      });
      if (!response.ok) {
        throw new Error("Failed to send");
      }
      setFields({ name: "", message: "" });
      setStatus({ text: "Message sent. Thank you — I will reply by email.", tone: "is-success", sending: false });
    } catch {
      setStatus({ text: "The message could not be sent. Please email me directly.", tone: "is-error", sending: false });
    }
  };

  return (
    <form className="msg-form" onSubmit={submit}>
      <div className="field">
        <label htmlFor="msg-name">Your name and company</label>
        <input id="msg-name" name="name" type="text" required maxLength={100} autoComplete="name" value={fields.name} onChange={update("name")} />
      </div>
      <div className="field">
        <label htmlFor="msg-body">Message</label>
        <textarea
          id="msg-body"
          name="message"
          rows={5}
          required
          maxLength={1200}
          placeholder="Role, team, and how best to reach you."
          value={fields.message}
          onChange={update("message")}
        />
      </div>
      <div className="msg-foot">
        <button className="btn btn-primary" type="submit" disabled={status.sending}>
          <i className="bi bi-send" aria-hidden="true"></i>
          <span>{status.sending ? "Sending…" : "Send message"}</span>
        </button>
        <p className={`form-status ${status.tone}`.trim()} role="status" aria-live="polite">
          {status.text}
        </p>
      </div>
    </form>
  );
}

export default function Contact() {
  return (
    <section id="contact" className="section" aria-labelledby="contact-title">
      <div className="shell">
        <SectionHeader id="contact-title" index="07" label="Contact" title={CONTACT.heading} intro={CONTACT.copy} />

        <div className="contact-grid">
          <Reveal className="contact-channels">
            <ul>
              {CONTACT.channels.map((channel) => (
                <li key={channel.label}>
                  <a
                    className="channel"
                    href={channel.href}
                    target={channel.external ? "_blank" : undefined}
                    rel={channel.external ? "noopener noreferrer" : undefined}
                  >
                    <i className={`bi ${channel.icon}`} aria-hidden="true"></i>
                    <span className="channel-label">{channel.label}</span>
                    <span className="channel-value">{channel.value}</span>
                    {channel.external ? <span className="sr-only"> (opens in a new tab)</span> : null}
                    <i className="bi bi-arrow-up-right channel-go" aria-hidden="true"></i>
                  </a>
                </li>
              ))}
            </ul>
            <a className="btn btn-primary contact-cv" href={asset(RESUME.file)} download={RESUME.downloadName}>
              <i className="bi bi-file-earmark-arrow-down" aria-hidden="true"></i>
              <span>
                {RESUME.label} ({RESUME.format}, updated {RESUME.updated})
              </span>
            </a>
          </Reveal>

          <Reveal className="contact-form-wrap">
            <h3 className="contact-form-title">Send a quick message</h3>
            <MessageForm />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
