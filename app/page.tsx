import Link from "next/link";
import Image from "next/image";
import ContactForm from "./contact-form";
import MobileNav from "./mobile-nav";

const services = [
  {
    number: "01",
    name: "Hydraulika",
    detail: "Cieknący kran, syfon, spłuczka, wymiana baterii",
    price: "od 120 zł",
    icon: "⌁",
  },
  {
    number: "02",
    name: "Elektryka",
    detail: "Gniazdka, lampy, włączniki i drobne usterki",
    price: "od 100 zł",
    icon: "ϟ",
  },
  {
    number: "03",
    name: "Montaż",
    detail: "Półki, karnisze, meble i wyposażenie łazienki",
    price: "od 90 zł",
    icon: "⌂",
  },
  {
    number: "04",
    name: "Naprawy domowe",
    detail: "Drzwi, zawiasy, listwy i wszystko, co wymaga ręki fachowca",
    price: "od 80 zł",
    icon: "✳",
  },
];

const steps = [
  {
    n: "01",
    title: "Opowiedz, co się stało",
    desc: "Wypełnij krótki formularz albo zadzwoń. Bez technicznego żargonu.",
  },
  {
    n: "02",
    title: "Ustalimy konkrety",
    desc: "Oddzwonimy, dopytamy o szczegóły i podamy wstępną wycenę.",
  },
  {
    n: "03",
    title: "Naprawione. Spokojnie.",
    desc: "Przyjeżdżamy na czas, naprawiamy i zostawiamy po sobie porządek.",
  },
];

const reviews = [
  {
    quote:
      "Wreszcie ktoś, kto odbiera telefon i przyjeżdża wtedy, kiedy mówi. Kran wymieniony w pół godziny.",
    name: "Marta K.",
    place: "Kołobrzeg, Podczele",
  },
  {
    quote:
      "Naprawa domofonu i dwie lampy. Szybko, czysto i bez niespodzianek przy płatności.",
    name: "Tomasz R.",
    place: "Kołobrzeg, centrum",
  },
  {
    quote:
      "Przyjechali jeszcze tego samego dnia. Sprawnie ogarnięta spłuczka w mieszkaniu na wynajem.",
    name: "Anna i Piotr",
    place: "Kołobrzeg, port",
  },
];

function Mark({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden="true"
    >
      <rect width="40" height="40" rx="13" fill="currentColor" />
      <path
        d="M10 23c3.2-5.3 6.3 5.3 10 0s6.8-5.3 10 0M10 17c3.2-5.3 6.3 5.3 10 0s6.8-5.3 10 0"
        stroke="#F7F5EF"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <circle cx="20" cy="30" r="1.5" fill="#E9A978" />
    </svg>
  );
}

export default function Home() {
  return (
    <main>
      <div className="topline">
        <span className="live-dot" aria-hidden="true" /> Kołobrzeg i okolice{" "}
        <span className="topline-sep" aria-hidden="true">
          /
        </span>{" "}
        Drobne naprawy bez wielkiej sprawy
      </div>
      <header className="nav-wrap">
        <nav className="nav container" aria-label="Nawigacja główna">
          <Link
            href="#start"
            className="brand"
            aria-label="Punkt Napraw — strona główna"
          >
            <Mark />
            <span>
              PUNKT<span className="brand-light">NAPRAW</span>
              <small>DOMOWI FACHOWCY · KOŁOBRZEG</small>
            </span>
          </Link>
          <div className="nav-links">
            <Link href="#uslugi">Usługi</Link>
            <Link href="#jak-dzialamy">Jak działamy</Link>
            <Link href="#opinie">Opinie</Link>
            <Link href="#kontakt">Kontakt</Link>
          </div>
          <div className="nav-actions">
            <Link href="#kontakt" className="nav-cta">
              Zgłoś usterkę <span aria-hidden="true">↗</span>
            </Link>
            <MobileNav />
          </div>
        </nav>
      </header>

      <section id="start" className="hero container">
        <div className="hero-copy">
          <div className="eyebrow">
            <span className="eyebrow-line" aria-hidden="true" /> MAŁE NAPRAWY.
            DUŻA ULGA.
          </div>
          <h1>
            Coś nie działa?
            <br />
            <span>Już działa.</span>
          </h1>
          <p className="hero-lede">
            Od cieknącego kranu po lampę, która czeka na montaż od zeszłego
            lata. Ogarniają to lokalni fachowcy z Kołobrzegu.
          </p>
          <div className="hero-actions">
            <Link href="#kontakt" className="button button-dark">
              Opowiedz nam o usterce <span aria-hidden="true">↗</span>
            </Link>
            <Link className="text-link" href="#uslugi">
              Zobacz, co naprawiamy <span aria-hidden="true">↓</span>
            </Link>
          </div>
          <div className="hero-proof">
            <div className="avatar-stack" aria-hidden="true">
              <span>M</span>
              <span>J</span>
              <span>A</span>
              <span>+</span>
            </div>
            <div>
              <strong>Blisko. Po sąsiedzku.</strong>
              <small>Obsługujemy Kołobrzeg i okolice</small>
            </div>
            <div className="proof-divider" aria-hidden="true" />
            <div>
              <strong>Bez niespodzianek</strong>
              <small>Wycena przed rozpoczęciem pracy</small>
            </div>
          </div>
        </div>
        <div className="hero-art">
          <div className="art-sun" aria-hidden="true" />
          <div className="art-label">
            <span className="live-dot" aria-hidden="true" /> DZISIAJ W
            KOŁOBRZEGU <b aria-hidden="true">✳</b>
          </div>
          <Image
            src="/images/hero-foto.png"
            alt="Lokalny fachowiec podczas drobnych napraw domowych w Kołobrzegu"
            width={560}
            height={560}
            className="hero-photo"
            priority
          />
          <div className="art-note">
            <span className="note-spark" aria-hidden="true">
              ✳
            </span>
            <span>
              <b>Jesteśmy stąd.</b>
              <small>Znamy te klatki, ulice i nadmorskie mieszkania.</small>
            </span>
          </div>
          <span className="art-orbit orbit-one" aria-hidden="true" />
          <span className="art-orbit orbit-two" aria-hidden="true" />
        </div>
        <div className="hero-bottom" aria-hidden="true">
          <span>01 — WIZYTA</span>
          <span className="hero-bottom-line" />
          <span>Spokojnie, ogarniemy.</span>
          <span>SCROLL ↓</span>
        </div>
      </section>

      <section id="uslugi" className="services section-pad">
        <div className="container">
          <div className="section-heading">
            <div>
              <div className="eyebrow">
                <span className="eyebrow-line" aria-hidden="true" /> W CZYM
                POMOŻEMY
              </div>
              <h2>
                Nie trzeba znać
                <br />
                fachowego <em>słownictwa.</em>
              </h2>
            </div>
            <p>
              Kran kapie? Gniazdko nie działa? Wystarczy, że nam pokażesz —
              resztą zajmiemy się my.
            </p>
          </div>
          <div className="service-grid">
            {services.map((service) => (
              <article className="service-card" key={service.number}>
                <div className="service-meta">
                  <span>{service.number} / 04</span>
                  <span className="service-icon" aria-hidden="true">
                    {service.icon}
                  </span>
                </div>
                <h3>{service.name}</h3>
                <p>{service.detail}</p>
                <div className="service-foot">
                  <span>{service.price}</span>
                  <Link
                    href="#kontakt"
                    aria-label={`Zgłoś usługę: ${service.name}`}
                  >
                    <span aria-hidden="true">↗</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
          <p className="price-note">
            Podane ceny są orientacyjne. Dokładną wycenę potwierdzimy po
            rozmowie i przed rozpoczęciem pracy.
          </p>
        </div>
      </section>

      <section id="jak-dzialamy" className="process section-pad">
        <div className="container process-inner">
          <div className="process-intro">
            <div className="eyebrow eyebrow-light">
              <span className="eyebrow-line" aria-hidden="true" /> PROSTO, BEZ
              KOMBINOWANIA
            </div>
            <h2>
              Trzy kroki.
              <br />
              <em>Po kłopocie.</em>
            </h2>
            <p>
              Wiemy, że usterka sama w sobie potrafi zepsuć dzień. Umawianie
              fachowca nie powinno go pogarszać.
            </p>
            <Link href="#kontakt" className="button button-light">
              Zgłoś naprawę <span aria-hidden="true">↗</span>
            </Link>
          </div>
          <div className="steps">
            {steps.map((step) => (
              <article className="step" key={step.n}>
                <span className="step-number">{step.n}</span>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.desc}</p>
                </div>
                <span className="step-arrow" aria-hidden="true">
                  ↗
                </span>
              </article>
            ))}
          </div>
        </div>
        <div className="process-wave" aria-hidden="true">
          KOŁOBRZEG &nbsp;·&nbsp; ULICA ZA ULICĄ &nbsp;·&nbsp; KOŁOBRZEG
          &nbsp;·&nbsp; ULICA ZA ULICĄ &nbsp;·&nbsp;
        </div>
      </section>

      <section id="opinie" className="reviews section-pad">
        <div className="container">
          <div className="section-heading">
            <div>
              <div className="eyebrow">
                <span className="eyebrow-line" aria-hidden="true" /> SĄSIEDZI
                MÓWIĄ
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
            {reviews.map((review, index) => (
              <article className="review-card" key={review.name}>
                <div className="review-top">
                  <div className="stars" aria-hidden="true">
                    ★★★★★
                  </div>
                  <span>0{index + 1}</span>
                </div>
                <blockquote>„{review.quote}”</blockquote>
                <div className="review-person">
                  <span className="review-avatar" aria-hidden="true">
                    {review.name[0]}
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
          <p className="price-note">
            Przykładowe opinie — zastąp je opiniami klientów przed publikacją.
          </p>
        </div>
      </section>

      <section id="kontakt" className="contact section-pad">
        <div className="container contact-grid">
          <div className="contact-copy">
            <div className="contact-intro">
              <div className="eyebrow eyebrow-light">
                <span className="eyebrow-line" aria-hidden="true" /> PIERWSZY KROK
                JEST PROSTY
              </div>
              <h2>
                Opowiedz.
                <br />
                <em>My ogarniemy.</em>
              </h2>
              <p>
                Krótka wiadomość wystarczy, żebyśmy mogli zacząć. Odezwiemy się
                i ustalimy dogodny termin.
              </p>
            </div>

            <div className="contact-visual">
              <div className="contact-visual-media">
                <Image
                  src="/images/contact-craft.jpg"
                  alt="Narzędzia domowego fachowca oraz szkic mieszkania w Kołobrzegu"
                  width={1376}
                  height={768}
                  className="contact-visual-img"
                />
                <span className="contact-visual-badge">
                  <span className="live-dot" aria-hidden="true" /> SZYBKA WYCENA
                </span>
              </div>
              <div className="contact-visual-body">
                <span>CO PRZYSPIESZY WYCENĘ?</span>
                <ul className="contact-checklist">
                  <li>
                    <b aria-hidden="true">01</b> Zdjęcie usterki — od razu
                    dobierzemy narzędzia i części
                  </li>
                  <li>
                    <b aria-hidden="true">02</b> Adres i dogodna pora — łatwiej
                    zaplanujemy dojazd
                  </li>
                  <li>
                    <b aria-hidden="true">03</b> Krótki opis — bez
                    specjalistycznych nazw
                  </li>
                </ul>
              </div>
            </div>

            <div className="contact-meta">
              <div className="contact-location">
                <span className="location-icon" aria-hidden="true">
                  ⌖
                </span>
                <span>
                  <b>Kołobrzeg i najbliższe okolice</b>
                  <small>Od centrum po Podczele i Dźwirzyno</small>
                </span>
              </div>
              <div className="contact-hours">
                <span>GODZINY PRACY</span>
                <b>Pon–Pt, 8:00–18:00</b>
                <small>
                  W pilnych sprawach — napisz, zobaczymy co da się zrobić.
                </small>
              </div>
            </div>
          </div>
          <ContactForm />
        </div>
      </section>

      <footer className="footer">
        <div className="container footer-main">
          <Link href="#start" className="brand footer-brand">
            <Mark />
            <span>
              PUNKT<span className="brand-light">NAPRAW</span>
              <small>DOMOWI FACHOWCY · KOŁOBRZEG</small>
            </span>
          </Link>
          <p>
            Spokojnie, ogarniemy.
            <br />
            <span>Drobne naprawy w Kołobrzegu.</span>
          </p>
          <Link href="#start" className="back-top">
            WRÓĆ NA GÓRĘ <span aria-hidden="true">↑</span>
          </Link>
        </div>
        <div className="container footer-bottom">
          <span>© 2026 Punkt Napraw</span>
          <span>
            Zrobione po sąsiedzku <b aria-hidden="true">✳</b> w Kołobrzegu
          </span>
          <Link href="#kontakt">
            Napisz do nas <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </footer>
    </main>
  );
}
