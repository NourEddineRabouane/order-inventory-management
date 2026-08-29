import { Line } from "react-chartjs-2";
import { ChartSkeleton } from "./DashboardSkeleton";
import { CHART_COLORS, CHART_COLORS_LIGHT } from "../../utils/dashboard.utils";

export default function ClientEvolutionChart({ data, isLoading, isError }) {
  if (isLoading) return <ChartSkeleton height="h-80" />;
  if (isError || !data || data.length === 0) {
    return (
      <div className="bg-white rounded-lg border border-slate-200 p-6 h-80 flex items-center justify-center text-slate-400 text-sm">
        Aucune donnée d'évolution disponible.
      </div>
    );
  }

  const labels = data.map((d) => d.date);
  const values = data.map((d) => d.nouveauxClients);

  const chartData = {
    labels,
    datasets: [
      {
        label: "Nouveaux clients",
        data: values,
        borderColor: CHART_COLORS[0],
        backgroundColor: CHART_COLORS_LIGHT[0],
        fill: true,
        tension: 0.3,
        pointRadius: 3,
        pointHoverRadius: 5,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      title: {
        display: true,
        text: "Évolution des nouveaux clients",
        color: "#334155",
        font: { size: 14, weight: "600" },
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        grid: { color: "rgba(148, 163, 184, 0.15)" },
        ticks: { color: "#64748b", font: { size: 11 } },
      },
      x: {
        grid: { display: false },
        ticks: {
          color: "#64748b",
          font: { size: 11 },
          maxRotation: 45,
          minRotation: 0,
        },
      },
    },
  };

  return (
    <div className="bg-white rounded-lg border border-slate-200 p-4 h-80">
      <Line data={chartData} options={options} />
    </div>
  );
}
