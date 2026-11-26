"use client";

import { useActionState } from "react";
import { PREFERRED_TIME_OPTIONS } from "@/lib/contact";
import { submitContactForm, type ContactFormState } from "./actions";

const initialState: ContactFormState = {
  status: "idle",
  message: "",
};

export default function ContactForm() {
  const [state, formAction, isPending] = useActionState(
    submitContactForm,
    initialState,
  );

  const statusClassName =
    state.status === "error"
      ? "form-note form-status-error"
      : state.status === "success"
        ? "form-note form-status-success"
        : "form-note";

  return (
    <form className="contact-form" action={formAction} noValidate>
      <div className="form-heading">
        <span>01 / ZGŁOSZENIE</span>
        <span className="form-spark" aria-hidden="true">
          ✳
        </span>
      </div>

      <label htmlFor="name">Jak mamy się do Ciebie zwracać?</label>
      <input
        id="name"
        name="name"
        type="text"
        placeholder="Twoje imię"
        autoComplete="name"
        defaultValue={state.values?.name ?? ""}
        aria-invalid={Boolean(state.fieldErrors?.name)}
        aria-describedby={state.fieldErrors?.name ? "name-error" : undefined}
        required
      />
      {state.fieldErrors?.name && (
        <span id="name-error" className="field-error" role="alert">
          {state.fieldErrors.name}
        </span>
      )}

      <div className="form-row">
        <div className="form-field">
          <label htmlFor="phone">Numer telefonu</label>
          <input
            id="phone"
            name="phone"
            type="tel"
            placeholder="000 000 000"
            autoComplete="tel"
            defaultValue={state.values?.phone ?? ""}
            aria-invalid={Boolean(state.fieldErrors?.phone)}
            aria-describedby={state.fieldErrors?.phone ? "phone-error" : undefined}
            required
          />
          {state.fieldErrors?.phone && (
            <span id="phone-error" className="field-error" role="alert">
              {state.fieldErrors.phone}
            </span>
          )}
        </div>

        <div className="form-field">
          <label htmlFor="email">Adres e-mail (opcjonalnie)</label>
          <input
            id="email"
            name="email"
            type="email"
            placeholder="jan@example.com"
            autoComplete="email"
            defaultValue={state.values?.email ?? ""}
            aria-invalid={Boolean(state.fieldErrors?.email)}
            aria-describedby={state.fieldErrors?.email ? "email-error" : undefined}
          />
          {state.fieldErrors?.email && (
            <span id="email-error" className="field-error" role="alert">
              {state.fieldErrors.email}
            </span>
          )}
        </div>
      </div>

      <label htmlFor="address">Adres wykonania usługi (opcjonalnie)</label>
      <input
        id="address"
        name="address"
        type="text"
        placeholder="np. ul. Ratuszowa 5/12, Kołobrzeg"
        autoComplete="street-address"
        defaultValue={state.values?.address ?? ""}
        aria-invalid={Boolean(state.fieldErrors?.address)}
        aria-describedby={state.fieldErrors?.address ? "address-error" : undefined}
      />
      {state.fieldErrors?.address && (
        <span id="address-error" className="field-error" role="alert">
          {state.fieldErrors.address}
        </span>
      )}

      <label htmlFor="preferredTime">Preferowana pora wykonania usługi</label>
      <select
        id="preferredTime"
        name="preferredTime"
        defaultValue={state.values?.preferredTime ?? "dowolna"}
        aria-invalid={Boolean(state.fieldErrors?.preferredTime)}
        aria-describedby={
          state.fieldErrors?.preferredTime ? "preferredTime-error" : undefined
        }
      >
        {PREFERRED_TIME_OPTIONS.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      {state.fieldErrors?.preferredTime && (
        <span id="preferredTime-error" className="field-error" role="alert">
          {state.fieldErrors.preferredTime}
        </span>
      )}

      <label htmlFor="photo">Zdjęcie usterki (opcjonalnie)</label>
      <input
        id="photo"
        name="photo"
        type="file"
        accept="image/jpeg,image/png,image/webp"
        aria-invalid={Boolean(state.fieldErrors?.photo)}
        aria-describedby={
          state.fieldErrors?.photo ? "photo-hint photo-error" : "photo-hint"
        }
      />
      <span id="photo-hint" className="field-hint">
        JPG, PNG lub WebP (maks. 5 MB)
      </span>
      {state.fieldErrors?.photo && (
        <span id="photo-error" className="field-error" role="alert">
          {state.fieldErrors.photo}
        </span>
      )}

      <label htmlFor="issue">Co się wydarzyło?</label>
      <textarea
        id="issue"
        name="issue"
        placeholder="Na przykład: kran kapie od wczoraj…"
        rows={3}
        defaultValue={state.values?.issue ?? ""}
        aria-invalid={Boolean(state.fieldErrors?.issue)}
        aria-describedby={state.fieldErrors?.issue ? "issue-error" : undefined}
        required
      />
      {state.fieldErrors?.issue && (
        <span id="issue-error" className="field-error" role="alert">
          {state.fieldErrors.issue}
        </span>
      )}

      <button
        className="button button-dark form-submit"
        type="submit"
        disabled={isPending}
      >
        {isPending ? "Wysyłanie…" : "Wyślij zgłoszenie"}{" "}
        <span aria-hidden="true">↗</span>
      </button>

      <small className={statusClassName} aria-live="polite">
        {state.message ||
          "Dane wykorzystamy wyłącznie do kontaktu w sprawie zgłoszenia."}
      </small>
    </form>
  );
}
