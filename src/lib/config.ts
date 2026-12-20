export const SITE_CONFIG = {
  name: "E.S.AERO",
  fullName: "E.S.AERO – École Supérieure de l'Aéronautique",
  officialMention: "Première école en Algérie de formation PNC - Personnel Navigant Commercial",
  formationName: "Formation PNC – Personnel Navigant Commercial",
  campaignId: process.env.NEXT_PUBLIC_CAMPAIGN_ID || "campagne_2",
  /**
   * Variables faciles à modifier (ex. chiffre fourni par Abdelkader : "500" -> "+500 stagiaires formés").
   * Laisser vide pour afficher une formule factuelle sans chiffre non confirmé.
   */
  trainedStudentsCount: "",
  googleMapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Cit%C3%A9+AADL+Lot+155+Said+Hamdine+Bir+Mourad+Rais+Alger",
  phonePrimary: {
    display: "0560 780 461",
    international: "+213 560 780 461",
    tel: "tel:+213560780461",
    ctaLabel: "Contactez l'école",
  },
  email: "contact@esaero-dz.com",
  address: "Cité AADL Lot 155 N: 09 SAID HAMDINE, BIR MOURAD RAIS, ALGER.",
  city: "Alger, Algérie",
  hours: {
    days: "Dimanche au jeudi",
    daysShort: "Dim–Jeu",
    time: "9 h à 16 h",
    timeShort: "9 h–16 h",
    startHour: 9,
    endHour: 16,
    // Dimanche = 0, Lundi = 1, Mardi = 2, Mercredi = 3, Jeudi = 4
    openDays: [0, 1, 2, 3, 4],
    timezone: "Africa/Algiers",
  },
  socials: {
    instagram: "https://www.instagram.com/e.s.aero_alger?obrf=eGtuZXlkemhqOXZq",
    facebook: "https://www.facebook.com/share/1Hc95HTnan/?mibextid=wwXIfr",
    tiktok: "https://www.tiktok.com/@e.s.aero_alger?_r=1&_t=ZS-9B4HPPfq2pZ",
  },
} as const;

/**
 * Vérifie si le secrétariat est actuellement ouvert selon le fuseau horaire algérien (Dim–Jeu, 9h–16h).
 */
export function isOfficeOpen(): boolean {
  try {
    const now = new Date();
    const formatter = new Intl.DateTimeFormat("en-US", {
      timeZone: SITE_CONFIG.hours.timezone,
      hour: "numeric",
      minute: "numeric",
      hour12: false,
      weekday: "short",
    });

    const parts = formatter.formatToParts(now);
    const weekdayStr = parts.find((p) => p.type === "weekday")?.value?.toLowerCase() || "";
    const hour = parseInt(parts.find((p) => p.type === "hour")?.value || "0", 10);

    const openDaysMap: Record<string, boolean> = {
      sun: true,
      mon: true,
      tue: true,
      wed: true,
      thu: true,
      fri: false,
      sat: false,
    };

    const isOpenDay = openDaysMap[weekdayStr] ?? false;
    const isOpenHour = hour >= SITE_CONFIG.hours.startHour && hour < SITE_CONFIG.hours.endHour;

    return isOpenDay && isOpenHour;
  } catch {
    const d = new Date();
    const day = d.getDay();
    const h = d.getHours();
    return day >= 0 && day <= 4 && h >= 9 && h < 16;
  }
}

