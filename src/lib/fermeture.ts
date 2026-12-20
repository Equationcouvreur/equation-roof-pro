/**
 * Fermeture de fin d'année 2026 (demande de Thierry par WhatsApp, 18/12/2026, texte fourni par lui).
 * Le bandeau et l'avis du formulaire s'affichent pendant la fermeture seulement, puis disparaissent d'eux-mêmes :
 * pas de nouveau déploiement à faire à la reprise du lundi 4 janvier 2027.
 */
const DEBUT = new Date("2026-12-18T18:00:00+01:00");
const FIN = new Date("2027-01-03T23:59:59+01:00");

export const fermetureActive = (maintenant: Date = new Date()): boolean => maintenant >= DEBUT && maintenant <= FIN;

/** Texte de Thierry, mot pour mot (seuls les accents de « ÉTANCHÉITÉ » ont été ajoutés). */
export const TEXTE_FERMETURE =
  "Fermeture de fin d'année : EQUATION ÉTANCHÉITÉ est fermée du vendredi 18 décembre au soir au dimanche 3 janvier inclus. " +
  "Reprise le lundi 4 janvier 2027. Les demandes reçues pendant la fermeture seront traitées dès la reprise, en priorité " +
  "les infiltrations en cours (décrivez-les dans le formulaire : adresse, désordres constatés, photos si possible).";
