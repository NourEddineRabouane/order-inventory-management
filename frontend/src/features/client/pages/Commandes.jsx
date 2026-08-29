import { useNavigate } from "react-router";
import CommandesPage from "../components/commandes/CommandesPage";

export default function Commandes() {
  const navigate = useNavigate();

  return <CommandesPage onCatalogue={() => navigate("/client/catalogue")} />;
}
