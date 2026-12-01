"use client";

import { useEffect, useMemo, useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  CalendarClock,
  CheckCircle2,
  LogOut,
  MapPin,
  Phone,
  Plus,
  ShieldCheck,
  Sparkles,
  Star,
  Wrench,
} from "lucide-react";
import {
  PREFERRED_TIME_OPTIONS,
  REPAIR_CATEGORY_OPTIONS,
  REPAIR_STATUS_META,
  type RepairStatus,
} from "@/lib/contact";
import { signOutUser } from "@/lib/firebase/auth";
import {
  cancelRepairRequest,
  createReview,
  subscribeToAllRepairRequests,
  subscribeToUserRepairRequests,
  updateRepairRequestByAdmin,
  updateUserProfile,
  type RepairRequest,
} from "@/lib/firebase/firestore";
import { useAuth } from "@/components/auth/auth-provider";

const PROGRESS_STEPS: RepairStatus[] = [
  "nowe",
  "w_wycenie",
  "umowione",
  "zakonczone",
];

function getCategoryLabel(category: string): string {
  return (
    REPAIR_CATEGORY_OPTIONS.find((item) => item.value === category)?.label ??
    category
  );
}

function getPreferredTimeLabel(time: string): string {
  return (
    PREFERRED_TIME_OPTIONS.find((item) => item.value === time)?.label ?? time
  );
}

function formatDate(date: Date | null): string {
  if (!date) return "przed chwilą";
  return new Intl.DateTimeFormat("pl-PL", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
}

function mapAdminUpdateError(error: unknown): string {
  if (
    typeof error === "object" &&
    error !== null &&
    "code" in error &&
    (error as { code?: unknown }).code === "permission-denied"
  ) {
    return "Brak uprawnień do zmiany statusu w Firestore. Wyloguj się i zaloguj ponownie lub sprawdź reguły dostępu.";
  }
  return "Nie udało się zapisać zmian. Spróbuj ponownie.";
}

function AdminRequestEditor({ item }: { item: RepairRequest }) {
  const [statusInput, setStatusInput] = useState<RepairStatus | null>(null);
  const [estimatedPriceInput, setEstimatedPriceInput] = useState<string | null>(
    null,
  );
  const [adminNoteInput, setAdminNoteInput] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState("");

  const status = statusInput ?? item.status;
  const estimatedPrice = estimatedPriceInput ?? item.estimatedPrice ?? "";
  const adminNote = adminNoteInput ?? item.adminNote ?? "";

  async function handleSave(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaving(true);
    setSaved(false);
    setError("");
    try {
      await updateRepairRequestByAdmin(item.id, {
        status,
        estimatedPrice,
        adminNote,
      });
      setStatusInput(null);
      setEstimatedPriceInput(null);
      setAdminNoteInput(null);
      setSaved(true);
    } catch (err) {
      setError(mapAdminUpdateError(err));
    } finally {
      setSaving(false);
    }
  }

  return (
    <form className="admin-editor" onSubmit={handleSave}>
      <div className="admin-editor-grid">
        <div>
          <label htmlFor={`status-${item.id}`}>Status</label>
          <select
            id={`status-${item.id}`}
            value={status}
            onChange={(e) => {
              setStatusInput(e.target.value as RepairStatus);
              setSaved(false);
              setError("");
            }}
          >
            {(Object.keys(REPAIR_STATUS_META) as RepairStatus[]).map((key) => (
              <option key={key} value={key}>
                {REPAIR_STATUS_META[key].label}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor={`price-${item.id}`}>Wstępna wycena</label>
          <input
            id={`price-${item.id}`}
            type="text"
            placeholder="np. 140–180 zł"
            value={estimatedPrice}
            onChange={(e) => {
              setEstimatedPriceInput(e.target.value);
              setSaved(false);
              setError("");
            }}
          />
        </div>
      </div>

      <label htmlFor={`note-${item.id}`}>Notatka dla klienta</label>
      <input
        id={`note-${item.id}`}
        type="text"
        placeholder="np. Możemy przyjechać w czwartek o 10:00"
        value={adminNote}
        onChange={(e) => {
          setAdminNoteInput(e.target.value);
          setSaved(false);
          setError("");
        }}
      />

      <div className="admin-editor-actions">
        <button
          type="submit"
          className="button button-dark button-compact"
          disabled={saving}
        >
          {saving ? "Zapisywanie…" : "Zapisz zmiany"}
        </button>
        {saved && <span className="admin-saved-badge">Zapisano w Firestore</span>}
      </div>
      {error && (
        <p className="admin-error-message" role="alert">
          {error}
        </p>
      )}
    </form>
  );
}

export default function ClientDashboard() {
  const router = useRouter();
  const { user, profile, loading, isAdmin, refreshProfile } = useAuth();

  const [activeTab, setActiveTab] = useState<"client" | "admin">("client");
  const [requests, setRequests] = useState<RepairRequest[]>([]);
  const [allRequests, setAllRequests] = useState<RepairRequest[]>([]);
  const [adminLoadError, setAdminLoadError] = useState("");
  const [loadedForUid, setLoadedForUid] = useState<string | null>(null);
  const [statusFilter, setStatusFilter] = useState<"wszystkie" | RepairStatus>(
    "wszystkie",
  );

  // Profil
  const [displayNameInput, setDisplayNameInput] = useState<string | null>(null);
  const [phoneInput, setPhoneInput] = useState<string | null>(null);
  const [addressInput, setAddressInput] = useState<string | null>(null);
  const [profileSaving, setProfileSaving] = useState(false);
  const [profileMessage, setProfileMessage] = useState("");

  const displayName =
    displayNameInput ?? (profile?.displayName || user?.displayName || "");
  const phone = phoneInput ?? (profile?.phone || "");
  const address = addressInput ?? (profile?.address || "");
  const requestsLoading = Boolean(user && loadedForUid !== user.uid);
  const visibleAllRequests = useMemo(
    () => (isAdmin ? allRequests : []),
    [isAdmin, allRequests],
  );

  // Opinia
  const [reviewPlace, setReviewPlace] = useState("Kołobrzeg, centrum");
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewQuote, setReviewQuote] = useState("");
  const [reviewSaving, setReviewSaving] = useState(false);
  const [reviewFeedback, setReviewFeedback] = useState("");

  useEffect(() => {
    if (!loading && !user) {
      router.replace("/logowanie?next=/panel");
    }
  }, [loading, user, router]);

  useEffect(() => {
    if (!user) return;
    const uid = user.uid;
    const unsubUser = subscribeToUserRepairRequests(
      uid,
      (items) => {
        setRequests(items);
        setLoadedForUid(uid);
      },
      () => {
        setLoadedForUid(uid);
      },
    );
    return () => unsubUser();
  }, [user]);

  useEffect(() => {
    if (!isAdmin) return;
    const unsubAll = subscribeToAllRepairRequests(
      (items) => {
        setAllRequests(items);
        setAdminLoadError("");
      },
      () => {
        setAdminLoadError(
          "Nie udało się pobrać wszystkich zgłoszeń z Firestore.",
        );
      },
    );
    return () => unsubAll();
  }, [isAdmin]);

  const activeList = useMemo(() => {
    const source =
      activeTab === "admin" && isAdmin ? visibleAllRequests : requests;
    if (statusFilter === "wszystkie") return source;
    return source.filter((item) => item.status === statusFilter);
  }, [activeTab, isAdmin, visibleAllRequests, requests, statusFilter]);

  const stats = useMemo(() => {
    const source =
      activeTab === "admin" && isAdmin ? visibleAllRequests : requests;
    return {
      total: source.length,
      active: source.filter(
        (r) => r.status !== "zakonczone" && r.status !== "anulowane",
      ).length,
      done: source.filter((r) => r.status === "zakonczone").length,
    };
  }, [activeTab, isAdmin, visibleAllRequests, requests]);

  async function handleProfileSave(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!user) return;
    setProfileSaving(true);
    setProfileMessage("");
    try {
      await updateUserProfile(user.uid, {
        displayName: displayName || "Klient",
        phone,
        address,
      });
      await refreshProfile();
      setProfileMessage("Dane zapisane — formularz zgłoszeń będzie je podpowiadał.");
    } catch {
      setProfileMessage("Nie udało się zapisać danych profilu.");
    } finally {
      setProfileSaving(false);
    }
  }

  async function handleReviewSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!user) return;
    if (reviewQuote.trim().length < 10) {
      setReviewFeedback("Napisz krótką opinię (co najmniej 10 znaków).");
      return;
    }
    setReviewSaving(true);
    setReviewFeedback("");
    try {
      await createReview({
        userId: user.uid,
        name: displayName || user.displayName || "Klient",
        place: reviewPlace,
        quote: reviewQuote,
        rating: reviewRating,
      });
      setReviewQuote("");
      setReviewFeedback("Dziękujemy! Twoja opinia jest już widoczna na stronie głównej.");
    } catch {
      setReviewFeedback("Nie udało się dodać opinii. Spróbuj ponownie.");
    } finally {
      setReviewSaving(false);
    }
  }

  async function handleLogout() {
    await signOutUser();
    router.push("/");
    router.refresh();
  }

  if (loading || !user) {
    return (
      <section className="panel-shell container">
        <div className="panel-loading">Ładowanie Twojej strefy klienta…</div>
      </section>
    );
  }

  return (
    <section className="panel-shell container">
      <div className="panel-hero">
        <div>
          <div className="eyebrow">
            <span className="eyebrow-line" aria-hidden="true" /> STREFA KLIENTA
          </div>
          <h1>
            Cześć,{" "}
            <em>{displayName || user.email?.split("@")[0] || "Sąsiedzie"}</em>.
          </h1>
          <p className="panel-subtitle">
            {user.email}
            {!user.emailVerified && " · E-mail niezweryfikowany"}
          </p>
        </div>

        <div className="panel-hero-actions">
          <Link href="/#kontakt" className="button button-dark">
            <Plus size={18} aria-hidden="true" />
            Nowe zgłoszenie
          </Link>
          <button
            type="button"
            className="panel-logout-btn"
            onClick={handleLogout}
          >
            <LogOut size={16} aria-hidden="true" />
            Wyloguj
          </button>
        </div>
      </div>

      {isAdmin && (
        <div className="panel-tabs" role="tablist" aria-label="Widok panelu">
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "client"}
            className={activeTab === "client" ? "panel-tab is-active" : "panel-tab"}
            onClick={() => setActiveTab("client")}
          >
            Moje zgłoszenia ({requests.length})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "admin"}
            className={activeTab === "admin" ? "panel-tab is-active" : "panel-tab"}
            onClick={() => setActiveTab("admin")}
          >
            <ShieldCheck size={16} aria-hidden="true" />
            Panel Fachowca ({visibleAllRequests.length})
          </button>
        </div>
      )}

      <div className="panel-stats">
        <div className="panel-stat-card">
          <span>WSZYSTKIE ZGŁOSZENIA</span>
          <strong>{stats.total}</strong>
        </div>
        <div className="panel-stat-card">
          <span>W TOKU / OCZEKUJĄCE</span>
          <strong>{stats.active}</strong>
        </div>
        <div className="panel-stat-card">
          <span>NAPRAWIONE</span>
          <strong>{stats.done}</strong>
        </div>
      </div>

      <div className="panel-grid">
        <div className="panel-main">
          <div className="panel-section-head">
            <h2>
              {activeTab === "admin" && isAdmin
                ? "Wszystkie zgłoszenia z Kołobrzegu"
                : "Twoje zgłoszenia napraw"}
            </h2>
            <select
              aria-label="Filtruj zgłoszenia po statusie"
              className="panel-filter"
              value={statusFilter}
              onChange={(e) =>
                setStatusFilter(e.target.value as "wszystkie" | RepairStatus)
              }
            >
              <option value="wszystkie">Wszystkie statusy</option>
              {(Object.keys(REPAIR_STATUS_META) as RepairStatus[]).map((key) => (
                <option key={key} value={key}>
                  {REPAIR_STATUS_META[key].label}
                </option>
              ))}
            </select>
          </div>

          {activeTab === "admin" && isAdmin && adminLoadError && (
            <p className="admin-error-message" role="alert">
              {adminLoadError}
            </p>
          )}

          {requestsLoading ? (
            <div className="panel-empty">Pobieranie zgłoszeń z Firestore…</div>
          ) : activeList.length === 0 ? (
            <div className="panel-empty">
              <Wrench size={26} aria-hidden="true" />
              <h3>Brak zgłoszeń w tym widoku</h3>
              <p>
                Masz kran do dokręcenia albo lampę do powieszenia? Zgłoś usterkę
                w minutę.
              </p>
              <Link href="/#kontakt" className="button button-dark">
                Zgłoś pierwszą naprawę <span aria-hidden="true">↗</span>
              </Link>
            </div>
          ) : (
            <div className="request-list">
              {activeList.map((item) => {
                const statusMeta =
                  REPAIR_STATUS_META[item.status] ?? REPAIR_STATUS_META.nowe;
                const stepIndex = PROGRESS_STEPS.indexOf(
                  item.status === "w_trakcie" ? "umowione" : item.status,
                );

                return (
                  <article className="request-card" key={item.id}>
                    <div className="request-top">
                      <span className="request-code">
                        #{item.id.slice(0, 6).toUpperCase()} ·{" "}
                        {getCategoryLabel(item.category)}
                      </span>
                      <span className={`status-pill status-${statusMeta.tone}`}>
                        {statusMeta.label}
                      </span>
                    </div>

                    <p className="request-issue">{item.issue}</p>

                    <div className="request-meta">
                      <span>
                        <CalendarClock size={14} aria-hidden="true" />
                        {getPreferredTimeLabel(item.preferredTime)}
                      </span>
                      {item.address && (
                        <span>
                          <MapPin size={14} aria-hidden="true" />
                          {item.address}
                        </span>
                      )}
                      <span>
                        <Phone size={14} aria-hidden="true" />
                        {item.phone}
                      </span>
                      <span>Dodano: {formatDate(item.createdAt)}</span>
                    </div>

                    {item.photoUrl && (
                      <div className="request-photo-wrap">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={item.photoUrl}
                          alt={`Zdjęcie usterki do zgłoszenia ${item.id.slice(0, 6)}`}
                          className="request-photo-thumb"
                        />
                      </div>
                    )}

                    {item.status !== "anulowane" && (
                      <div className="request-progress" aria-label="Postęp realizacji">
                        {PROGRESS_STEPS.map((stepKey, idx) => {
                          const reached = stepIndex >= idx;
                          return (
                            <div
                              key={stepKey}
                              className={
                                reached ? "progress-step is-reached" : "progress-step"
                              }
                            >
                              <span className="progress-dot" />
                              <small>{REPAIR_STATUS_META[stepKey].label}</small>
                            </div>
                          );
                        })}
                      </div>
                    )}

                    {(item.estimatedPrice || item.adminNote) && (
                      <div className="request-handyman-note">
                        <Sparkles size={15} aria-hidden="true" />
                        <div>
                          {item.estimatedPrice && (
                            <strong>Wstępna wycena: {item.estimatedPrice}</strong>
                          )}
                          {item.adminNote && <p>{item.adminNote}</p>}
                        </div>
                      </div>
                    )}

                    {activeTab === "client" && item.status === "nowe" && (
                      <div className="request-actions">
                        <button
                          type="button"
                          className="request-cancel-btn"
                          onClick={() => cancelRepairRequest(item.id)}
                        >
                          Anuluj zgłoszenie
                        </button>
                      </div>
                    )}

                    {activeTab === "admin" && isAdmin && (
                      <AdminRequestEditor item={item} />
                    )}
                  </article>
                );
              })}
            </div>
          )}
        </div>

        <aside className="panel-sidebar">
          <form className="panel-side-card" onSubmit={handleProfileSave}>
            <div className="form-heading">
              <span>01 / TWÓJ PROFIL</span>
              <span className="form-spark" aria-hidden="true">
                ✳
              </span>
            </div>
            <p className="panel-side-desc">
              Zapisz dane raz — automatycznie uzupełnią formularz zgłoszeń.
            </p>

            <label htmlFor="profile-name">Imię i nazwisko</label>
            <input
              id="profile-name"
              type="text"
              value={displayName}
              onChange={(e) => setDisplayNameInput(e.target.value)}
              required
            />

            <label htmlFor="profile-phone">Telefon kontaktowy</label>
            <input
              id="profile-phone"
              type="tel"
              placeholder="000 000 000"
              value={phone}
              onChange={(e) => setPhoneInput(e.target.value)}
            />

            <label htmlFor="profile-address">Domyślny adres w Kołobrzegu</label>
            <input
              id="profile-address"
              type="text"
              placeholder="np. ul. Ratuszowa 5/12"
              value={address}
              onChange={(e) => setAddressInput(e.target.value)}
            />

            <button
              type="submit"
              className="button button-dark form-submit"
              disabled={profileSaving}
            >
              {profileSaving ? "Zapisywanie…" : "Zapisz dane profilu"}
            </button>

            {profileMessage && (
              <small className="form-note form-status-success">
                {profileMessage}
              </small>
            )}
          </form>

          <form id="opinia" className="panel-side-card" onSubmit={handleReviewSubmit}>
            <div className="form-heading">
              <span>02 / DODAJ OPINIĘ</span>
              <Star size={16} aria-hidden="true" />
            </div>
            <p className="panel-side-desc">
              Jesteś po wizycie? Podziel się opinią z sąsiadami z Kołobrzegu.
            </p>

            <label htmlFor="review-place">Dzielnica / okolica</label>
            <input
              id="review-place"
              type="text"
              value={reviewPlace}
              onChange={(e) => setReviewPlace(e.target.value)}
              placeholder="np. Kołobrzeg, Podczele"
            />

            <label htmlFor="review-rating">Ocena</label>
            <select
              id="review-rating"
              value={reviewRating}
              onChange={(e) => setReviewRating(Number(e.target.value))}
            >
              <option value={5}>★★★★★ (5/5 — Świetnie)</option>
              <option value={4}>★★★★☆ (4/5 — Bardzo dobrze)</option>
              <option value={3}>★★★☆☆ (3/5 — W porządku)</option>
            </select>

            <label htmlFor="review-quote">Twoja opinia</label>
            <textarea
              id="review-quote"
              rows={3}
              placeholder="Jak przebiegła naprawa?"
              value={reviewQuote}
              onChange={(e) => setReviewQuote(e.target.value)}
            />

            <button
              type="submit"
              className="button button-dark form-submit"
              disabled={reviewSaving}
            >
              {reviewSaving ? "Publikowanie…" : "Opublikuj opinię"}
            </button>

            {reviewFeedback && (
              <small className="form-note form-status-success">
                <CheckCircle2 size={14} aria-hidden="true" /> {reviewFeedback}
              </small>
            )}
          </form>
        </aside>
      </div>
    </section>
  );
}
