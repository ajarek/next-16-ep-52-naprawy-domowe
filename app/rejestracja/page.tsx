import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import AuthCard from "@/components/auth/auth-card";
import { BrandMark } from "@/components/brand-mark";
import ThemeSwitch from "@/components/theme/theme-switch";

export const metadata: Metadata = {
  title: "Rejestracja — Punkt Napraw Kołobrzeg",
  description:
    "Załóż konto w Punkt Napraw Kołobrzeg, aby szybciej zamawiać drobne naprawy domowe.",
  robots: { index: false, follow: false },
};

export default function RegisterPage() {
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
            <span className="eyebrow-line" aria-hidden="true" /> KONTO SĄSIEDZKIE
          </div>
          <h2>
            Jedno konto,
            <br />
            <em>spokojna głowa.</em>
          </h2>
          <p>
            Masz mieszkanie na wynajem w Kołobrzegu lub po prostu chcesz mieć
            pewnego fachowca pod ręką? Założenie konta zajmuje 20 sekund.
          </p>
          <ul className="auth-benefits">
            <li>
              <CheckCircle2 size={18} aria-hidden="true" />
              <span>Błyskawiczne zgłoszenia bez ponownego wpisywania danych</span>
            </li>
            <li>
              <CheckCircle2 size={18} aria-hidden="true" />
              <span>Wycena i termin widoczne w panelu</span>
            </li>
            <li>
              <CheckCircle2 size={18} aria-hidden="true" />
              <span>Możliwość wystawienia zweryfikowanej opinii</span>
            </li>
          </ul>
        </div>

        <Suspense
          fallback={
            <div className="auth-card auth-card-loading">
              Ładowanie formularza rejestracji…
            </div>
          }
        >
          <AuthCard mode="register" />
        </Suspense>
      </section>
    </main>
  );
}
