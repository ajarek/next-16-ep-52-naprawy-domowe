"use client";

import { useState, type FormEvent } from "react";

export default function ContactForm() {
  const [message, setMessage] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("Formularz wymaga podłączenia odbiorcy zgłoszeń. Wiadomość nie została wysłana.");
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="form-heading"><span>01 / ZGŁOSZENIE</span><span className="form-spark">✳</span></div>
      <label htmlFor="name">Jak mamy się do Ciebie zwracać?</label>
      <input id="name" name="name" type="text" placeholder="Twoje imię" autoComplete="name" required />
      <label htmlFor="phone">Numer telefonu</label>
      <input id="phone" name="phone" type="tel" placeholder="000 000 000" autoComplete="tel" required />
      <label htmlFor="issue">Co się wydarzyło?</label>
      <textarea id="issue" name="issue" placeholder="Na przykład: kran kapie od wczoraj…" rows={3} required />
      <button className="button button-dark form-submit" type="submit">Wyślij zgłoszenie <span>↗</span></button>
      <small className="form-note" aria-live="polite">{message || "Dane wykorzystamy wyłącznie do kontaktu w sprawie zgłoszenia."}</small>
    </form>
  );
}
