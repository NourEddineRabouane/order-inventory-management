/**
 * Configuration centralisée des statuts.
 * Facilement extensible pour EN_PREPARATION, EXPEDIEE, LIVREE.
 */
export const STATUS_CONFIG = {
  EN_ATTENTE: {
    label: "En attente",
    color: "warning", // MUI Chip color
    tailwindBg: "bg-amber-50",
    tailwindText: "text-amber-700",
    tailwindBorder: "border-amber-200",
  },
  VALIDEE: {
    label: "Validée",
    color: "success",
    tailwindBg: "bg-emerald-50",
    tailwindText: "text-emerald-700",
    tailwindBorder: "border-emerald-200",
  },
  ANNULEE: {
    label: "Annulée",
    color: "error",
    tailwindBg: "bg-red-50",
    tailwindText: "text-red-700",
    tailwindBorder: "border-red-200",
  },
};

export function getStatusConfig(status) {
  return (
    STATUS_CONFIG[status] || {
      label: status,
      color: "default",
      tailwindBg: "bg-slate-50",
      tailwindText: "text-slate-700",
      tailwindBorder: "border-slate-200",
    }
  );
}

/**
 * Formattage des montants en DH (ou devise locale).
 */
export function formatMontant(montant) {
  if (montant == null) return "-";
  return new Intl.NumberFormat("fr-FR", {
    style: "currency",
    currency: "MAD",
    minimumFractionDigits: 2,
  }).format(montant);
}

/**
 * Formattage des dates.
 */
export function formatDate(dateString) {
  if (!dateString) return "-";
  const date = new Date(dateString);
  return new Intl.DateTimeFormat("fr-FR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
}

/**
 * Formattage court des dates (sans heure).
 */
export function formatDateShort(dateString) {
  if (!dateString) return "-";
  const date = new Date(dateString);
  return new Intl.DateTimeFormat("fr-FR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  }).format(date);
}

/**
 * Parse une erreur API en message utilisateur lisible.
 */
export function parseApiError(error) {
  if (error?.response?.data?.message) {
    return error.response.data.message;
  }
  if (error?.response?.data?.errorCode) {
    const code = error.response.data.errorCode;
    const messages = {
      COMMANDE_NOT_FOUND: "Commande introuvable.",
      COMMANDE_STATUS_INVALID: "Opération non autorisée pour ce statut.",
      STOCK_INSUFFISANT: "Stock insuffisant pour valider cette commande.",
      CONCURRENT_MODIFICATION: "Conflit de modification. Veuillez réessayer.",
    };
    return messages[code] || `Erreur serveur (${code})`;
  }
  return "Une erreur est survenue. Veuillez réessayer.";
}
