import {
  GoogleAuthProvider,
  createUserWithEmailAndPassword,
  sendEmailVerification,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
  type User,
} from "firebase/auth";
import { FirebaseError } from "firebase/app";
import { doc, getDoc, serverTimestamp, setDoc } from "firebase/firestore";
import { auth, db } from "./config";

export interface RegisterPayload {
  email: string;
  password: string;
  displayName: string;
  phone?: string;
  address?: string;
}

/**
 * Tłumaczy kody błędów Firebase Auth na zrozumiałe komunikaty po polsku.
 */
export function mapFirebaseAuthError(error: unknown): string {
  if (error instanceof FirebaseError) {
    switch (error.code) {
      case "auth/invalid-email":
        return "Podaj poprawny adres e-mail.";
      case "auth/user-disabled":
        return "To konto zostało tymczasowo zablokowane.";
      case "auth/user-not-found":
      case "auth/wrong-password":
      case "auth/invalid-credential":
        return "Nieprawidłowy adres e-mail lub hasło.";
      case "auth/email-already-in-use":
        return "Konto z tym adresem e-mail już istnieje. Zaloguj się.";
      case "auth/weak-password":
        return "Hasło jest za słabe — użyj co najmniej 6 znaków.";
      case "auth/too-many-requests":
        return "Zbyt wiele prób. Odczekaj chwilę i spróbuj ponownie.";
      case "auth/popup-closed-by-user":
        return "Logowanie przez Google zostało przerwane przed zakończeniem.";
      case "auth/popup-blocked":
        return "Przeglądarka zablokowała okno logowania Google. Zezwól na wyskakujące okna.";
      case "auth/network-request-failed":
        return "Brak połączenia z siecią. Sprawdź internet i spróbuj ponownie.";
      default:
        return "Wystąpił błąd uwierzytelniania. Spróbuj ponownie.";
    }
  }
  return "Wystąpił nieoczekiwany błąd. Spróbuj ponownie.";
}

/**
 * Tworzy lub aktualizuje dokument profilu użytkownika w kolekcji `users`.
 */
async function ensureUserProfile(
  user: User,
  extra?: { displayName?: string; phone?: string; address?: string },
): Promise<void> {
  const userRef = doc(db, "users", user.uid);
  const snap = await getDoc(userRef);

  const resolvedName =
    extra?.displayName?.trim() ||
    user.displayName?.trim() ||
    user.email?.split("@")[0] ||
    "Klient";

  if (!snap.exists()) {
    await setDoc(userRef, {
      uid: user.uid,
      email: user.email ?? "",
      displayName: resolvedName,
      phone: extra?.phone?.trim() ?? "",
      address: extra?.address?.trim() ?? "",
      role: "client",
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  } else {
    const existing = snap.data();
    const updates: Record<string, unknown> = {
      updatedAt: serverTimestamp(),
    };
    if (!existing.displayName && resolvedName) {
      updates.displayName = resolvedName;
    }
    if (extra?.phone?.trim() && !existing.phone) {
      updates.phone = extra.phone.trim();
    }
    if (extra?.address?.trim() && !existing.address) {
      updates.address = extra.address.trim();
    }
    await setDoc(userRef, updates, { merge: true });
  }
}

export async function signInWithEmail(
  email: string,
  password: string,
): Promise<User> {
  const credential = await signInWithEmailAndPassword(auth, email, password);
  await ensureUserProfile(credential.user);
  return credential.user;
}

export async function registerWithEmail(
  payload: RegisterPayload,
): Promise<User> {
  const credential = await createUserWithEmailAndPassword(
    auth,
    payload.email,
    payload.password,
  );

  const cleanName = payload.displayName.trim();
  if (cleanName) {
    await updateProfile(credential.user, { displayName: cleanName });
  }

  await ensureUserProfile(credential.user, {
    displayName: cleanName,
    phone: payload.phone,
    address: payload.address,
  });

  // Wysyłamy weryfikację e-mail bez blokowania rejestracji w razie błędu sieci.
  sendEmailVerification(credential.user).catch(() => undefined);

  return credential.user;
}

export async function signInWithGoogle(): Promise<User> {
  const provider = new GoogleAuthProvider();
  provider.setCustomParameters({ prompt: "select_account" });
  const credential = await signInWithPopup(auth, provider);
  await ensureUserProfile(credential.user);
  return credential.user;
}

export async function resetPassword(email: string): Promise<void> {
  await sendPasswordResetEmail(auth, email);
}

export async function signOutUser(): Promise<void> {
  await signOut(auth);
}
