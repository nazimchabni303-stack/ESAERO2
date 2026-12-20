/**
 * E.S.AERO – Réception des demandes de rappel dans Google Sheets (Multi-campagnes)
 *
 * À coller dans : Google Sheet > Extensions > Apps Script
 * Puis : Ctrl + S (Enregistrer) > Déployer > Nouveau déploiement > Application Web
 *        Exécuter en tant que : Moi
 *        Qui a accès : Tout le monde
 */

// 1) Mot de passe long et aléatoire (le MÊME que SHEETS_SECRET sur Vercel)
const SECRET = "REMPLACE-PAR-UN-LONG-MOT-DE-PASSE-ALEATOIRE";

// 2) Onglet par défaut si le site n'en précise pas (séparé de la Campagne 1)
const DEFAULT_SHEET_NAME = "Leads_Campagne_2";

const HEADERS = [
  "Date",
  "Campagne",
  "Réf.",
  "Nom et prénom",
  "Téléphone",
  "E-mail",
  "Question",
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
  "utm_term",
  "Statut",
  "Notes",
];

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000);

    const data = JSON.parse(e.postData.contents);

    if (data.secret !== SECRET) {
      return json_({ ok: false, error: "unauthorized" });
    }

    const targetTabName = str_(data.sheetName) || DEFAULT_SHEET_NAME;
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    let sheet = ss.getSheetByName(targetTabName);
    if (!sheet) sheet = ss.insertSheet(targetTabName);

    if (sheet.getLastRow() === 0) {
      sheet.appendRow(HEADERS);
      sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight("bold");
      sheet.setFrozenRows(1);
    }

    const date = Utilities.formatDate(
      new Date(),
      "Africa/Algiers",
      "yyyy-MM-dd HH:mm:ss"
    );

    const row = [
      date,
      str_(data.campaign) || "campagne_2",
      str_(data.leadId),
      str_(data.fullName),
      str_(data.phone),
      str_(data.email),
      str_(data.question),
      str_(data.utm_source),
      str_(data.utm_medium),
      str_(data.utm_campaign),
      str_(data.utm_content),
      str_(data.utm_term),
      "Nouveau",
      "",
    ];

    // Format texte brut "@" : conserve le 0 initial (0560...) et neutralise toute formule
    const target = sheet.getRange(sheet.getLastRow() + 1, 1, 1, row.length);
    target.setNumberFormat("@");
    target.setValues([row]);

    return json_({ ok: true });
  } catch (err) {
    return json_({ ok: false, error: String(err) });
  } finally {
    try {
      lock.releaseLock();
    } catch (_) {}
  }
}

function doGet() {
  return json_({ ok: true, service: "esaero-leads-campagne-2" });
}

function str_(v) {
  return v === undefined || v === null ? "" : String(v).slice(0, 2000);
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(
    ContentService.MimeType.JSON
  );
}

