import { useState } from "react";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  CheckCircle2,
  AlertCircle,
  Loader2,
} from "lucide-react";

const key = import.meta.env.VITE_FORM_ACCESS_KEY;

export default function ContactForm({
  userEmail = "client@exemple.com",
  phoneNumber = "0600000000",
}) {
  const [status, setStatus] = useState("idle"); // idle, loading, success, error

  const onSubmit = async (event) => {
    event.preventDefault();
    setStatus("loading");

    const formData = new FormData(event.target);
    // Remplacez par votre propre clé d'accès Web3Forms
    formData.append("access_key", key);
    formData.append(
      "subject",
      "Nouvelle demande de partenariat B2B (Boissons)",
    );
    formData.append("from_name", formData.get("nom_contact") || "Client B2B");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();
      if (data.success) {
        setStatus("success");
        event.target.reset();

        // Réinitialiser le message de succès après 5 secondes
        setTimeout(() => setStatus("idle"), 5000);
      } else {
        setStatus("error");
      }
    } catch (error) {
      setStatus("error");
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 rounded-3xl bg-white p-6 shadow-xl border border-neutral-100 sm:p-10">
        <div className="flex flex-col justify-between">
          <div>
            <h2 className="text-3xl font-black text-neutral-900">
              Envoyez-nous votre demande
            </h2>
            <p className="mt-4 text-neutral-600">
              Vous gérez un commerce ou un événement dans la région Souss-Massa
              ? Envoyez-nous votre demande avec votre compte{" "}
              <strong>{userEmail}</strong> pour accéder à nos tarifs de gros.
            </p>
            <div className="mt-8 space-y-6">
              <div className="flex items-center gap-4 text-neutral-700">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#C8102E]/10 text-[#C8102E]">
                  <Phone className="h-5 w-5" />
                </span>
                <span className="font-medium">+212 5 28 43 55 34</span>
              </div>
              <div className="flex items-center gap-4 text-neutral-700">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#C8102E]/10 text-[#C8102E]">
                  <Mail className="h-5 w-5" />
                </span>
                <span className="font-medium">commercial@sbgs.ma</span>
              </div>
              <div className="flex items-center gap-4 text-neutral-700">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#C8102E]/10 text-[#C8102E]">
                  <MapPin className="h-5 w-5" />
                </span>
                <span className="font-medium">
                  Zone Industrielle, Agadir 80000
                </span>
              </div>
            </div>
          </div>
        </div>

        <form
          onSubmit={onSubmit}
          className="flex flex-col gap-5 rounded-2xl bg-neutral-50 p-6 border border-neutral-100"
        >
          {/* Champ caché pour envoyer l'email du client sans qu'il ait à le retaper */}
          <input type="hidden" name="email" value={userEmail} />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-1">
                Raison sociale *
              </label>
              <input
                type="text"
                name="raison_sociale"
                className="w-full rounded-lg border-neutral-300 px-4 py-2.5 text-sm focus:border-[#C8102E] focus:ring-[#C8102E]"
                placeholder="Nom du commerce"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-1">
                ICE / RC (Optionnel)
              </label>
              <input
                type="text"
                name="ice"
                className="w-full rounded-lg border-neutral-300 px-4 py-2.5 text-sm focus:border-[#C8102E] focus:ring-[#C8102E]"
                placeholder="00000000000000"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-neutral-700 mb-1">
              Nom du contact *
            </label>
            <input
              type="text"
              name="nom_contact"
              className="w-full rounded-lg border-neutral-300 px-4 py-2.5 text-sm focus:border-[#C8102E] focus:ring-[#C8102E]"
              placeholder="Votre nom"
              required
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-1">
                Téléphone *
              </label>
              <input
                type="tel"
                name="telephone"
                className="w-full rounded-lg border-neutral-300 px-4 py-2.5 text-sm focus:border-[#C8102E] focus:ring-[#C8102E]"
                placeholder="06 XX XX XX XX"
                required
                value={phoneNumber}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-1">
                Type d'activité *
              </label>
              <select
                name="activite"
                className="w-full rounded-lg border-neutral-300 px-4 py-2.5 text-sm focus:border-[#C8102E] focus:ring-[#C8102E]"
              >
                <option value="Café / Restaurant">Café / Restaurant</option>
                <option value="Épicerie / Supermarché">
                  Épicerie / Supermarché
                </option>
                <option value="Événementiel / Traiteur">
                  Événementiel / Traiteur
                </option>
                <option value="Autre">Autre</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-neutral-700 mb-1">
              Message
            </label>
            <textarea
              name="message"
              rows="3"
              className="w-full rounded-lg border-neutral-300 px-4 py-2.5 text-sm focus:border-[#C8102E] focus:ring-[#C8102E]"
              placeholder="Précisez vos besoins en volume..."
              required
            ></textarea>
          </div>

          {/* Affichage des statuts (Succès / Erreur) */}
          {status === "success" && (
            <div className="flex items-center gap-2 rounded-lg bg-emerald-50 p-3 text-sm font-medium text-emerald-800 border border-emerald-200">
              <CheckCircle2 className="h-5 w-5 text-emerald-600" />
              Votre demande a bien été envoyée. Nous vous contacterons
              rapidement.
            </div>
          )}

          {status === "error" && (
            <div className="flex items-center gap-2 rounded-lg bg-red-50 p-3 text-sm font-medium text-red-800 border border-red-200">
              <AlertCircle className="h-5 w-5 text-red-600" />
              Une erreur est survenue lors de l'envoi. Veuillez réessayer.
            </div>
          )}

          <button
            type="submit"
            disabled={status === "loading" || status === "success"}
            className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl bg-[#231f20] px-6 py-3.5 text-sm font-bold text-white transition-colors hover:bg-black disabled:bg-neutral-400 disabled:cursor-not-allowed"
          >
            {status === "loading" ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Envoi en cours...
              </>
            ) : status === "success" ? (
              "Demande envoyée"
            ) : (
              <>
                Envoyer la demande
                <Send className="h-4 w-4" />
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
