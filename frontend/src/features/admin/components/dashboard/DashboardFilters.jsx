import { useState } from "react";
import TextField from "@mui/material/TextField";
import MenuItem from "@mui/material/MenuItem";
import { PERIODE_OPTIONS, getPeriodDates } from "../../utils/dashboard.utils";
import { CalendarDays } from "lucide-react";

export default function DashboardFilters({ period, onChange }) {
  const [customDebut, setCustomDebut] = useState("");
  const [customFin, setCustomFin] = useState("");

  const handlePeriodTypeChange = (type) => {
    if (type === "custom") {
      onChange({ type, dateDebut: customDebut, dateFin: customFin });
    } else {
      const dates = getPeriodDates(type);
      onChange({ type, ...dates });
    }
  };

  const handleCustomChange = (debut, fin) => {
    setCustomDebut(debut);
    setCustomFin(fin);
    if (period.type === "custom" && debut && fin) {
      onChange({ type: "custom", dateDebut: debut, dateFin: fin });
    }
  };

  return (
    <div className="bg-white rounded-lg border border-slate-200 p-4 mb-6 flex flex-col sm:flex-row items-start sm:items-center gap-4">
      <div className="flex items-center gap-2 text-slate-700">
        <CalendarDays size={18} />
        <span className="text-sm font-medium">Période</span>
      </div>

      <TextField
        select
        value={period.type}
        onChange={(e) => handlePeriodTypeChange(e.target.value)}
        size="small"
        className="w-48 bg-slate-50"
      >
        {PERIODE_OPTIONS.map((opt) => (
          <MenuItem key={opt.key} value={opt.key}>
            {opt.label}
          </MenuItem>
        ))}
      </TextField>

      {period.type === "custom" && (
        <div className="flex items-center gap-2">
          <TextField
            type="date"
            label="Du"
            value={customDebut}
            onChange={(e) => handleCustomChange(e.target.value, customFin)}
            size="small"
            className="bg-slate-50"
            InputLabelProps={{ shrink: true }}
          />
          <TextField
            type="date"
            label="Au"
            value={customFin}
            onChange={(e) => handleCustomChange(customDebut, e.target.value)}
            size="small"
            className="bg-slate-50"
            InputLabelProps={{ shrink: true }}
          />
        </div>
      )}

      {period.type !== "custom" && (
        <span className="text-sm text-slate-500">
          {period.dateDebut} → {period.dateFin}
        </span>
      )}
    </div>
  );
}
