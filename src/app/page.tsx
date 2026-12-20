import Image from "next/image";
import { SITE_CONFIG } from "@/lib/config";
import CallbackForm from "@/components/CallbackForm";
import OfficeStatus from "@/components/OfficeStatus";
import RevealOnScroll from "@/components/RevealOnScroll";
import FlapValue from "@/components/FlapValue";

const { phonePrimary, socials, hours } = SITE_CONFIG;

const BOARD = [
  { flight: "ES 01", dest: "Théorie au centre E.S.AERO", value: "114 H", note: "3 semaines" },
  { flight: "ES 02", dest: "Pratique simulateur & terrain", value: "49 H", note: "7 jours" },
  { flight: "ES 03", dest: "Vol réel — compagnie partenaire", value: "60 H", note: "En cabine" },
  { flight: "ES 15", dest: "Première école PNC en Algérie", value: "2015", note: "+10 ans" },
];

const PROFILES = [
  {
    tag: "Profil A",
    title: "Étudiant(e)s & jeunes diplômé(e)s",
    text: "Une formation courte, concrète et structurée, qui vous emmène jusqu'aux vols réels — vers un métier tourné vers l'international.",
  },
  {
    tag: "Profil B",
    title: "Parents",
    text: "Une école établie depuis 2015, un encadrement expérimenté. Appelez-nous ensemble, parent et enfant : nous répondons à toutes vos questions.",
  },
  {
    tag: "Profil C",
    title: "Adultes en reconversion",
    text: "Vous voulez changer de vie ? Vérifiez la faisabilité de votre projet avec un conseiller, simplement, par téléphone.",
  },
];

function CallButton({ id, label = phonePrimary.ctaLabel, variant = "primary" }: { id: string; label?: string; variant?: "primary" | "ghost" | "light" }) {
  return (
    <a href={phonePrimary.tel} className={`btn btn--${variant}`} data-cta={id}>
      <svg aria-hidden="true" viewBox="0 0 24 24" className="btn__icon">
        <path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1z" />
      </svg>
      {label}
    </a>
  );
}

export default function Home() {
  return (
    <>
      <RevealOnScroll />

      {/* ───────────── EN-TÊTE ───────────── */}
      <header className="topbar">
        <div className="wrap topbar__inner">
          <a href="#top" className="brand" aria-label="E.S.AERO — haut de page">
            <Image src="/images/logo.png" alt="" width={44} height={44} priority />
            <span className="brand__text">
              <strong>E.S.AERO</strong>
              <small>École Supérieure de l&apos;Aéronautique</small>
            </span>
          </a>
          <a href={phonePrimary.tel} className="topbar__call" data-cta="cta_header_call">
            <span className="mono-label topbar__label">{phonePrimary.ctaLabel}</span>
            <span className="topbar__num">{phonePrimary.display}</span>
          </a>
        </div>
      </header>

      <main id="top">
        {/* ───────────── OUVERTURE ───────────── */}
        <section className="hero">
          <div className="wrap hero__grid">
            <div className="hero__copy">
              <p className="mono-label hero__kicker">
                <span className="dot" aria-hidden="true" /> Formation PNC · Hôtesse de l&apos;air &amp; Steward · Alger
              </p>
              <h1 className="hero__title">
                La formation PNC qui se termine <em>à&nbsp;bord.</em>
              </h1>
              <p className="hero__lead">
                Pas seulement des cours : 3&nbsp;semaines de théorie, 7&nbsp;jours de pratique sur notre
                simulateur cabine, puis <strong>60&nbsp;heures de vol réel</strong> au sein d&apos;une
                compagnie aérienne partenaire.
              </p>

              <div className="hero__ctas">
                <CallButton id="cta_hero_call" />
                <a href="#rappel" className="btn btn--ghost" data-cta="cta_hero_callback">
                  Être rappelé(e)
                  <span aria-hidden="true" className="btn__arrow">↓</span>
                </a>
              </div>
              <OfficeStatus />

              <ul className="hero__proofs">
                <li>Depuis 2015</li>
                <li>Formateurs issus de compagnies européennes</li>
                <li>Préparation à l&apos;examen national du CSS</li>
              </ul>
            </div>

            <div className="hero__visual">
              <figure className="hero__photo">
                <Image
                  src="/images/safety-training.jpg"
                  alt="Élèves PNC en exercice d'évacuation en cabine"
                  fill
                  priority
                  sizes="(max-width: 900px) 100vw, 46vw"
                />
              </figure>

              {/* Carte d'embarquement */}
              <article className="pass" aria-label="Votre parcours en un coup d'œil">
                <div className="pass__main">
                  <div className="pass__head">
                    <span className="mono-label">Carte d&apos;embarquement</span>
                    <span className="mono-label pass__class">PNC</span>
                  </div>
                  <div className="pass__route">
                    <div>
                      <span className="pass__code">ALG</span>
                      <span className="pass__city">Salle de cours</span>
                    </div>
                    <svg className="pass__plane" viewBox="0 0 120 24" aria-hidden="true">
                      <line x1="0" y1="12" x2="120" y2="12" />
                      <path d="M62 12l-8-7h4l9 7-9 7h-4z" />
                    </svg>
                    <div className="pass__to">
                      <span className="pass__code">CAB</span>
                      <span className="pass__city">Cabine, en vol</span>
                    </div>
                  </div>
                  <dl className="pass__meta">
                    <div><dt>Passager</dt><dd>Vous</dd></div>
                    <div><dt>Escale 1</dt><dd>114 h</dd></div>
                    <div><dt>Escale 2</dt><dd>49 h</dd></div>
                    <div><dt>Vol</dt><dd>60 h</dd></div>
                  </dl>
                </div>
                <div className="pass__stub">
                  <span className="mono-label">Statut</span>
                  <strong>Inscriptions ouvertes</strong>
                  <span className="pass__small">Places limitées par session</span>
                  <span className="pass__barcode" aria-hidden="true" />
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* ───────────── TABLEAU DES DÉPARTS (CHIFFRES CLÉS) ───────────── */}
        <section className="board-section" aria-labelledby="board-title">
          <div className="wrap">
            <div className="board" data-reveal>
              <div className="board__top">
                <h2 id="board-title" className="mono-label board__title">
                  Départs · Formation PNC
                </h2>
                <span className="mono-label board__live">
                  <span className="dot dot--amber" aria-hidden="true" /> À l&apos;heure
                </span>
              </div>
              <div className="board__head" aria-hidden="true">
                <span>Vol</span>
                <span>Destination</span>
                <span>Durée</span>
                <span>Info</span>
              </div>
              <ul className="board__rows">
                {BOARD.map((r) => (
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

        {/* ───────────── PLAN DE VOL (3 ÉTAPES) ───────────── */}
        <section className="route" aria-labelledby="route-title">
          <div className="wrap">
            <header className="section-head" data-reveal>
              <p className="mono-label">Plan de vol</p>
              <h2 id="route-title" className="section-title">
                Trois escales. <em>Une seule destination&nbsp;: la cabine.</em>
              </h2>
              <p className="section-lead">
                Là où une formation classique s&apos;arrête au tableau, la vôtre continue sur le
                simulateur, puis dans le ciel.
              </p>
            </header>

            <ol className="legs">
              {/* Étape 1 */}
              <li className="leg" data-reveal>
                <div className="leg__rail" aria-hidden="true"><span>01</span></div>
                <div className="leg__body">
                  <p className="mono-label leg__meta">Escale 01 · Théorie · 3 semaines · 114 h</p>
                  <h3 className="leg__title">Arriver à l&apos;examen du CSS préparé(e), pas juste informé(e).</h3>
                  <div className="leg__cols">
                    <ul className="ticks">
                      <li>Cours au centre E.S.AERO, entraînements intensifs aux QCM et examens blancs.</li>
                      <li>Lutte contre le feu et la fumée, survie, premiers secours, hygiène.</li>
                      <li>Discipline et responsabilités, effets physiologiques en vol, gestion des passagers, communication.</li>
                      <li>Examen national du CSS (théorique) : QCM de 1 h 30 — dont 1 h de sécurité et 30 min de premiers secours.</li>
                    </ul>
                    <figure className="leg__photo leg__photo--wide">
                      <Image
                        src="/images/theorie-classe.jpg"
                        alt="Salle de cours théorique : manuels de sécurité cabine, QCM, gilet et masque"
                        fill
                        sizes="(max-width: 900px) 100vw, 40vw"
                      />
                    </figure>
                  </div>
                </div>
              </li>

              {/* Étape 2 */}
              <li className="leg" data-reveal>
                <div className="leg__rail" aria-hidden="true"><span>02</span></div>
                <div className="leg__body">
                  <p className="mono-label leg__meta">Escale 02 · Pratique · 7 jours · 49 h</p>
                  <h3 className="leg__title">Apprendre les gestes qui sauvent, en conditions réelles.</h3>
                  <ul className="ticks">
                    <li>Exercices réels de feux et de fumées.</li>
                    <li>Survie en milieu aquatique et mise à l&apos;eau en piscine.</li>
                    <li>Évacuation et utilisation des équipements d&apos;urgence en cabine, sur le simulateur de l&apos;école.</li>
                  </ul>
                  <div className="strip">
                    <figure className="leg__photo">
                      <Image src="/images/pratique-piscine.webp" alt="Exercice de survie aquatique en piscine avec gilets de sauvetage" fill sizes="(max-width: 700px) 70vw, 22vw" />
                      <figcaption className="mono-label">Survie aquatique</figcaption>
                    </figure>
                    <figure className="leg__photo">
                      <Image src="/images/pratique-secours.webp" alt="Exercice de premiers secours dans l'allée du simulateur cabine" fill sizes="(max-width: 700px) 70vw, 22vw" />
                      <figcaption className="mono-label">Premiers secours</figcaption>
                    </figure>
                    <figure className="leg__photo">
                      <Image src="/images/pratique-equipement.webp" alt="Démonstration du gilet de sauvetage et de l'équipement cabine" fill sizes="(max-width: 700px) 70vw, 22vw" />
                      <figcaption className="mono-label">Équipements</figcaption>
                    </figure>
                  </div>
                  <p className="leg__note">
                    La session pratique démarre après la réception des résultats communiqués par la DACM,
                    selon ses créneaux.
                  </p>
                </div>
              </li>

              {/* Étape 3 */}
              <li className="leg leg--final" data-reveal>
                <div className="leg__rail" aria-hidden="true"><span>03</span></div>
                <div className="leg__body">
                  <p className="mono-label leg__meta">Destination · Vol réel · 60 h en compagnie aérienne</p>
                  <h3 className="leg__title">De la salle de cours au ciel.</h3>
                  <div className="leg__cols">
                    <div>
                      <p className="leg__text">
                        60 heures de vol réel au sein d&apos;une compagnie aérienne partenaire, pour
                        appliquer votre apprentissage dans un environnement réel.
                      </p>
                      <ul className="ticks">
                        <li>Valider ce que vous avez appris.</li>
                        <li>Découvrir le quotidien du métier.</li>
                        <li>Confirmer votre projet professionnel.</li>
                      </ul>
                    </div>
                    <figure className="leg__photo leg__photo--wide">
                      <Image src="/images/cabin-crew.jpg" alt="Équipage PNC en uniforme en cabine d'avion" fill sizes="(max-width: 900px) 100vw, 40vw" />
                    </figure>
                  </div>
                </div>
              </li>
            </ol>

            <aside className="inline-cta" data-reveal>
              <p>
                <span className="mono-label">Une question sur les dates de la prochaine session&nbsp;?</span>
                <span className="inline-cta__text">Un conseiller vous répond directement.</span>
              </p>
              <CallButton id="cta_program_call" />
            </aside>
          </div>
        </section>

        {/* ───────────── LE DIRECTEUR ───────────── */}
        <section className="captain" aria-labelledby="captain-title">
          <div className="wrap captain__grid">
            <figure className="captain__photo" data-reveal>
              <Image src="/images/directeur.webp" alt="M. Moudar Lyes, directeur d'E.S.AERO" fill sizes="(max-width: 900px) 90vw, 36vw" />
              <figcaption>
                <span className="mono-label">Fondateur &amp; directeur</span>
                <strong>M. Moudar Lyes</strong>
              </figcaption>
            </figure>
            <div className="captain__copy" data-reveal>
              <p className="mono-label" id="captain-title">Message du directeur</p>
              <blockquote className="captain__quote">
                <p>
                  «&nbsp;J&apos;ai vécu ce métier en Europe. Je veux que chaque élève soit formé avec la
                  même exigence, pour être prêt dès son premier jour à bord.&nbsp;»
                </p>
                <footer>— M. Moudar Lyes, directeur d&apos;E.S.AERO</footer>
              </blockquote>
              <p className="captain__bio">
                Ancien steward en Europe, il connaît l&apos;exigence, la rigueur et le quotidien du
                métier en vol. En fondant E.S.AERO en 2015, il a voulu faire évoluer la formation PNC
                en Algérie vers les standards européens, pour former la nouvelle génération de
                navigants.
              </p>
            </div>
          </div>
        </section>

        {/* ───────────── AVANTAGES ───────────── */}
        <section className="edge" aria-labelledby="edge-title">
          <div className="wrap">
            <header className="section-head" data-reveal>
              <p className="mono-label">Check-list avant décollage</p>
              <h2 id="edge-title" className="section-title">
                Ce qui fait la différence <em>une fois en cabine.</em>
              </h2>
            </header>
            <div className="edge__grid">
              <article className="tile" data-reveal>
                <span className="tile__num mono-label">A1</span>
                <h3>Des formateurs issus de compagnies européennes</h3>
                <p>Anciens responsables de formation PNC : ils transmettent le métier tel qu&apos;il se pratique à bord.</p>
              </article>
              <article className="tile" data-reveal>
                <span className="tile__num mono-label">A2</span>
                <h3>Un simulateur cabine à l&apos;école</h3>
                <p>Évacuation, équipements d&apos;urgence, premiers secours : vous répétez les gestes dans une vraie allée de cabine.</p>
              </article>
              <article className="tile" data-reveal>
                <span className="tile__num mono-label">A3</span>
                <h3>Une préparation ciblée au CSS</h3>
                <p>QCM intensifs et examens blancs pour aborder l&apos;examen national du CSS avec méthode et confiance.</p>
              </article>
              <article className="tile tile--accent" data-reveal>
                <span className="tile__num mono-label">A4</span>
                <h3>60 h de vol réel</h3>
                <p>La preuve par le terrain : vous découvrez le métier en conditions réelles avant de vous lancer.</p>
              </article>
            </div>

            {/* Preuves sociales — à compléter avec les témoignages réels validés par l'école */}
            <div className="crew" data-reveal>
              <div className="crew__intro">
                <p className="mono-label">Liste d&apos;équipage</p>
                <h3 className="crew__title">Ils ont franchi la porte avant vous.</h3>
                <p>Des élèves E.S.AERO, en tenue, dans la cabine-école.</p>
              </div>
              <ul className="crew__list">
                {[
                  { src: "/images/review-1.png", alt: "Élève E.S.AERO en uniforme PNC en cabine" },
                  { src: "/images/review-2.png", alt: "Élève E.S.AERO en uniforme PNC en cabine" },
                  { src: "/images/review-3.png", alt: "Élève E.S.AERO en tenue professionnelle" },
                ].map((p) => (
                  <li key={p.src} className="crew__card">
                    <div className="crew__img">
                      <Image src={p.src} alt={p.alt} fill sizes="(max-width: 700px) 60vw, 20vw" />
                    </div>
                    <span className="mono-label crew__seat">Élève E.S.AERO</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* ───────────── ADMISSION ───────────── */}
        <section className="gate" aria-labelledby="gate-title">
          <div className="wrap gate__grid">
            <div className="gate__check" data-reveal>
              <p className="mono-label">Contrôle d&apos;embarquement</p>
              <h2 id="gate-title" className="section-title">Êtes-vous éligible&nbsp;?</h2>
              <ul className="checklist">
                <li><span className="checklist__k">Âge</span><span className="checklist__v">19 ans et plus</span></li>
                <li><span className="checklist__k">Niveau</span><span className="checklist__v">Terminale minimum</span></li>
                <li><span className="checklist__k">Le reste</span><span className="checklist__v">Vérifié avec un conseiller, par téléphone</span></li>
              </ul>
              <CallButton id="cta_admission_call" label="Vérifier mon éligibilité" />
            </div>
            <div className="gate__profiles">
              {PROFILES.map((p) => (
                <article key={p.tag} className="profile" data-reveal>
                  <span className="mono-label profile__tag">{p.tag}</span>
                  <h3>{p.title}</h3>
                  <p>{p.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ───────────── CONVERSION FINALE ───────────── */}
        <section id="rappel" className="final" aria-labelledby="final-title">
          <div className="wrap final__grid">
            <div className="final__copy" data-reveal>
              <p className="mono-label final__kicker">
                <span className="dot dot--amber" aria-hidden="true" /> Inscriptions ouvertes · places limitées par session
              </p>
              <h2 id="final-title" className="final__title">
                Votre place dans la cabine <em>commence par un appel.</em>
              </h2>
              <p className="final__lead">
                Dates, conditions, déroulement : un conseiller vous explique tout et vérifie votre
                éligibilité avec vous.
              </p>

              <a href={phonePrimary.tel} className="bigcall" data-cta="cta_final_call">
                <span className="mono-label">{phonePrimary.ctaLabel}</span>
                <span className="bigcall__num">{phonePrimary.display}</span>
              </a>
              <OfficeStatus />

              <dl className="final__info">
                <div><dt>Accueil téléphonique</dt><dd>{hours.days}, de {hours.time}</dd></div>
                <div><dt>Campus</dt><dd>{SITE_CONFIG.address}</dd></div>
                <div><dt>E-mail</dt><dd><a href={`mailto:${SITE_CONFIG.email}`} data-cta="cta_final_email">{SITE_CONFIG.email}</a></dd></div>
              </dl>

              <ul className="socials" aria-label="Réseaux officiels E.S.AERO">
                <li>
                  <a href={socials.instagram} target="_blank" rel="noopener noreferrer" data-cta="cta_social_instagram" aria-label="Instagram E.S.AERO">
                    <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" className="fill" /></svg>
                    Instagram
                  </a>
                </li>
                <li>
                  <a href={socials.facebook} target="_blank" rel="noopener noreferrer" data-cta="cta_social_facebook" aria-label="Facebook E.S.AERO">
                    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8z" /></svg>
                    Facebook
                  </a>
                </li>
                <li>
                  <a href={socials.tiktok} target="_blank" rel="noopener noreferrer" data-cta="cta_social_tiktok" aria-label="TikTok E.S.AERO">
                    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 3v11.5a3.5 3.5 0 1 1-3.5-3.5M14 3c.5 2.5 2.5 4.5 5 5" /></svg>
                    TikTok
                  </a>
                </li>
              </ul>
            </div>

            <div className="final__form" data-reveal>
              <div className="ticket">
                <div className="ticket__head">
                  <span className="mono-label">Demande de rappel</span>
                  <span className="mono-label">Gratuit · sans engagement</span>
                </div>
                <p className="ticket__title">Laissez-nous votre numéro, on vous rappelle.</p>
                <CallbackForm />
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="wrap footer__inner">
          <div className="brand">
            <Image src="/images/logo.png" alt="" width={40} height={40} />
            <span className="brand__text">
              <strong>{SITE_CONFIG.name}</strong>
              <small>{SITE_CONFIG.formationName}</small>
            </span>
          </div>
          <p className="footer__meta">
            {SITE_CONFIG.fullName} · {SITE_CONFIG.city} · © {SITE_CONFIG.name}
          </p>
        </div>
      </footer>

      {/* Barre d'action mobile (in-app browsers Instagram / TikTok / Facebook) */}
      <nav className="dock" aria-label="Actions rapides">
        <a href={phonePrimary.tel} className="dock__call" data-cta="cta_sticky_call">
          {phonePrimary.ctaLabel}
        </a>
        <a href="#rappel" className="dock__cb" data-cta="cta_sticky_callback">
          Être rappelé(e)
        </a>
      </nav>
    </>
  );
}
