"use client";

import { useState, type FormEvent } from "react";
import { captureAndGetUtmParams, trackLead } from "@/lib/tracking";
import { SITE_CONFIG } from "@/lib/config";

type FieldErrors = Partial<Record<"fullName" | "phone" | "email", string>>;
type Status = "idle" | "sending" | "success" | "error";

const PHONE_LOCAL = /^0[2-7]\d{8}$/;
const PHONE_INTL = /^(\+213|00213)[2-7]\d{8}$/;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(data: { fullName: string; phone: string; email: string }): FieldErrors {
  const errors: FieldErrors = {};
  if (data.fullName.trim().length < 2) errors.fullName = "Veuillez renseigner votre nom et prénom.";
  const phone = data.phone.replace(/[\s.-]/g, "");
  if (!phone) errors.phone = "Le numéro de téléphone est obligatoire.";
  else if (!PHONE_LOCAL.test(phone) && !PHONE_INTL.test(phone))
    errors.phone = "Vérifiez votre numéro (ex. 0555 12 34 56).";
  if (data.email.trim() && !EMAIL.test(data.email.trim()))
    errors.email = "Veuillez entrer une adresse e-mail valide.";
  return errors;
}

export default function CallbackForm({
  submitLabel = "Je veux être rappelé(e)",
  ctaId = "cta_final_form",
  campaignId = SITE_CONFIG.campaignId,
}: {
  submitLabel?: string;
  ctaId?: string;
  campaignId?: string;
} = {}) {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [feedback, setFeedback] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending") return;

    const form = e.currentTarget;
    const fd = new FormData(form);
    const payload = {
      fullName: String(fd.get("fullName") || ""),
      phone: String(fd.get("phone") || ""),
      email: String(fd.get("email") || ""),
      message: String(fd.get("message") || ""),
      honeypot: String(fd.get("company") || ""),
    };

    const clientErrors = validate(payload);
    setErrors(clientErrors);
    if (Object.keys(clientErrors).length > 0) {
      setStatus("error");
      setFeedback("Merci de vérifier les champs indiqués.");
      return;
    }

    setStatus("sending");
    setFeedback("");

    try {
      const res = await fetch("/api/callback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...payload,
          utm: captureAndGetUtmParams(),
          campaign: campaignId,
        }),
      });
      const result: { success?: boolean; message?: string; errors?: FieldErrors } = await res
        .json()
        .catch(() => ({}));

      if (res.ok && result.success) {
        trackLead(ctaId);
        setStatus("success");
        setFeedback(result.message || "Merci ! Un conseiller vous rappelle dès que possible.");
        form.reset();
        return;
      }

      setErrors(result.errors || {});
      setStatus("error");
      setFeedback(
        result.message ||
          "Votre demande n'a pas pu être enregistrée. Veuillez réessayer ou nous appeler directement."
      );
    } catch {
      setStatus("error");
      setFeedback("Connexion impossible. Appelez-nous directement au " + SITE_CONFIG.phonePrimary.display + ".");
    }
  }

  if (status === "success") {
    return (
      <div className="form-success" role="status" aria-live="polite">
        <p className="mono-label">Demande enregistrée</p>
        <p className="form-success__title">Votre carte d&apos;embarquement est en route.</p>
        <p>{feedback}</p>
        <p className="form-success__hint">
          Pressé(e) ? Le secrétariat répond au{" "}
          <a href={SITE_CONFIG.phonePrimary.tel} data-cta="cta_form_success_call">
            {SITE_CONFIG.phonePrimary.display}
          </a>
          .
        </p>
      </div>
    );
  }

  return (
    <form className="form" onSubmit={onSubmit} noValidate>
      <div className="field">
        <label htmlFor="fullName">Nom et prénom *</label>
        <input
          id="fullName"
          name="fullName"
          type="text"
          autoComplete="name"
          required
          minLength={2}
          aria-invalid={Boolean(errors.fullName)}
          aria-describedby={errors.fullName ? "err-fullName" : undefined}
        />
        {errors.fullName && <p id="err-fullName" className="field__error">{errors.fullName}</p>}
      </div>

      <div className="field">
        <label htmlFor="phone">Téléphone *</label>
        <input
          id="phone"
          name="phone"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          placeholder="05XX XX XX XX"
          required
          aria-invalid={Boolean(errors.phone)}
          aria-describedby={errors.phone ? "err-phone" : undefined}
        />
        {errors.phone && <p id="err-phone" className="field__error">{errors.phone}</p>}
      </div>

      <div className="field">
        <label htmlFor="email">
          E-mail <span className="field__opt">facultatif</span>
        </label>
        <input
          id="email"
          name="email"
          type="email"
          inputMode="email"
          autoComplete="email"
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? "err-email" : undefined}
        />
        {errors.email && <p id="err-email" className="field__error">{errors.email}</p>}
      </div>

      <div className="field">
        <label htmlFor="message">
          Question <span className="field__opt">facultatif</span>
        </label>
        <textarea
          id="message"
          name="message"
          rows={3}
          placeholder="Dates, conditions, déroulement…"
        />
      </div>

      {/* Honeypot anti-spam : invisible pour les humains */}
      <div className="hp" aria-hidden="true">
        <label htmlFor="company">Ne pas remplir</label>
        <input id="company" name="company" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <button
        type="submit"
        className="btn btn--primary btn--block"
        data-cta={ctaId}
        disabled={status === "sending"}
      >
        {status === "sending" ? "Envoi en cours…" : submitLabel}
        <span aria-hidden="true" className="btn__arrow">→</span>
      </button>

      <p className="form__privacy">
        Vos informations servent uniquement à vous recontacter au sujet de la formation.
      </p>

      {status === "error" && feedback && (
        <p className="form__feedback" role="alert">
          {feedback}
        </p>
      )}
    </form>
  );
}
