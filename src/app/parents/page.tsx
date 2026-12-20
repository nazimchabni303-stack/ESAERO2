import type { Metadata } from "next";
import Image from "next/image";
import { SITE_CONFIG } from "@/lib/config";
import CallbackForm from "@/components/CallbackForm";
import OfficeStatus from "@/components/OfficeStatus";
import RevealOnScroll from "@/components/RevealOnScroll";
import FlapValue from "@/components/FlapValue";
import "./parents.css";

export const metadata: Metadata = {
  title: "Parents : Formation PNC à Alger (Hôtesse de l'air & Steward) | E.S.AERO",
  description:
    "Première école en Algérie de formation PNC depuis 2015. Standards européens, formateurs expérimentés, simulateur cabine et 60 h de vol réel. Appelez un conseiller au 0560 780 461.",
  robots: { index: false, follow: false },
  openGraph: {
    title: "Un métier prestigieux et un avenir solide pour votre enfant — E.S.AERO",
    description:
      "Première école en Algérie de formation PNC depuis 2015. Appelez-nous, on répond à toutes vos questions.",
    images: ["/images/cabin-crew.jpg"],
    locale: "fr_DZ",
    type: "website",
  },
};

const { phonePrimary, socials, hours } = SITE_CONFIG;

const HORIZON_2027 = [
  {
    icon: "plane",
    title: "Environ 100 avions",
    text: "d’ici fin 2027",
  },
  {
    icon: "route",
    title: "Nouvelles lignes",
    text: "vers l’Afrique, l’Asie et l’Europe de l’Est",
  },
  {
    icon: "badge",
    title: "Air Algérie recrute",
    text: "des PNC, certification CSS exigée",
  },
  {
    icon: "building",
    title: "Compagnies privées",
    text: "ouverture du secteur en préparation",
  },
] as const;

const BOARD_STATS = [
  { flight: "ES 15", dest: "École pionnière en Algérie", value: "2015", note: "+10 ans" },
  { flight: "ES 01", dest: "Théorie au centre E.S.AERO", value: "114 H", note: "3 semaines" },
  { flight: "ES 02", dest: "Pratique sur simulateur", value: "49 H", note: "7 jours" },
  { flight: "ES 03", dest: "Vol réel en compagnie aérienne", value: "60 H", note: "En cabine" },
];

const REASSURANCE = [
  {
    icon: "users",
    title: "Formateurs d’expérience",
    text: "D’anciens responsables de formation PNC en compagnie européenne.",
  },
  {
    icon: "award",
    title: "Certification CSS",
    text: "Examen national, avec entraînements intensifs et examens blancs.",
  },
  {
    icon: "shield",
    title: "Standards européens",
    text: "Un programme inspiré des normes européennes, pas de pratiques dépassées.",
  },
  {
    icon: "plane",
    title: "60 h de vol réel",
    text: "Votre enfant valide son apprentissage à bord, en conditions réelles.",
  },
] as const;

/**
 * 3 cartes « Mythe → Réalité » fondées sur les faits vérifiés d'E.S.AERO.
 * Facilement modifiables dès réception du carrousel final d'Abdelkader.
 */
const MYTHS = [
  {
    myth: "C’est uniquement de la théorie en salle de cours.",
    reality:
      "Votre enfant suit 114 h de théorie, 49 h de pratique sur simulateur et en piscine, puis 60 h de vol réel en cabine.",
  },
  {
    myth: "Il faut un diplôme universitaire ou des années d’études.",
    reality:
      "La formation est accessible dès 19 ans avec un niveau Terminale minimum, dans un cursus court et structuré.",
  },
  {
    myth: "C’est un métier sans cadre ni encadrement sérieux.",
    reality:
      "C’est une profession réglementée (examen national du CSS), encadrée depuis 2015 par d’anciens responsables de formation PNC.",
  },
];

/**
 * Parcours en 5 étapes aligné avec le déroulement réglementaire DACM (02-DONNEES-ET-CONTENU-ECOLE.md).
 */
const STEPS = [
  {
    num: "01",
    icon: "book",
    title: "Théorie",
    meta: "3 semaines · 114 h",
    text: "Cours au centre E.S.AERO, entraînements intensifs aux QCM et examens blancs.",
  },
  {
    num: "02",
    icon: "check",
    title: "Examens du CSS (théorique)",
    meta: "QCM 1 h 30",
    text: "1 h de sécurité et 30 min de premiers secours. La session pratique démarre après réception des résultats communiqués par la DACM.",
  },
  {
    num: "03",
    icon: "life",
    title: "Pratique",
    meta: "7 jours · 49 h",
    text: "Feux et fumées, survie aquatique en piscine, évacuation et équipements sur le simulateur cabine de l’école.",
  },
  {
    num: "04",
    icon: "award",
    title: "Obtention du CSS",
    meta: "Certificat national",
    text: "Le certificat de sécurité et sauvetage, exigé pour postuler en compagnie aérienne (dont Air Algérie).",
  },
  {
    num: "05",
    icon: "plane",
    title: "Vol réel",
    meta: "60 h en compagnie aérienne partenaire",
    text: "Appliquer son apprentissage en conditions réelles, valider ses acquis et confirmer son choix professionnel.",
  },
] as const;

const CONDITIONS = [
  { icon: "calendar", label: "Âge", value: "19 ans et plus" },
  { icon: "book", label: "Niveau", value: "Terminale minimum" },
  { icon: "water", label: "Natation", value: "Savoir nager" },
  { icon: "heart", label: "Aptitude", value: "Être présentable et en bonne santé" },
  {
    icon: "phone",
    label: "Autres critères",
    value: "Appelez-nous pour vérifier l’éligibilité de votre enfant",
  },
] as const;

type IconName =
  | "plane"
  | "route"
  | "badge"
  | "building"
  | "users"
  | "award"
  | "shield"
  | "book"
  | "check"
  | "life"
  | "calendar"
  | "water"
  | "heart"
  | "phone"
  | "pin"
  | "bed";

function Icon({ name }: { name: IconName }) {
  switch (name) {
    case "plane":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5z" />
        </svg>
      );
    case "route":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="6" cy="19" r="3" />
          <circle cx="18" cy="5" r="3" />
          <path d="M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15" />
        </svg>
      );
    case "badge":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <rect x="4" y="3" width="16" height="18" rx="2" />
          <circle cx="12" cy="10" r="2.5" />
          <path d="M8 17c.8-2 2.2-3 4-3s3.2 1 4 3" />
        </svg>
      );
    case "building":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M3 21h18M5 21V7l7-4v18M19 21V11l-7-4" />
          <path d="M9 10h.01M9 14h.01M9 18h.01M15 14h.01M15 18h.01" />
        </svg>
      );
    case "users":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="9" cy="8" r="3.5" />
          <path d="M2.5 20c.8-3.2 3.3-5 6.5-5s5.7 1.8 6.5 5" />
          <circle cx="17" cy="9" r="2.5" />
          <path d="M17.5 14.5c2 .5 3.5 2 4 4.5" />
        </svg>
      );
    case "award":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="9" r="6" />
          <path d="M8.5 14.2 7 22l5-2.5L17 22l-1.5-7.8" />
        </svg>
      );
    case "shield":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 3 4 6v6c0 5 3.4 8.4 8 10 4.6-1.6 8-5 8-10V6z" />
          <path d="m9 12 2 2 4-4" />
        </svg>
      );
    case "book":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v17H6.5A2.5 2.5 0 0 0 4 22z" />
          <path d="M4 18.5A2.5 2.5 0 0 1 6.5 16H20" />
        </svg>
      );
    case "check":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <rect x="4" y="4" width="16" height="16" rx="3" />
          <path d="m8.5 12.2 2.4 2.4 4.8-5.2" />
        </svg>
      );
    case "life":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="9" />
          <circle cx="12" cy="12" r="4" />
          <path d="m4.9 4.9 4.2 4.2M14.9 14.9l4.2 4.2M19.1 4.9l-4.2 4.2M9.1 14.9l-4.2 4.2" />
        </svg>
      );
    case "calendar":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <rect x="3" y="5" width="18" height="16" rx="2" />
          <path d="M8 3v4M16 3v4M3 10h18" />
        </svg>
      );
    case "water":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M2 12c2-2 4-2 6 0s4 2 6 0 4-2 6 0" />
          <path d="M2 17c2-2 4-2 6 0s4 2 6 0 4-2 6 0" />
        </svg>
      );
    case "heart":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 20s-7.5-4.8-9.3-9.2A5.2 5.2 0 0 1 12 6.4a5.2 5.2 0 0 1 9.3 4.4C19.5 15.2 12 20 12 20z" />
        </svg>
      );
    case "pin":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12z" />
          <circle cx="12" cy="10" r="2.5" />
        </svg>
      );
    case "bed":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M3 18V8m0 5h18v5M21 18v-3a3 3 0 0 0-3-3h-7v-2a2 2 0 0 0-2-2H3" />
        </svg>
      );
    case "phone":
    default:
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1z" />
        </svg>
      );
  }
}

function CallCta({
  id,
  label,
  variant = "primary",
}: {
  id: string;
  label: string;
  variant?: "primary" | "light";
}) {
  return (
    <a href={phonePrimary.tel} className={`btn btn--${variant}`} data-cta={id}>
      <svg aria-hidden="true" viewBox="0 0 24 24" className="btn__icon">
        <path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1z" />
      </svg>
      {label}
    </a>
  );
}

export default function ParentsPage() {
  const trainedBadge = SITE_CONFIG.trainedStudentsCount
    ? `+${SITE_CONFIG.trainedStudentsCount} stagiaires formés`
    : "Depuis 2015 · Des promotions formées chaque année";

  return (
    <div className="p-page">
      <RevealOnScroll />

      {/* ───────────── HEADER FIXE ───────────── */}
      <header className="topbar">
        <div className="wrap topbar__inner">
          <a href="#top" className="brand" aria-label="E.S.AERO — haut de page">
            <Image src="/images/logo.png" alt="" width={42} height={42} priority />
            <span className="brand__text">
              <strong>E.S.AERO</strong>
              <small>École Supérieure de l&apos;Aéronautique</small>
            </span>
          </a>
          <a
            href={phonePrimary.tel}
            className="btn btn--primary p-header-btn"
            data-cta="parents_header_call"
          >
            <svg aria-hidden="true" viewBox="0 0 24 24" className="btn__icon">
              <path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1z" />
            </svg>
            Appeler
          </a>
        </div>
      </header>

      <main id="top">
        {/* ───────────── SECTION 1 : HERO ───────────── */}
        <section className="p-hero">
          <div className="wrap p-hero__grid">
            <div className="p-hero__copy">
              <p className="p-badge mono-label">
                <span className="dot" aria-hidden="true" />
                Formation PNC · Admissions ouvertes
              </p>

              <h1 className="p-hero__title">
                Un métier prestigieux, un avenir solide, <em>ouvert sur l’international.</em>
              </h1>

              <p className="p-hero__sub">
                Offrez à votre enfant une carrière valorisante, dans un univers moderne qui mêle
                voyages et découvertes.
              </p>

              <p className="p-hero__official">
                {SITE_CONFIG.officialMention}, depuis 2015.
              </p>

              <div className="p-trust-pill">
                <span className="p-trust-pill__icon">
                  <Icon name="shield" />
                </span>
                <span>Standards européens agréés par l’État algérien</span>
              </div>

              <div className="p-hero__ctas">
                <CallCta
                  id="parents_hero_call"
                  label="Appelez-nous, on répond à vos questions"
                />
                <a
                  href="#rappel"
                  className="btn btn--ghost"
                  data-cta="parents_hero_callback"
                >
                  Être rappelé gratuitement
                  <span aria-hidden="true" className="btn__arrow">↓</span>
                </a>
              </div>

              <p className="p-hero__micro">
                {hours.days}, {hours.time} · Sans engagement
              </p>
              <OfficeStatus />
            </div>

            <div className="hero__visual">
              <figure className="hero__photo">
                <Image
                  src="/images/cabin-crew.jpg"
                  alt="Équipage PNC en uniforme en cabine d'avion"
                  fill
                  priority
                  sizes="(max-width: 900px) 100vw, 46vw"
                />
              </figure>

              {/* Carte d'embarquement parents (sans mention 60 h de vol réel dans le hero) */}
              <article className="pass" aria-label="Carte d'embarquement E.S.AERO">
                <div className="pass__main">
                  <div className="pass__head">
                    <span className="mono-label">Carte d&apos;embarquement</span>
                    <span className="mono-label pass__class">PNC</span>
                  </div>
                  <div className="pass__route">
                    <div>
                      <span className="pass__code">ALG</span>
                      <span className="pass__city">Alger · 2015</span>
                    </div>
                    <svg className="pass__plane" viewBox="0 0 120 24" aria-hidden="true">
                      <line x1="0" y1="12" x2="120" y2="12" />
                      <path d="M62 12l-8-7h4l9 7-9 7h-4z" />
                    </svg>
                    <div className="pass__to">
                      <span className="pass__code">PNC</span>
                      <span className="pass__city">Carrière aérienne</span>
                    </div>
                  </div>
                  <dl className="pass__meta p-pass-meta">
                    <div><dt>Passager</dt><dd>Votre enfant</dd></div>
                    <div><dt>Âge</dt><dd>19 ans+</dd></div>
                    <div><dt>Niveau</dt><dd>Terminale</dd></div>
                  </dl>
                </div>
                <div className="pass__stub">
                  <span className="mono-label">Statut</span>
                  <strong>Admissions ouvertes</strong>
                  <span className="pass__small">Agréé État algérien</span>
                  <span className="pass__barcode" aria-hidden="true" />
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* ───────────── SECTION 2 : ARGUMENTAIRE 2027 ───────────── */}
        <section className="p-sec p-sec--dark" aria-labelledby="p-2027-title">
          <div className="wrap">
            <header className="p-head" data-reveal>
              <p className="mono-label p-kicker--amber">Perspectives du secteur</p>
              <h2 id="p-2027-title" className="section-title">
                2027 : le bon moment pour <em>viser ce métier</em>
              </h2>
              <p className="p-lead">
                Le transport aérien algérien est en pleine expansion, et les équipages suivent.
              </p>
            </header>

            <div className="p-cards-4">
              {HORIZON_2027.map((item) => (
                <article key={item.title} className="p-card p-card--dark" data-reveal>
                  <span className="p-ico p-ico--amber">
                    <Icon name={item.icon} />
                  </span>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              ))}
            </div>

            <div className="p-sec__foot" data-reveal>
              <p className="p-closing">
                Se former maintenant, c’est arriver prêt(e) quand les compagnies recrutent.
              </p>
              <CallCta id="parents_2027_call" label="Parler à un conseiller" />
            </div>
          </div>
        </section>

        {/* ───────────── SECTION 3 : CHIFFRES CLÉS (TABLEAU DES DÉPARTS) ───────────── */}
        <section className="p-board-wrap" aria-labelledby="p-board-title">
          <div className="wrap">
            <div className="board" data-reveal>
              <div className="board__top">
                <h2 id="p-board-title" className="mono-label board__title">
                  Départs · Chiffres clés E.S.AERO
                </h2>
                <span className="mono-label board__live">
                  <span className="dot dot--amber" aria-hidden="true" /> À l&apos;heure
                </span>
              </div>
              <div className="board__head" aria-hidden="true">
                <span>Vol</span>
                <span>Étape</span>
                <span>Repère</span>
                <span>Info</span>
              </div>
              <ul className="board__rows">
                {BOARD_STATS.map((r) => (
                  <li key={r.flight} className="board__row">
                    <span className="board__flight">{r.flight}</span>
                    <span className="board__dest">{r.dest}</span>
                    <span className="board__value"><FlapValue value={r.value} /></span>
                    <span className="board__note">{r.note}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* ───────────── SECTION 4 : CE QUI RASSURE LES PARENTS ───────────── */}
        <section className="p-sec" aria-labelledby="p-reassure-title">
          <div className="wrap">
            <header className="p-head" data-reveal>
              <p className="mono-label">Sérieux &amp; encadrement</p>
              <h2 id="p-reassure-title" className="section-title">
                Ce qui rassure <em>les parents</em>
              </h2>
              <p className="p-lead">
                Une école établie à Alger depuis 2015, conçue pour former votre enfant avec méthode
                et exigence.
              </p>
            </header>

            <div className="p-cards-4">
              {REASSURANCE.map((item) => (
                <article key={item.title} className="p-card" data-reveal>
                  <span className="p-ico">
                    <Icon name={item.icon} />
                  </span>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              ))}
            </div>

            <div className="p-sec__foot" data-reveal>
              <CallCta id="parents_reassurance_call" label="Appelez-nous, on répond à vos questions" />
            </div>
          </div>
        </section>

        {/* ───────────── SECTION 5 : LE DIRECTEUR ───────────── */}
        <section className="p-sec p-sec--tint" aria-labelledby="p-director-title">
          <div className="wrap p-director__grid">
            <figure className="p-director__photo" data-reveal>
              <Image
                src="/images/directeur.webp"
                alt="M. Moudar Lyes, directeur d'E.S.AERO"
                fill
                sizes="(max-width: 900px) 92vw, 36vw"
              />
              <figcaption>
                <strong>M. Moudar Lyes</strong>
                <span className="mono-label">Directeur d’E.S.AERO · Ancien steward en Europe</span>
              </figcaption>
            </figure>

            <div className="p-director__copy" data-reveal>
              <p className="mono-label">Direction pédagogique</p>
              <h2 id="p-director-title" className="section-title">
                Un directeur qui a <em>vécu le métier</em>
              </h2>
              <p className="p-lead">
                Il connaît le métier de l’intérieur : l’exigence, la rigueur, le quotidien en vol.
                En fondant l’école, il a voulu faire évoluer la formation en Algérie vers les
                standards européens.
              </p>
              <blockquote className="p-quote">
                <p>
                  «&nbsp;J’ai vécu ce métier en Europe. Je veux que chaque élève soit formé avec la
                  même exigence, pour être prêt dès son premier jour à bord.&nbsp;»
                </p>
                <footer>— M. Moudar Lyes, directeur d’E.S.AERO</footer>
              </blockquote>
              <div className="p-director__cta">
                <CallCta id="parents_director_call" label="Poser mes questions à l’équipe" />
              </div>
            </div>
          </div>
        </section>

        {/* ───────────── SECTION 6 : MYTHES ET RÉALITÉ ───────────── */}
        <section className="p-sec" aria-labelledby="p-myths-title">
          <div className="wrap">
            <header className="p-head" data-reveal>
              <p className="mono-label">Idées reçues</p>
              <h2 id="p-myths-title" className="section-title">
                Mythes et <em>réalité du métier</em>
              </h2>
              <p className="p-lead">
                Pour décider sereinement avec votre enfant, distinguons les idées reçues de la
                réalité de la formation.
              </p>
            </header>

            <div className="p-myths">
              {MYTHS.map((m) => (
                <article key={m.myth} className="p-myth" data-reveal>
                  <div className="p-myth__bad">
                    <span className="p-myth__mark p-myth__mark--x" aria-hidden="true">✕</span>
                    <p>{m.myth}</p>
                  </div>
                  <div className="p-myth__good">
                    <span className="p-myth__mark p-myth__mark--ok" aria-hidden="true">✓</span>
                    <p>{m.reality}</p>
                  </div>
                </article>
              ))}
            </div>

            <div className="p-sec__foot" data-reveal>
              <CallCta id="parents_myths_call" label="Parler de mes doutes avec un conseiller" />
            </div>
          </div>
        </section>

        {/* ───────────── SECTION 7 : LE PARCOURS EN 5 ÉTAPES ───────────── */}
        <section className="p-sec p-sec--tint" aria-labelledby="p-steps-title">
          <div className="wrap">
            <header className="p-head" data-reveal>
              <p className="mono-label">Cursus complet</p>
              <h2 id="p-steps-title" className="section-title">
                Le parcours, en <em>5 étapes</em>
              </h2>
              <p className="p-lead">
                Un cheminement clair et encadré, de la salle de cours jusqu’aux vols réels.
              </p>
            </header>

            <div className="p-steps-layout">
              <ol className="p-timeline">
                {STEPS.map((st) => (
                  <li key={st.num} className="p-step" data-reveal>
                    <div className="p-step__rail" aria-hidden="true">
                      <span className="p-step__num">{st.num}</span>
                    </div>
                    <div className="p-step__card">
                      <div className="p-step__top">
                        <span className="p-ico p-ico--sm">
                          <Icon name={st.icon} />
                        </span>
                        <div>
                          <span className="mono-label p-step__meta">{st.meta}</span>
                          <h3>{st.title}</h3>
                        </div>
                      </div>
                      <p>{st.text}</p>
                    </div>
                  </li>
                ))}
              </ol>

              <aside className="p-steps-gallery" data-reveal>
                <figure className="p-gal-item p-gal-item--wide">
                  <Image
                    src="/images/theorie-classe.jpg"
                    alt="Salle de cours théorique E.S.AERO"
                    fill
                    sizes="(max-width: 900px) 100vw, 34vw"
                  />
                  <figcaption className="mono-label">Salle de cours théorique</figcaption>
                </figure>
                <div className="p-gal-pair">
                  <figure className="p-gal-item">
                    <Image
                      src="/images/pratique-piscine.webp"
                      alt="Exercice de survie aquatique en piscine"
                      fill
                      sizes="(max-width: 900px) 50vw, 17vw"
                    />
                    <figcaption className="mono-label">Survie piscine</figcaption>
                  </figure>
                  <figure className="p-gal-item">
                    <Image
                      src="/images/pratique-secours.webp"
                      alt="Exercice de premiers secours sur simulateur cabine"
                      fill
                      sizes="(max-width: 900px) 50vw, 17vw"
                    />
                    <figcaption className="mono-label">Simulateur cabine</figcaption>
                  </figure>
                </div>
              </aside>
            </div>

            <div className="p-sec__foot" data-reveal>
              <CallCta id="parents_steps_call" label="Appeler pour connaître le déroulement" />
            </div>
          </div>
        </section>

        {/* ───────────── SECTION 8 : VENEZ AVEC VOTRE ENFANT (BILLET VISITE) ───────────── */}
        <section className="p-sec p-sec--accent" aria-labelledby="p-visit-title">
          <div className="wrap">
            <article className="p-visit-pass" data-reveal>
              <div className="p-visit-pass__main">
                <p className="mono-label p-visit-pass__kicker">
                  Billet de visite campus · Saïd Hamdine, Alger
                </p>
                <h2 id="p-visit-title" className="section-title">
                  Venez avec <em>votre enfant</em>
                </h2>
                <p className="p-lead">
                  Visitez l’école, voyez le simulateur, rencontrez l’équipe et vérifiez
                  l’éligibilité physique de votre enfant.
                </p>
                <div className="p-visit__actions">
                  <CallCta id="parents_visit_call" label="Appeler pour prendre rendez-vous" />
                  <a
                    href="#rappel"
                    className="btn btn--ghost"
                    data-cta="parents_visit_callback"
                  >
                    Être rappelé gratuitement
                  </a>
                </div>
              </div>
              <div className="p-visit-pass__stub">
                <span className="mono-label">Porte</span>
                <strong>Campus Alger</strong>
                <span className="p-visit-pass__hours">{hours.daysShort} · {hours.timeShort}</span>
                <span className="p-visit-pass__small">Sur rendez-vous</span>
                <span className="pass__barcode" aria-hidden="true" />
              </div>
            </article>
          </div>
        </section>

        {/* ───────────── SECTION 9 : TÉMOIGNAGES ───────────── */}
        <section className="p-sec" aria-labelledby="p-reviews-title">
          <div className="wrap">
            <header className="p-head" data-reveal>
              <span className="p-pill-highlight mono-label">{trainedBadge}</span>
              <h2 id="p-reviews-title" className="section-title">
                Ils ont changé de vie. <em>Pourquoi pas votre enfant&nbsp;?</em>
              </h2>
              <p className="p-lead">
                Nous avons accompagné des adolescents, des jeunes et des adultes qui voulaient
                changer de vie : premier métier, nouveau départ, reconversion.
              </p>
            </header>

            <ul className="p-reviews" data-reveal>
              {[
                { src: "/images/review-1.png", alt: "Témoignage élève E.S.AERO en uniforme" },
                { src: "/images/review-2.png", alt: "Témoignage élève E.S.AERO en cabine" },
                { src: "/images/review-3.png", alt: "Témoignage élève E.S.AERO en tenue professionnelle" },
              ].map((img) => (
                <li key={img.src} className="p-review-card">
                  <div className="p-review-card__img">
                    <Image
                      src={img.src}
                      alt={img.alt}
                      fill
                      sizes="(max-width: 700px) 72vw, 28vw"
                    />
                  </div>
                  <span className="mono-label p-review-card__cap">Élève E.S.AERO</span>
                </li>
              ))}
            </ul>

            <div className="p-sec__foot" data-reveal>
              <CallCta id="parents_testimonials_call" label="Rejoindre la prochaine promotion" />
            </div>
          </div>
        </section>

        {/* ───────────── SECTION 10 : CONDITIONS D'ADMISSION ───────────── */}
        <section className="p-sec p-sec--tint" aria-labelledby="p-admission-title">
          <div className="wrap p-admission__grid">
            <div data-reveal>
              <p className="mono-label">Critères d’accès</p>
              <h2 id="p-admission-title" className="section-title">
                Conditions <em>d’admission</em>
              </h2>
              <p className="p-lead">
                Vérifiez en un coup d’œil si votre enfant remplit les critères essentiels. En cas de
                doute, un appel de 2 minutes suffit.
              </p>
              <div className="p-admission__cta">
                <CallCta id="parents_admission_call" label="Vérifier l’éligibilité" />
              </div>
            </div>

            <ul className="p-conds" data-reveal>
              {CONDITIONS.map((c) => (
                <li key={c.label} className="p-cond">
                  <span className="p-ico p-ico--sm">
                    <Icon name={c.icon} />
                  </span>
                  <div>
                    <span className="mono-label p-cond__k">{c.label}</span>
                    <strong className="p-cond__v">{c.value}</strong>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ───────────── SECTION 11 : OÙ NOUS TROUVER ───────────── */}
        <section className="p-sec" aria-labelledby="p-loc-title">
          <div className="wrap p-loc__grid">
            <div className="p-loc__card" data-reveal>
              <p className="mono-label">Campus d’Alger</p>
              <h2 id="p-loc-title" className="section-title">
                Où nous <em>trouver</em>
              </h2>
              <p className="p-loc__addr">
                <span className="p-ico p-ico--sm">
                  <Icon name="pin" />
                </span>
                <span>Cité AADL Lot 155 N°&nbsp;09, Saïd Hamdine, Bir Mourad Raïs, Alger.</span>
              </p>
              <div className="p-loc__actions">
                <a
                  href={SITE_CONFIG.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--ghost"
                  data-cta="parents_maps_link"
                >
                  Itinéraire Google Maps
                  <span aria-hidden="true" className="btn__arrow">→</span>
                </a>
              </div>
            </div>

            <aside className="p-lodging" data-reveal>
              <span className="p-lodging__ico">
                <Icon name="bed" />
              </span>
              <p className="mono-label p-lodging__kicker">Vous venez d’une autre wilaya&nbsp;?</p>
              <h3>Hébergement disponible en cas de besoin</h3>
              <p>
                Appelez notre équipe pour connaître les solutions d’hébergement à proximité du
                centre pendant la formation de votre enfant.
              </p>
              <CallCta id="parents_location_call" label="Appeler pour l’hébergement" />
            </aside>
          </div>
        </section>

        {/* ───────────── SECTION 12 : CONTACT FINAL ───────────── */}
        <section id="rappel" className="final" aria-labelledby="p-final-title">
          <div className="wrap final__grid">
            <div className="final__copy" data-reveal>
              <p className="mono-label final__kicker">
                <span className="dot dot--amber" aria-hidden="true" />
                Accueil parents &amp; candidats · Sans engagement
              </p>
              <h2 id="p-final-title" className="final__title">
                Votre projet commence par un <em>simple appel.</em>
              </h2>
              <p className="final__lead">
                Posez toutes vos questions sur la formation, l’encadrement, le déroulement ou
                l’éligibilité de votre enfant.
              </p>

              <a href={phonePrimary.tel} className="bigcall" data-cta="parents_final_call">
                <span className="mono-label">Appeler</span>
                <span className="bigcall__num">{phonePrimary.display}</span>
              </a>
              <p className="p-final-hours">
                {hours.days}, {hours.time}
              </p>
              <OfficeStatus />
            </div>

            <div className="final__form" data-reveal>
              <div className="ticket">
                <div className="ticket__head">
                  <span className="mono-label">Rappel gratuit</span>
                  <span className="mono-label">Sans engagement</span>
                </div>
                <p className="ticket__title">Préférez-vous être rappelé(e)&nbsp;?</p>
                <CallbackForm
                  submitLabel="Je souhaite être rappelé(e)"
                  ctaId="parents_final_form"
                  campaignId={`${SITE_CONFIG.campaignId}_parents`}
                />
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* ───────────── FOOTER ───────────── */}
      <footer className="p-footer">
        <div className="wrap p-footer__grid">
          <div className="p-footer__brand">
            <div className="brand">
              <Image src="/images/logo.png" alt="" width={42} height={42} />
              <span className="brand__text">
                <strong>{SITE_CONFIG.name}</strong>
                <small>École Supérieure de l&apos;Aéronautique</small>
              </span>
            </div>
            <p className="p-footer__official">{SITE_CONFIG.officialMention}.</p>
          </div>

          <dl className="p-footer__info">
            <div>
              <dt>Adresse</dt>
              <dd>{SITE_CONFIG.address}</dd>
            </div>
            <div>
              <dt>Horaires</dt>
              <dd>{hours.days}, de {hours.time}</dd>
            </div>
            <div>
              <dt>Téléphone</dt>
              <dd>
                <a href={phonePrimary.tel} data-cta="parents_footer_call">
                  {phonePrimary.display}
                </a>
              </dd>
            </div>
            <div>
              <dt>E-mail</dt>
              <dd>
                <a href={`mailto:${SITE_CONFIG.email}`} data-cta="parents_footer_email">
                  {SITE_CONFIG.email}
                </a>
              </dd>
            </div>
          </dl>

          <div className="p-footer__socials">
            <p className="mono-label">Réseaux officiels</p>
            <ul className="p-socials-light">
              <li>
                <a
                  href={socials.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cta="parents_social_instagram"
                >
                  Instagram
                </a>
              </li>
              <li>
                <a
                  href={socials.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cta="parents_social_facebook"
                >
                  Facebook
                </a>
              </li>
              <li>
                <a
                  href={socials.tiktok}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cta="parents_social_tiktok"
                >
                  TikTok
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="wrap p-footer__legal">
          <p>© {SITE_CONFIG.fullName} — {SITE_CONFIG.city}.</p>
          <p>
            Mentions légales &amp; Politique de confidentialité : les données transmises via le
            formulaire de rappel sont utilisées exclusivement par {SITE_CONFIG.name} pour vous
            recontacter au sujet de la formation PNC et ne sont jamais cédées à des tiers.
          </p>
        </div>
      </footer>

      {/* ───────────── BARRE D'APPEL FIXE MOBILE ───────────── */}
      <nav className="dock" aria-label="Appel rapide">
        <a href={phonePrimary.tel} className="dock__call" data-cta="parents_sticky_call">
          Appeler · {phonePrimary.display}
        </a>
        <a href="#rappel" className="dock__cb" data-cta="parents_sticky_callback">
          Être rappelé
        </a>
      </nav>
    </div>
  );
}
