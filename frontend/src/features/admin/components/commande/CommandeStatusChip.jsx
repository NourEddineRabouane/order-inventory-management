import Chip from "@mui/material/Chip";
import { getStatusConfig } from "../../utils/commande.utils";


export default function CommandeStatusChip({ status }) {
  const config = getStatusConfig(status);

  return (
    <Chip
      label={config.label}
      color={config.color}
      size="small"
      className={`${config.tailwindBg} ${config.tailwindText} ${config.tailwindBorder} border font-medium text-xs`}
      variant="outlined"
    />
  );
}