import Link from "next/link"
import ContactForm from "./contact-form"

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
]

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
]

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
]

function Mark({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox='0 0 40 40'
      fill='none'
      aria-hidden='true'
    >
      <rect width='40' height='40' rx='13' fill='currentColor' />
      <path
        d='M10 23c3.2-5.3 6.3 5.3 10 0s6.8-5.3 10 0M10 17c3.2-5.3 6.3 5.3 10 0s6.8-5.3 10 0'
        stroke='#F7F5EF'
        strokeWidth='2.2'
        strokeLinecap='round'
      />
      <circle cx='20' cy='30' r='1.5' fill='#E9A978' />
    </svg>
  )
}

export default function Home() {
  return (
    <main>
      <div className='topline'>
        <span className='live-dot' /> Kołobrzeg i okolice{" "}
        <span className='topline-sep'>/</span> Drobne naprawy bez wielkiej
        sprawy
      </div>
      <header className='nav-wrap'>
        <nav className='nav container' aria-label='Nawigacja główna'>
          <Link
            href='#start'
            className='brand'
            aria-label='Punkt Napraw — strona główna'
          >
            <Mark />
            <span>
              PUNKT<span className='brand-light'>NAPRAW</span>
              <small>DOMOWI FACHOWCY · KOŁOBRZEG</small>
            </span>
          </Link>
          <div className='nav-links'>
            <Link href='#uslugi'>Usługi</Link>
            <Link href='#jak-dzialamy'>Jak działamy</Link>
            <Link href='#opinie'>Opinie</Link>
            <Link href='#kontakt'>Kontakt</Link>
          </div>
          <Link href='#kontakt' className='nav-cta'>
            Zgłoś usterkę <span>↗</span>
          </Link>
        </nav>
      </header>

      <section id='start' className='hero container'>
        <div className='hero-copy'>
          <div className='eyebrow'>
            <span className='eyebrow-line' /> MAŁE NAPRAWY. DUŻA ULGА.
          </div>
          <h1>
            Coś nie działa?
            <br />
            <span>Już działa.</span>
          </h1>
          <p className='hero-lede'>
            Od cieknącego kranu po lampę, która czeka na montaż od zeszłego
            lata. Ogarniają to lokalni fachowcy z Kołobrzegu.
          </p>
          <div className='hero-actions'>
            <Link href='#kontakt' className='button button-dark'>
              Opowiedz nam o usterce <span>↗</span>
            </Link>
            <a className='text-link' href='#uslugi'>
              Zobacz, co naprawiamy <span>↓</span>
            </a>
          </div>
          <div className='hero-proof'>
            <div className='avatar-stack'>
              <span>M</span>
              <span>J</span>
              <span>A</span>
              <span>+</span>
            </div>
            <div>
              <strong>Blisko. Po sąsiedzku.</strong>
              <small>Obsługujemy Kołobrzeg i okolice</small>
            </div>
            <div className='proof-divider' />
            <div>
              <strong>Bez niespodzianek</strong>
              <small>Wycena przed rozpoczęciem pracy</small>
            </div>
          </div>
        </div>
        <div
          className='hero-art'
          aria-label='Ilustracja fachowca naprawiającego dom'
          role='img'
        >
          <div className='art-sun' />
          <div className='art-label'>
            <span className='live-dot' /> DZISIAJ W KOŁOBRZEGU <b>✳</b>
          </div>
          <svg
            viewBox='0 0 590 560'
            className='house-art'
            fill='none'
            aria-hidden='true'
          >
            <path
              d='M48 457c85-23 153 21 246-2 102-25 163 12 254-13'
              stroke='#A8B6AA'
              strokeWidth='2'
              strokeLinecap='round'
              strokeDasharray='2 9'
            />
            <path d='M103 250 291 96l190 154v202H103V250Z' fill='#E9E1D4' />
            <path
              d='M71 258 291 76l223 182-21 25L291 111 91 284l-20-26Z'
              fill='#324C43'
            />
            <path d='M164 451V300h111v151' fill='#B86E4C' />
            <path d='M182 451V316h75v135' stroke='#F2D8BF' strokeWidth='3' />
            <path d='M320 281h103v102H320z' fill='#AAC6C2' />
            <path
              d='M370 281v102m-50-51h103'
              stroke='#F7F5EF'
              strokeWidth='7'
            />
            <path
              d='M123 455h370'
              stroke='#324C43'
              strokeWidth='4'
              strokeLinecap='round'
            />
            <path d='M109 325h35v72h-35z' fill='#D9C6A9' />
            <circle cx='276' cy='377' r='3' fill='#F2D8BF' />
            <path d='m376 174 22-32 22 32' fill='#D7956D' />
            <circle cx='398' cy='195' r='18' fill='#DDA783' />
            <path
              d='M370 195c2-23 46-27 56-1l-9-6-8-9-11 10-21 6Z'
              fill='#324C43'
            />
            <path
              d='M374 219c-20 2-34 19-36 44l-8 89 69 17 20-100c5-25-17-49-45-50Z'
              fill='#526F61'
            />
            <path
              d='m356 260-34 69 28 10 35-55m33-8 34 42-18 18-39-30'
              stroke='#324C43'
              strokeWidth='13'
              strokeLinecap='round'
              strokeLinejoin='round'
            />
            <path
              d='m351 346-15 77m65-57 7 66'
              stroke='#38483E'
              strokeWidth='17'
              strokeLinecap='round'
            />
            <path
              d='m327 428 24 1 3 15-35 1c-9 0-10-8-4-12l12-5Zm77 3 21 1 13 15-35 1c-9 0-11-8-5-12l6-5Z'
              fill='#B86E4C'
            />
            <path
              d='M325 314h32'
              stroke='#E9A978'
              strokeWidth='6'
              strokeLinecap='round'
            />
            <circle cx='356' cy='314' r='12' fill='#E9A978' />
            <path
              d='m353 310 7 8m0-8-7 8'
              stroke='#F7F5EF'
              strokeWidth='2'
              strokeLinecap='round'
            />
            <path
              d='M77 440c-6-29 2-44 19-45 12 0 17 20 8 45m372 0c2-22 12-34 26-32 12 2 13 17 3 32'
              stroke='#79907A'
              strokeWidth='4'
              strokeLinecap='round'
            />
            <path
              d='M77 419c-16-12-17-27-7-31 11-3 20 15 19 27 1-19 12-30 21-25 9 6 2 20-11 31m374-6c-15-14-11-27-2-28 10-1 15 13 11 24 8-15 20-19 26-12s-3 18-17 25'
              fill='#9EAF96'
            />
          </svg>
          <div className='art-note'>
            <span className='note-spark'>✳</span>
            <span>
              <b>Jesteśmy stąd.</b>
              <small>Znamy te klatki, ulice i nadmorskie mieszkania.</small>
            </span>
          </div>
          <span className='art-orbit orbit-one' />
          <span className='art-orbit orbit-two' />
        </div>
        <div className='hero-bottom'>
          <span>01 — WIZYTA</span>
          <span className='hero-bottom-line' />
          <span>Spokojnie, ogarniemy.</span>
          <span>SCROLL ↓</span>
        </div>
      </section>

      <section id='uslugi' className='services section-pad'>
        <div className='container'>
          <div className='section-heading'>
            <div>
              <div className='eyebrow'>
                <span className='eyebrow-line' /> W CZYM POMOŻEMY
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
          <div className='service-grid'>
            {services.map((service) => (
              <article className='service-card' key={service.number}>
                <div className='service-meta'>
                  <span>{service.number} / 04</span>
                  <span className='service-icon'>{service.icon}</span>
                </div>
                <h3>{service.name}</h3>
                <p>{service.detail}</p>
                <div className='service-foot'>
                  <span>{service.price}</span>
                  <Link
                    href='#kontakt'
                    aria-label={`Zgłoś usługę: ${service.name}`}
                  >
                    ↗
                  </Link>
                </div>
              </article>
            ))}
          </div>
          <p className='price-note'>
            Podane ceny są orientacyjne. Dokładną wycenę potwierdzimy po
            rozmowie i przed rozpoczęciem pracy.
          </p>
        </div>
      </section>

      <section id='jak-dzialamy' className='process section-pad'>
        <div className='container process-inner'>
          <div className='process-intro'>
            <div className='eyebrow eyebrow-light'>
              <span className='eyebrow-line' /> PROSTO, BEZ KOMBINOWANIA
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
            <Link href='#kontakt' className='button button-light'>
              Zgłoś naprawę <span>↗</span>
            </Link>
          </div>
          <div className='steps'>
            {steps.map((step) => (
              <article className='step' key={step.n}>
                <span className='step-number'>{step.n}</span>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.desc}</p>
                </div>
                <span className='step-arrow'>↗</span>
              </article>
            ))}
          </div>
        </div>
        <div className='process-wave' aria-hidden='true'>
          KOŁOBRZEG &nbsp;·&nbsp; ULICA ZA ULICĄ &nbsp;·&nbsp; KOŁOBRZEG
          &nbsp;·&nbsp; ULICA ZA ULICĄ &nbsp;·&nbsp;
        </div>
      </section>

      <section id='opinie' className='reviews section-pad'>
        <div className='container'>
          <div className='section-heading'>
            <div>
              <div className='eyebrow'>
                <span className='eyebrow-line' /> SĄSIEDZI MÓWIĄ
              </div>
              <h2>
                Dobra robota
                <br />
                <em>niesie się dalej.</em>
              </h2>
            </div>
            <div className='review-aside'>
              <div className='stars'>★★★★★</div>
              <span>Opinie naszych klientów</span>
              <small>Kołobrzeg i okolice</small>
            </div>
          </div>
          <div className='review-grid'>
            {reviews.map((review, index) => (
              <article className='review-card' key={review.name}>
                <div className='review-top'>
                  <div className='stars'>★★★★★</div>
                  <span>0{index + 1}</span>
                </div>
                <blockquote>„{review.quote}”</blockquote>
                <div className='review-person'>
                  <span className='review-avatar'>{review.name[0]}</span>
                  <span>
                    <b>{review.name}</b>
                    <small>{review.place}</small>
                  </span>
                  <span className='review-check'>✓</span>
                </div>
              </article>
            ))}
          </div>
          <p className='price-note'>
            Przykładowe opinie — zastąp je opiniami klientów przed publikacją.
          </p>
        </div>
      </section>

      <section id='kontakt' className='contact section-pad'>
        <div className='container contact-grid'>
          <div className='contact-copy'>
            <div className='eyebrow eyebrow-light'>
              <span className='eyebrow-line' /> PIERWSZY KROK JEST PROSTY
            </div>
            <h2>
              Opowiedz.
              <br />
              <em>My ogarniemy.</em>
            </h2>
            <p>
              Krótka wiadomość wystarczy, żebyśmy mogli zacząć. Odezwiemy się i
              ustalimy dogodny termin.
            </p>
            <div className='contact-location'>
              <span className='location-icon'>⌖</span>
              <span>
                <b>Kołobrzeg i najbliższe okolice</b>
                <small>Od centrum po Podczele i Dźwirzyno</small>
              </span>
            </div>
            <div className='contact-hours'>
              <span>GODZINY PRACY</span>
              <b>Pon–Pt, 8:00–18:00</b>
              <small>
                W pilnych sprawach — napisz, zobaczymy co da się zrobić.
              </small>
            </div>
          </div>
          <ContactForm />
        </div>
      </section>

      <footer className='footer'>
        <div className='container footer-main'>
          <Link href='#start' className='brand footer-brand'>
            <Mark />
            <span>
              PUNKT<span className='brand-light'>NAPRAW</span>
              <small>DOMOWI FACHOWCY · KOŁOBRZEG</small>
            </span>
          </Link>
          <p>
            Spokojnie, ogarniemy.
            <br />
            <span>Drobne naprawy w Kołobrzegu.</span>
          </p>
          <Link href='#start' className='back-top'>
            WRÓĆ NA GÓRĘ ↑
          </Link>
        </div>
        <div className='container footer-bottom'>
          <span>© 2026 Punkt Napraw</span>
          <span>
            Zrobione po sąsiedzku <b>✳</b> w Kołobrzegu
          </span>
          <Link href='#kontakt'>Napisz do nas ↗</Link>
        </div>
      </footer>
    </main>
  )
}
