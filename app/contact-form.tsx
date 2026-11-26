"use client";

import { useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import {
  PREFERRED_TIME_OPTIONS,
  REPAIR_CATEGORY_OPTIONS,
  type PreferredTime,
  type RepairCategory,
} from "@/lib/contact";
import { createRepairRequest } from "@/lib/firebase/firestore";
import { useAuth } from "@/components/auth/auth-provider";
import { validateContactForm, type ContactFormState } from "./actions";

export default function ContactForm() {
  const { user, profile } = useAuth();
  const formRef = useRef<HTMLFormElement>(null);

  const [nameInput, setNameInput] = useState<string | null>(null);
  const [phoneInput, setPhoneInput] = useState<string | null>(null);
  const [emailInput, setEmailInput] = useState<string | null>(null);
  const [addressInput, setAddressInput] = useState<string | null>(null);
  const [category, setCategory] = useState<RepairCategory>("hydraulika");
  const [preferredTime, setPreferredTime] = useState<PreferredTime>("dowolna");
  const [issue, setIssue] = useState("");

  const name = nameInput ?? (profile?.displayName || user?.displayName || "");
  const phone = phoneInput ?? (profile?.phone || "");
  const email = emailInput ?? (profile?.email || user?.email || "");
  const address = addressInput ?? (profile?.address || "");

  const [isPending, setIsPending] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<ContactFormState["fieldErrors"]>();
  const [errorMessage, setErrorMessage] = useState("");
  const [submittedId, setSubmittedId] = useState<string | null>(null);
  const [photoWarning, setPhotoWarning] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isPending) return;

    setIsPending(true);
    setFieldErrors(undefined);
    setErrorMessage("");
    setSubmittedId(null);
    setPhotoWarning(false);

    try {
      const formElement = event.currentTarget;
      const formData = new FormData(formElement);
      const validation = await validateContactForm(formData);

      if (validation.status === "error" || !validation.values) {
        setFieldErrors(validation.fieldErrors);
        setErrorMessage(validation.message);
        return;
      }

      const photoEntry = formData.get("photo");
      const photoFile =
        photoEntry instanceof File && photoEntry.size > 0 ? photoEntry : null;

      const result = await createRepairRequest({
        userId: user?.uid ?? null,
        name: validation.values.name,
        phone: validation.values.phone,
        email: validation.values.email,
        address: validation.values.address,
        category: validation.values.category,
        preferredTime: validation.values.preferredTime,
        issue: validation.values.issue,
        photoFile,
      });

      setSubmittedId(result.id);
      if (photoFile && !result.photoUploaded) {
        setPhotoWarning(true);
      }

      setIssue("");
      const fileInput = formRef.current?.querySelector(
        'input[type="file"]',
      ) as HTMLInputElement | null;
      if (fileInput) {
        fileInput.value = "";
      }
    } catch {
      setErrorMessage(
        "Nie udało się zapisać zgłoszenia. Sprawdź połączenie z internetem i spróbuj ponownie.",
      );
    } finally {
      setIsPending(false);
    }
  }

  return (
    <form
      ref={formRef}
      className="contact-form"
      onSubmit={handleSubmit}
      noValidate
    >
      <div className="form-heading">
        <span>01 / ZGŁOSZENIE</span>
        <span className="form-spark" aria-hidden="true">
          ✳
        </span>
      </div>

      {user && (
        <div className="form-user-chip">
          <span>
            Zalogowano jako <strong>{profile?.displayName || user.email}</strong>
          </span>
          <Link href="/panel">Moje zgłoszenia ↗</Link>
        </div>
      )}

      {submittedId && (
        <div className="form-success-card" role="status" aria-live="polite">
          <div className="form-success-head">
            <CheckCircle2 size={18} aria-hidden="true" />
            <strong>Zgłoszenie przyjęte (#{submittedId.slice(0, 6).toUpperCase()})</strong>
          </div>
          <p>
            Zapisaliśmy Twoje zgłoszenie w systemie. Odezwiemy się telefonicznie,
            aby potwierdzić wycenę i termin wizyty.
          </p>
          {photoWarning && (
            <p className="form-success-warn">
              Uwaga: zgłoszenie dotarło, ale zdjęcie nie zostało przesłane — możesz
              je pokazać fachowcowi przy kontakcie.
            </p>
          )}
          <div className="form-success-actions">
            {user ? (
              <Link href="/panel" className="text-link">
                Śledź status w Panelu Klienta <span>↗</span>
              </Link>
            ) : (
              <Link href="/rejestracja" className="text-link">
                Załóż konto, aby śledzić zgłoszenia <span>↗</span>
              </Link>
            )}
          </div>
        </div>
      )}

      <label htmlFor="name">Jak mamy się do Ciebie zwracać?</label>
      <input
        id="name"
        name="name"
        type="text"
        placeholder="Twoje imię"
        autoComplete="name"
        value={name}
        onChange={(e) => setNameInput(e.target.value)}
        aria-invalid={Boolean(fieldErrors?.name)}
        aria-describedby={fieldErrors?.name ? "name-error" : undefined}
        required
      />
      {fieldErrors?.name && (
        <span id="name-error" className="field-error" role="alert">
          {fieldErrors.name}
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
            value={phone}
            onChange={(e) => setPhoneInput(e.target.value)}
            aria-invalid={Boolean(fieldErrors?.phone)}
            aria-describedby={fieldErrors?.phone ? "phone-error" : undefined}
            required
          />
          {fieldErrors?.phone && (
            <span id="phone-error" className="field-error" role="alert">
              {fieldErrors.phone}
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
            value={email}
            onChange={(e) => setEmailInput(e.target.value)}
            aria-invalid={Boolean(fieldErrors?.email)}
            aria-describedby={fieldErrors?.email ? "email-error" : undefined}
          />
          {fieldErrors?.email && (
            <span id="email-error" className="field-error" role="alert">
              {fieldErrors.email}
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
        value={address}
        onChange={(e) => setAddressInput(e.target.value)}
        aria-invalid={Boolean(fieldErrors?.address)}
        aria-describedby={fieldErrors?.address ? "address-error" : undefined}
      />
      {fieldErrors?.address && (
        <span id="address-error" className="field-error" role="alert">
          {fieldErrors.address}
        </span>
      )}

      <div className="form-row">
        <div className="form-field">
          <label htmlFor="category">Rodzaj usterki</label>
          <select
            id="category"
            name="category"
            value={category}
            onChange={(e) => setCategory(e.target.value as RepairCategory)}
            aria-invalid={Boolean(fieldErrors?.category)}
            aria-describedby={fieldErrors?.category ? "category-error" : undefined}
          >
            {REPAIR_CATEGORY_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          {fieldErrors?.category && (
            <span id="category-error" className="field-error" role="alert">
              {fieldErrors.category}
            </span>
          )}
        </div>

        <div className="form-field">
          <label htmlFor="preferredTime">Preferowana pora</label>
          <select
            id="preferredTime"
            name="preferredTime"
            value={preferredTime}
            onChange={(e) => setPreferredTime(e.target.value as PreferredTime)}
            aria-invalid={Boolean(fieldErrors?.preferredTime)}
            aria-describedby={
              fieldErrors?.preferredTime ? "preferredTime-error" : undefined
            }
          >
            {PREFERRED_TIME_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          {fieldErrors?.preferredTime && (
            <span id="preferredTime-error" className="field-error" role="alert">
              {fieldErrors.preferredTime}
            </span>
          )}
        </div>
      </div>

      <label htmlFor="photo">Zdjęcie usterki (opcjonalnie)</label>
      <input
        id="photo"
        name="photo"
        type="file"
        accept="image/jpeg,image/png,image/webp"
        aria-invalid={Boolean(fieldErrors?.photo)}
        aria-describedby={
          fieldErrors?.photo ? "photo-hint photo-error" : "photo-hint"
        }
      />
      <span id="photo-hint" className="field-hint">
        JPG, PNG lub WebP (maks. 5 MB)
      </span>
      {fieldErrors?.photo && (
        <span id="photo-error" className="field-error" role="alert">
          {fieldErrors.photo}
        </span>
      )}

      <label htmlFor="issue">Co się wydarzyło?</label>
      <textarea
        id="issue"
        name="issue"
        placeholder="Na przykład: kran kapie od wczoraj…"
        rows={3}
        value={issue}
        onChange={(e) => setIssue(e.target.value)}
        aria-invalid={Boolean(fieldErrors?.issue)}
        aria-describedby={fieldErrors?.issue ? "issue-error" : undefined}
        required
      />
      {fieldErrors?.issue && (
        <span id="issue-error" className="field-error" role="alert">
          {fieldErrors.issue}
        </span>
      )}

      <button
        className="button button-dark form-submit"
        type="submit"
        disabled={isPending}
      >
        {isPending ? "Wysyłanie do systemu…" : "Wyślij zgłoszenie"}{" "}
        <span aria-hidden="true">↗</span>
      </button>

      <small
        className={errorMessage ? "form-note form-status-error" : "form-note"}
        aria-live="polite"
      >
        {errorMessage ||
          "Dane zapisujemy bezpiecznie w Firestore i wykorzystamy je wyłącznie do realizacji zgłoszenia."}
      </small>
    </form>
  );
}
