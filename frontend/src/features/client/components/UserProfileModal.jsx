import { useState, useEffect } from "react";
import {
  X,
  User,
  Building,
  Phone,
  MapPin,
  Mail,
  ShieldCheck,
  Calendar,
  Save,
} from "lucide-react";

import { useUpdateClientProfile } from "../hooks/useClient";
import toast from "react-hot-toast";
import { formatDate } from "../../../lib/date";
export default function UserProfileModal({ isOpen, onClose, currentUser }) {
  const { mutate: updateProfile, isPending } = useUpdateClientProfile();

  const [formData, setFormData] = useState({
    nom: "",
    prenom: "",
    telephone: "",
    nomSociete: "",
    ville: "",
    adresse: "",
  });

  useEffect(() => {
    if (currentUser) {
      setFormData({
        nom: currentUser.nom || "",
        prenom: currentUser.prenom || "",
        telephone: currentUser?.telephone || "",
        nomSociete: currentUser?.nomSociete || "",
        ville: currentUser?.ville || "",
        adresse: currentUser?.adresse || "",
      });
    }
  }, [currentUser]);

  if (!isOpen || !currentUser) return null;

  const handleSubmit = (e) => {
    e.preventDefault();

    // Nettoyage pour ne garder que les champs renseignés sous forme d'Objet
    const cleanedData = Object.fromEntries(
      Object.entries(formData).filter(
        ([_, val]) => val !== "" && val !== null && val !== undefined,
      ),
    );

    updateProfile(cleanedData, {
      onSuccess: () => {
        toast.success("Profil mis à jour avec succès");
        onClose();
      },
      onError: (err) => {
        console.error("Erreur lors de la mise à jour :", err);
        toast.error("Échec de la mise à jour du profil");
      },
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-xs p-4">
      <div className="w-full max-w-xl rounded-2xl bg-white shadow-2xl border border-slate-200 overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4 bg-slate-50">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
              <User className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-800">Mon Profil</h3>
              <p className="text-xs font-medium text-slate-500">
                Gérez vos informations personnelles
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-200 hover:text-slate-600"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form
          onSubmit={handleSubmit}
          className="p-6 space-y-5 max-h-[80vh] overflow-y-auto"
        >
          {/* Section 1: Informations système (Lecture seule) */}
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 grid grid-cols-2 gap-4 text-xs">
            <div className="flex items-center gap-2 text-slate-600">
              <Mail className="h-4 w-4 text-slate-400" />
              <span className="font-semibold">{currentUser.email}</span>
            </div>
            <div className="flex items-center gap-2 text-slate-600">
              <ShieldCheck className="h-4 w-4 text-blue-500" />
              <span className="font-semibold uppercase">
                {currentUser.role}
              </span>
            </div>
            <div className="flex items-center gap-2 text-slate-600 col-span-2">
              <Calendar className="h-4 w-4 text-slate-400" />
              <span>
                Membre depuis le :{" "}
                {formatDate(currentUser.dateCreation) || "N/A"}
              </span>
            </div>
          </div>

          {/* Section 2: Formulaire d'édition */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Informations Personnelles
            </h4>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Nom
                </label>
                <input
                  type="text"
                  value={formData.nom}
                  onChange={(e) =>
                    setFormData({ ...formData, nom: e.target.value })
                  }
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm focus:border-blue-600 focus:outline-none"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Prénom
                </label>
                <input
                  type="text"
                  value={formData.prenom}
                  onChange={(e) =>
                    setFormData({ ...formData, prenom: e.target.value })
                  }
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm focus:border-blue-600 focus:outline-none"
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1 flex items-center gap-1">
                  <Phone className="h-3.5 w-3.5 text-slate-400" /> Téléphone
                </label>
                <input
                  type="text"
                  value={formData.telephone}
                  onChange={(e) =>
                    setFormData({ ...formData, telephone: e.target.value })
                  }
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm focus:border-blue-600 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1 flex items-center gap-1">
                  <Building className="h-3.5 w-3.5 text-slate-400" /> Société
                </label>
                <input
                  type="text"
                  value={formData.nomSociete}
                  onChange={(e) =>
                    setFormData({ ...formData, nomSociete: e.target.value })
                  }
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm focus:border-blue-600 focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1 flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5 text-slate-400" /> Ville
                </label>
                <input
                  type="text"
                  value={formData.ville}
                  onChange={(e) =>
                    setFormData({ ...formData, ville: e.target.value })
                  }
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm focus:border-blue-600 focus:outline-none"
                />
              </div>
              <div className="col-span-2">
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Adresse
                </label>
                <input
                  type="text"
                  value={formData.adresse}
                  onChange={(e) =>
                    setFormData({ ...formData, adresse: e.target.value })
                  }
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm focus:border-blue-600 focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* Footer Actions */}
          <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl px-4 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-100"
            >
              Fermer
            </button>
            <button
              type="submit"
              disabled={isPending}
              className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-bold text-white shadow-md hover:bg-blue-700 disabled:opacity-50"
            >
              <Save className="h-4 w-4" />
              {isPending ? "Enregistrement..." : "Enregistrer"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
