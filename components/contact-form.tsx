"use client";

import { FormEvent, useState } from "react";
import { INTENTS, SITE, type IntentId } from "@/lib/content";

export function ContactForm({ intent }: { intent: IntentId }) {
  const [current, setCurrent] = useState<IntentId>(intent);
  const [status, setStatus] = useState("");
  const selected = INTENTS.find((item) => item.id === current) ?? INTENTS[0];

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const organization = String(data.get("organization") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();
    if (name.length < 2 || message.length < 12 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus("Add your name, a real email, and a message of at least a sentence.");
      return;
    }
    const subject = encodeURIComponent(`[${selected.label}] ${name}`);
    const body = encodeURIComponent(
      [`From: ${name}`, `Email: ${email}`, organization ? `Organization: ${organization}` : "", "", message]
        .filter(Boolean)
        .join("\n"),
    );
    setStatus(`Your email app should open a message to ${SITE.email}.`);
    window.location.href = `mailto:${SITE.email}?subject=${subject}&body=${body}`;
  }

  return (
    <form className="fields" onSubmit={onSubmit}>
      <label>
        What is this about?
        <select
          name="intent"
          value={current}
          onChange={(event) => setCurrent(event.target.value as IntentId)}
        >
          {INTENTS.map((item) => (
            <option key={item.id} value={item.id}>
              {item.label}
            </option>
          ))}
        </select>
      </label>
      <p className="note">{selected.help}</p>
      <label>
        Name
        <input name="name" autoComplete="name" required />
      </label>
      <label>
        Email
        <input name="email" type="email" autoComplete="email" required />
      </label>
      <label>
        Organization
        <input name="organization" autoComplete="organization" />
      </label>
      <label>
        Message
        <textarea name="message" required minLength={12} />
      </label>
      <button className="btn primary" type="submit">
        Open email
      </button>
      {status ? <p className="status">{status}</p> : null}
    </form>
  );
}
