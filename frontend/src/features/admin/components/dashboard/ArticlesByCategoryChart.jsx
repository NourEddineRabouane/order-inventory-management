import { Doughnut } from "react-chartjs-2";
import { ChartSkeleton } from "./DashboardSkeleton";
import { CHART_COLORS } from "../../utils/dashboard.utils";

export default function ArticlesByCategoryChart({ data, isLoading, isError }) {
  if (isLoading) return <ChartSkeleton height="h-80" />;
  if (isError || !data || data.length === 0) {
    return (
      <div className="bg-white rounded-lg border border-slate-200 p-6 h-80 flex items-center justify-center text-slate-400 text-sm">
        Aucune donnée de catégorie disponible.
      </div>
    );
  }

  const labels = data.map((d) => d.categorie);
  const values = data.map((d) => d.total);

  const chartData = {
    labels,
    datasets: [
      {
        data: values,
        backgroundColor: CHART_COLORS.map((c) => c.replace("0.8", "0.75")),
        borderColor: "#ffffff",
        borderWidth: 2,
        hoverOffset: 4,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    cutout: "65%",
    plugins: {
      legend: {
        position: "bottom",
        labels: {
          color: "#64748b",
          font: { size: 11 },
          padding: 16,
          usePointStyle: true,
        },
      },
      title: {
        display: true,
        text: "Répartition du catalogue",
        color: "#334155",
        font: { size: 14, weight: "600" },
      },
    },
  };

  return (
    <div className="bg-white rounded-lg border border-slate-200 p-4 h-80">
      <Doughnut data={chartData} options={options} />
    </div>
  );
}
