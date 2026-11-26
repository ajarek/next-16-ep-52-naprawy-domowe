"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Eye, EyeOff, KeyRound, Mail } from "lucide-react";
import {
  mapFirebaseAuthError,
  registerWithEmail,
  resetPassword,
  signInWithEmail,
  signInWithGoogle,
} from "@/lib/firebase/auth";

interface AuthCardProps {
  mode: "login" | "register";
}

function GoogleIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
      />
    </svg>
  );
}

export default function AuthCard({ mode }: AuthCardProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const nextPath = searchParams.get("next") || "/panel";

  const [displayName, setDisplayName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [infoMessage, setInfoMessage] = useState("");
  const [showResetBox, setShowResetBox] = useState(false);
  const [resetEmail, setResetEmail] = useState("");

  const isRegister = mode === "register";

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMessage("");
    setInfoMessage("");

    const cleanEmail = email.trim();
    if (!cleanEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setErrorMessage("Podaj poprawny adres e-mail.");
      return;
    }

    if (password.length < 6) {
      setErrorMessage("Hasło powinno mieć co najmniej 6 znaków.");
      return;
    }

    if (isRegister && displayName.trim().length < 2) {
      setErrorMessage("Podaj swoje imię (co najmniej 2 znaki).");
      return;
    }

    setIsSubmitting(true);
    try {
      if (isRegister) {
        await registerWithEmail({
          email: cleanEmail,
          password,
          displayName,
          phone,
        });
      } else {
        await signInWithEmail(cleanEmail, password);
      }
      router.push(nextPath.startsWith("/") ? nextPath : "/panel");
      router.refresh();
    } catch (error) {
      setErrorMessage(mapFirebaseAuthError(error));
    } finally {
      setIsSubmitting(false);
    }
  }

  async function handleGoogleAuth() {
    setErrorMessage("");
    setInfoMessage("");
    setIsGoogleLoading(true);
    try {
      await signInWithGoogle();
      router.push(nextPath.startsWith("/") ? nextPath : "/panel");
      router.refresh();
    } catch (error) {
      setErrorMessage(mapFirebaseAuthError(error));
    } finally {
      setIsGoogleLoading(false);
    }
  }

  async function handlePasswordReset(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMessage("");
    setInfoMessage("");
    const targetEmail = (resetEmail || email).trim();
    if (!targetEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(targetEmail)) {
      setErrorMessage("Wpisz adres e-mail, na który mamy wysłać link resetujący.");
      return;
    }

    setIsSubmitting(true);
    try {
      await resetPassword(targetEmail);
      setInfoMessage(
        `Wysłaliśmy link do zmiany hasła na adres ${targetEmail}. Sprawdź skrzynkę (również folder Spam).`,
      );
      setShowResetBox(false);
    } catch (error) {
      setErrorMessage(mapFirebaseAuthError(error));
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="auth-card">
      <div className="form-heading">
        <span>{isRegister ? "01 / REJESTRACJA" : "01 / LOGOWANIE"}</span>
        <span className="form-spark" aria-hidden="true">
          ✳
        </span>
      </div>

      <h1 className="auth-title">
        {isRegister ? (
          <>
            Załóż konto <em>sąsiedzkie.</em>
          </>
        ) : (
          <>
            Miło Cię <em>widzieć.</em>
          </>
        )}
      </h1>
      <p className="auth-subtitle">
        {isRegister
          ? "Śledź status zgłoszeń, zapisz adres w Kołobrzegu i zlecaj naprawy jednym kliknięciem."
          : "Zaloguj się, aby sprawdzić postęp swoich napraw lub wysłać nowe zgłoszenie."}
      </p>

      <button
        type="button"
        className="google-auth-btn"
        onClick={handleGoogleAuth}
        disabled={isSubmitting || isGoogleLoading}
      >
        <GoogleIcon />
        <span>
          {isGoogleLoading ? "Łączenie z Google…" : "Kontynuuj przez Google"}
        </span>
      </button>

      <div className="auth-divider" aria-hidden="true">
        <span>lub przez e-mail</span>
      </div>

      <form className="auth-form" onSubmit={handleSubmit} noValidate>
        {isRegister && (
          <>
            <label htmlFor="auth-name">Imię i nazwisko</label>
            <input
              id="auth-name"
              name="displayName"
              type="text"
              placeholder="np. Jan Kowalski"
              autoComplete="name"
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              required
            />

            <label htmlFor="auth-phone">Numer telefonu (opcjonalnie)</label>
            <input
              id="auth-phone"
              name="phone"
              type="tel"
              placeholder="000 000 000"
              autoComplete="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />
          </>
        )}

        <label htmlFor="auth-email">Adres e-mail</label>
        <div className="input-with-icon">
          <Mail size={16} aria-hidden="true" />
          <input
            id="auth-email"
            name="email"
            type="email"
            placeholder="jan@example.com"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div className="auth-label-row">
          <label htmlFor="auth-password">Hasło</label>
          {!isRegister && (
            <button
              type="button"
              className="auth-inline-link"
              onClick={() => {
                setShowResetBox((prev) => !prev);
                setResetEmail(email);
              }}
            >
              Nie pamiętasz hasła?
            </button>
          )}
        </div>
        <div className="input-with-icon">
          <KeyRound size={16} aria-hidden="true" />
          <input
            id="auth-password"
            name="password"
            type={showPassword ? "text" : "password"}
            placeholder={isRegister ? "Minimum 6 znaków" : "Twoje hasło"}
            autoComplete={isRegister ? "new-password" : "current-password"}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button
            type="button"
            className="password-toggle"
            aria-label={showPassword ? "Ukryj hasło" : "Pokaż hasło"}
            onClick={() => setShowPassword((prev) => !prev)}
          >
            {showPassword ? (
              <EyeOff size={16} aria-hidden="true" />
            ) : (
              <Eye size={16} aria-hidden="true" />
            )}
          </button>
        </div>

        {errorMessage && (
          <div className="auth-alert auth-alert-error" role="alert">
            {errorMessage}
          </div>
        )}

        {infoMessage && (
          <div className="auth-alert auth-alert-success" role="status">
            {infoMessage}
          </div>
        )}

        <button
          type="submit"
          className="button button-dark form-submit"
          disabled={isSubmitting || isGoogleLoading}
        >
          {isSubmitting
            ? isRegister
              ? "Tworzenie konta…"
              : "Logowanie…"
            : isRegister
              ? "Utwórz konto"
              : "Zaloguj się"}{" "}
          <span aria-hidden="true">↗</span>
        </button>
      </form>

      {showResetBox && !isRegister && (
        <form className="auth-reset-box" onSubmit={handlePasswordReset}>
          <p>Wyślemy link do ustawienia nowego hasła:</p>
          <div className="auth-reset-row">
            <input
              type="email"
              placeholder="Twój adres e-mail"
              aria-label="Adres e-mail do resetu hasła"
              value={resetEmail}
              onChange={(e) => setResetEmail(e.target.value)}
            />
            <button
              type="submit"
              className="button button-light"
              disabled={isSubmitting}
            >
              Wyślij link
            </button>
          </div>
        </form>
      )}

      <div className="auth-switch">
        {isRegister ? (
          <>
            Masz już konto?{" "}
            <Link href="/logowanie">
              Zaloguj się <span aria-hidden="true">↗</span>
            </Link>
          </>
        ) : (
          <>
            Nie masz jeszcze konta?{" "}
            <Link href="/rejestracja">
              Zarejestruj się <span aria-hidden="true">↗</span>
            </Link>
          </>
        )}
      </div>
    </div>
  );
}
