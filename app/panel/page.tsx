import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { BrandMark } from "@/components/brand-mark";
import ClientDashboard from "@/components/panel/client-dashboard";
import ThemeSwitch from "@/components/theme/theme-switch";

export const metadata: Metadata = {
  title: "Strefa Klienta — Punkt Napraw Kołobrzeg",
  description:
    "Śledź status zgłoszeń napraw domowych, edytuj dane kontaktowe i dodawaj opinie.",
  robots: { index: false, follow: false },
};

export default function PanelPage() {
  return (
    <main className="panel-page">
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
              <span className="auth-back-label">Strona główna</span>
            </Link>
          </div>
        </nav>
      </header>

      <ClientDashboard />
    </main>
  );
}
