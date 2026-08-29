// Enregistrement des composants Chart.js (à importer une fois dans l'app)
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler,
);

// Palette de couleurs sobres pour les charts
export const CHART_COLORS = [
  "rgba(220, 38, 38, 0.8)", // red-600
  "rgba(37, 99, 235, 0.8)", // blue-600
  "rgba(5, 150, 105, 0.8)", // emerald-600
  "rgba(245, 158, 11, 0.8)", // amber-500
  "rgba(124, 58, 237, 0.8)", // violet-600
  "rgba(14, 165, 233, 0.8)", // sky-500
  "rgba(236, 72, 153, 0.8)", // pink-500
  "rgba(100, 116, 139, 0.8)", // slate-500
];

export const CHART_COLORS_LIGHT = CHART_COLORS.map((c) =>
  c.replace("0.8", "0.15"),
);

// Périodes prédéfinies
export const PERIODE_OPTIONS = [
  { key: "today", label: "Aujourd'hui" },
  { key: "last7", label: "7 derniers jours" },
  { key: "last30", label: "30 derniers jours" },
  { key: "thisMonth", label: "Ce mois" },
  { key: "lastMonth", label: "Mois précédent" },
  { key: "custom", label: "Période personnalisée" },
];

export function getPeriodDates(key, customDebut, customFin) {
  const today = new Date();
  const fmt = (d) => d.toISOString().split("T")[0];

  switch (key) {
    case "today": {
      const d = fmt(today);
      return { dateDebut: d, dateFin: d };
    }
    case "last7": {
      const debut = new Date(today);
      debut.setDate(today.getDate() - 6);
      return { dateDebut: fmt(debut), dateFin: fmt(today) };
    }
    case "last30": {
      const debut = new Date(today);
      debut.setDate(today.getDate() - 29);
      return { dateDebut: fmt(debut), dateFin: fmt(today) };
    }
    case "thisMonth": {
      const debut = new Date(today.getFullYear(), today.getMonth(), 1);
      return { dateDebut: fmt(debut), dateFin: fmt(today) };
    }
    case "lastMonth": {
      const debut = new Date(today.getFullYear(), today.getMonth() - 1, 1);
      const fin = new Date(today.getFullYear(), today.getMonth(), 0);
      return { dateDebut: fmt(debut), dateFin: fmt(fin) };
    }
    case "custom":
      return { dateDebut: customDebut, dateFin: customFin };
    default:
      return getPeriodDates("last30");
  }
}

export function formatMontant(value) {
  if (value == null) return "-";
  return new Intl.NumberFormat("fr-FR", {
    style: "currency",
    currency: "MAD",
    minimumFractionDigits: 2,
  }).format(value);
}

export function formatNumber(value) {
  if (value == null) return "-";
  return new Intl.NumberFormat("fr-FR").format(value);
}
