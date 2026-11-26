"use client";

import Link from "next/link";
import { User } from "lucide-react";
import { useAuth } from "./auth/auth-provider";

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "PN";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
}

export default function NavAuth() {
  const { user, profile, loading, isAdmin } = useAuth();

  if (loading) {
    return (
      <span className="nav-auth-skeleton" aria-hidden="true">
        Konto…
      </span>
    );
  }

  if (!user) {
    return (
      <Link href="/logowanie" className="nav-auth-link">
        <User size={16} aria-hidden="true" />
        <span>Zaloguj się</span>
      </Link>
    );
  }

  const label =
    profile?.displayName ||
    user.displayName ||
    user.email?.split("@")[0] ||
    "Moje konto";

  return (
    <Link
      href="/panel"
      className="nav-auth-pill"
      aria-label={`Przejdź do panelu klienta (${label})`}
    >
      <span className="nav-auth-avatar" aria-hidden="true">
        {getInitials(label)}
      </span>
      <span className="nav-auth-name">{label}</span>
      {isAdmin && <span className="nav-auth-admin">Admin</span>}
    </Link>
  );
}
