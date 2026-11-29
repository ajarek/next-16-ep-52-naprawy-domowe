import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import AuthCard from "@/components/auth/auth-card";
import { BrandMark } from "@/components/brand-mark";
import ThemeSwitch from "@/components/theme/theme-switch";

export const metadata: Metadata = {
  title: "Logowanie — Punkt Napraw Kołobrzeg",
  description:
    "Zaloguj się do Strefy Klienta Punkt Napraw, aby śledzić swoje zgłoszenia w Kołobrzegu.",
  robots: { index: false, follow: false },
};

export default function LoginPage() {
  return (
    <main className="auth-page">
      <header className="nav-wrap">
        <nav className="nav container" aria-label="Nawigacja">
          <Link href="/" className="brand" aria-label="Punkt Napraw — strona główna">
            <BrandMark />
            <span>
              PUNKT<span className="brand-light">NAPRAW</span>
              <small>DOMOWI FACHOWCY · KOŁOBRZEG</small>
            </span>
          </Link>
          <div className="nav-actions">
            <ThemeSwitch />
            <Link
              href="/"
              className="text-link auth-back-link"
              aria-label="Wróć na stronę główną"
            >
              <ArrowLeft size={16} aria-hidden="true" />
              <span className="auth-back-label">Wróć na stronę główną</span>
            </Link>
          </div>
        </nav>
      </header>

      <section className="auth-shell container">
        <div className="auth-aside">
          <div className="eyebrow">
            <span className="eyebrow-line" aria-hidden="true" /> STREFA KLIENTA
          </div>
          <h2>
            Wszystkie naprawy
            <br />
            <em>pod ręką.</em>
          </h2>
          <p>
            Logowanie przez Google lub e-mail daje Ci podgląd statusu każdego
            zgłoszenia oraz wstępnej wyceny od fachowca.
          </p>
          <ul className="auth-benefits">
            <li>
              <CheckCircle2 size={18} aria-hidden="true" />
              <span>Podgląd postępu prac na żywo</span>
            </li>
            <li>
              <CheckCircle2 size={18} aria-hidden="true" />
              <span>Automatyczne uzupełnianie adresu i telefonu</span>
            </li>
            <li>
              <CheckCircle2 size={18} aria-hidden="true" />
              <span>Historia wizyt dla mieszkań i apartamentów</span>
            </li>
          </ul>
        </div>

        <Suspense
          fallback={
            <div className="auth-card auth-card-loading">
              Ładowanie formularza logowania…
            </div>
          }
        >
          <AuthCard mode="login" />
        </Suspense>
      </section>
    </main>
  );
}
