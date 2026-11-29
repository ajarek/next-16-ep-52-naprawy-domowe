"use client";

import { useEffect, useId, useState } from "react";
import Link from "next/link";
import { Menu, User, X } from "lucide-react";
import { useAuth } from "@/components/auth/auth-provider";
import ThemeSwitch from "@/components/theme/theme-switch";

const navItems = [
  { href: "#uslugi", label: "Usługi" },
  { href: "#jak-dzialamy", label: "Jak działamy" },
  { href: "#opinie", label: "Opinie" },
  { href: "#kontakt", label: "Kontakt" },
];

/**
 * Kompaktowe menu mobilne dostępne z klawiatury, zamykane klawiszem Escape oraz po wyborze linku.
 */
export default function MobileNav() {
  const { user } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const panelId = useId();

  useEffect(() => {
    if (!isOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  return (
    <>
      <button
        type="button"
        className="mobile-nav-toggle"
        aria-expanded={isOpen}
        aria-controls={panelId}
        aria-label={isOpen ? "Zamknij menu nawigacji" : "Otwórz menu nawigacji"}
        onClick={() => setIsOpen((prev) => !prev)}
      >
        {isOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
      </button>

      {isOpen && (
        <div id={panelId} className="mobile-nav-panel">
          <div className="container mobile-nav-links">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setIsOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <Link
              href={user ? "/panel" : "/logowanie"}
              className="mobile-nav-auth"
              onClick={() => setIsOpen(false)}
            >
              <User size={16} aria-hidden="true" />
              {user ? "Moje konto i zgłoszenia" : "Zaloguj się / Rejestracja"}
            </Link>
            <div className="mobile-nav-theme">
              <span>Motyw</span>
              <ThemeSwitch />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
