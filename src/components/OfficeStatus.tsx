"use client";

import { useSyncExternalStore } from "react";
import { isOfficeOpen, SITE_CONFIG } from "@/lib/config";

function subscribe(callback: () => void) {
  const id = window.setInterval(callback, 60_000);
  return () => window.clearInterval(id);
}

const getSnapshot = () => (isOfficeOpen() ? "open" : "closed");
const getServerSnapshot = () => "unknown";

/**
 * Statut du secrétariat (heure d'Alger). Rendu neutre côté serveur
 * pour éviter tout décalage d'hydratation.
 */
export default function OfficeStatus({ compact = false }: { compact?: boolean }) {
  const status = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const { hours } = SITE_CONFIG;

  if (status === "open") {
    return (
      <span className="status status--open">
        <i aria-hidden="true" />
        {compact ? "Secrétariat ouvert" : "Secrétariat ouvert — un conseiller vous répond"}
      </span>
    );
  }

  if (status === "closed") {
    return (
      <span className="status status--closed">
        <i aria-hidden="true" />
        {compact
          ? `${hours.daysShort} · ${hours.timeShort}`
          : `Fermé maintenant — demandez un rappel (${hours.daysShort}, ${hours.timeShort})`}
      </span>
    );
  }

  return (
    <span className="status">
      <i aria-hidden="true" />
      {hours.daysShort} · {hours.timeShort}
    </span>
  );
}
