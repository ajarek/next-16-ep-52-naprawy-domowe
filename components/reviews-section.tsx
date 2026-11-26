"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { subscribeToReviews, type ReviewItem } from "@/lib/firebase/firestore";
import { useAuth } from "./auth/auth-provider";

const FALLBACK_REVIEWS = [
  {
    id: "seed-1",
    quote:
      "Wreszcie ktoś, kto odbiera telefon i przyjeżdża wtedy, kiedy mówi. Kran wymieniony w pół godziny.",
    name: "Marta K.",
    place: "Kołobrzeg, Podczele",
    rating: 5,
  },
  {
    id: "seed-2",
    quote:
      "Naprawa domofonu i dwie lampy. Szybko, czysto i bez niespodzianek przy płatności.",
    name: "Tomasz R.",
    place: "Kołobrzeg, centrum",
    rating: 5,
  },
  {
    id: "seed-3",
    quote:
      "Przyjechali jeszcze tego samego dnia. Sprawnie ogarnięta spłuczka w mieszkaniu na wynajem.",
    name: "Anna i Piotr",
    place: "Kołobrzeg, port",
    rating: 5,
  },
];

export default function ReviewsSection() {
  const { user } = useAuth();
  const [liveReviews, setLiveReviews] = useState<ReviewItem[]>([]);

  useEffect(() => {
    const unsubscribe = subscribeToReviews((items) => {
      setLiveReviews(items);
    });
    return () => unsubscribe();
  }, []);

  const displayed =
    liveReviews.length >= 3
      ? liveReviews.slice(0, 3)
      : [...liveReviews, ...FALLBACK_REVIEWS].slice(0, 3);

  return (
    <section id="opinie" className="reviews section-pad">
      <div className="container">
        <div className="section-heading">
          <div>
            <div className="eyebrow">
              <span className="eyebrow-line" aria-hidden="true" /> SĄSIEDZI MÓWIĄ
            </div>
            <h2>
              Dobra robota
              <br />
              <em>niesie się dalej.</em>
            </h2>
          </div>
          <div className="review-aside">
            <div className="stars" aria-label="Ocena 5 na 5 gwiazdek">
              ★★★★★
            </div>
            <span>Opinie naszych klientów</span>
            <small>Kołobrzeg i okolice</small>
          </div>
        </div>

        <div className="review-grid">
          {displayed.map((review, index) => (
            <article className="review-card" key={review.id}>
              <div className="review-top">
                <div className="stars" aria-hidden="true">
                  {"★".repeat(review.rating)}
                </div>
                <span>0{index + 1}</span>
              </div>
              <blockquote>„{review.quote}”</blockquote>
              <div className="review-person">
                <span className="review-avatar" aria-hidden="true">
                  {review.name[0]?.toUpperCase() || "K"}
                </span>
                <span>
                  <b>{review.name}</b>
                  <small>{review.place}</small>
                </span>
                <span className="review-check" aria-hidden="true">
                  ✓
                </span>
              </div>
            </article>
          ))}
        </div>

        <div className="reviews-footer">
          <p className="price-note">
            {liveReviews.length > 0
              ? "Opinie zsynchronizowane na żywo z bazą klientów."
              : "Przykładowe opinie sąsiadów — zalogowani klienci mogą dodać własną opinię."}
          </p>
          <Link
            href={user ? "/panel#opinia" : "/logowanie?next=/panel"}
            className="text-link"
          >
            Dodaj swoją opinię <span>↗</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
