import Link from "next/link";
import { ArrowLeft, Wrench } from "lucide-react";

/**
 * Strona błędu 404 spójna z identyfikacją wizualną i kolorystyką Punkt Napraw.
 */
export default function NotFound() {
  return (
    <main className="not-found-page">
      <div className="container not-found-card">
        <div className="eyebrow">
          <span className="eyebrow-line" aria-hidden="true" /> BŁĄD 404
        </div>
        <div className="not-found-icon" aria-hidden="true">
          <Wrench size={24} />
        </div>
        <h1>
          Nie znaleziono
          <br />
          <em>tej strony.</em>
        </h1>
        <p className="not-found-desc">
          Adres, którego szukasz, nie istnieje lub został przeniesiony. Wróć na
          stronę główną, aby zobaczyć zakres usług lub zgłosić usterkę.
        </p>
        <div className="not-found-actions">
          <Link href="/" className="button button-dark">
            <ArrowLeft size={18} aria-hidden="true" />
            Wróć na stronę główną
          </Link>
          <Link href="/#kontakt" className="text-link">
            Zgłoś usterkę <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </div>
    </main>
  );
}
