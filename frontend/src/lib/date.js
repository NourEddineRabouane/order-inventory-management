import { format } from "date-fns";
import { fr } from "date-fns/locale";

// format the date that is dd/MM/yyyy HH:mm into day of the week , month , year , hour:minute
// french language
export function formatDate(dateString) {
  const date = new Date(dateString);
  const formattedDate = format(date, "EEEE, MMMM dd, yyyy HH:mm", {
    locale: fr,
  });
  return formattedDate;
}
