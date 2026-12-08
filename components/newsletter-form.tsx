"use client";

import { FormEvent, useState } from "react";
import { SITE } from "@/lib/content";

export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Enter a real email address.");
      return;
    }
    setError("");
    const subject = encodeURIComponent("Add me to the On Air list");
    const body = encodeURIComponent(`Please add ${email} to new-episode notes for On Air.`);
    window.location.href = `mailto:${SITE.email}?subject=${subject}&body=${body}`;
  }

  return (
    <form className="search stay-form" onSubmit={onSubmit}>
      <label className="sr-only" htmlFor="stay-email">
        Email address
      </label>
      <input
        id="stay-email"
        type="email"
        name="email"
        autoComplete="email"
        placeholder="Email address"
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        required
      />
      <button className="btn primary" type="submit">
        Join the list
      </button>
      {error ? <p className="error">{error}</p> : null}
    </form>
  );
}
