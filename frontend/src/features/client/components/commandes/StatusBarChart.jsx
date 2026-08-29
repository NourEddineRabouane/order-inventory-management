import React from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { Bar } from "react-chartjs-2";

// Enregistrement obligatoire des modules Chart.js
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

// Mappage des intitulés et couleurs par statut
const STATUS_CONFIG = {
  VALIDEE: {
    label: "Validée",
    bgColor: "rgba(34, 197, 94, 0.85)", // Green-500
    borderColor: "rgb(34, 197, 94)",
  },
  EN_ATTENTE: {
    label: "En attente",
    bgColor: "rgba(245, 158, 11, 0.85)", // Amber-500
    borderColor: "rgb(245, 158, 11)",
  },
  ANNULEE: {
    label: "Annulée",
    bgColor: "rgba(239, 68, 68, 0.85)", // Red-500
    borderColor: "rgb(239, 68, 68)",
  },
};

export default function StatusBarChart({ parStatus = [] }) {
  const labels = parStatus.map(
    (item) => STATUS_CONFIG[item.status]?.label || item.status
  );

  const totals = parStatus.map((item) => item.total);

  const backgroundColors = parStatus.map(
    (item) => STATUS_CONFIG[item.status]?.bgColor || "rgba(100, 116, 139, 0.85)"
  );

  const borderColors = parStatus.map(
    (item) => STATUS_CONFIG[item.status]?.borderColor || "rgb(100, 116, 139)"
  );

  const data = {
    labels,
    datasets: [
      {
        label: "Nombre de commandes",
        data: totals,
        backgroundColor: backgroundColors,
        borderColor: borderColors,
        borderWidth: 1,
        borderRadius: 6, // Arrondir le haut des barres
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false, // Légende masquée car chaque axe X indique déjà le statut
      },
      tooltip: {
        callbacks: {
          label: (context) => ` Total : ${context.raw}`,
        },
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          stepSize: 1, // Force l'affichage de nombres entiers sur l'axe Y
          precision: 0,
        },
        grid: {
          color: "#f1f5f9", // Slate-100
        },
      },
      x: {
        grid: {
          display: false,
        },
      },
    },
  };

  return (
    <div className="w-full h-80 bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
      <Bar data={data} options={options} />
    </div>
  );
}