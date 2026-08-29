import LinkedInIcon from "@mui/icons-material/LinkedIn";
import FacebookIcon from "@mui/icons-material/Facebook";
import InstagramIcon from "@mui/icons-material/Instagram";

import { Link } from "react-router"; // Ajustez selon votre routeur (react-router-dom, next/link, etc.)
import { ChevronRight, Clock, Mail, MapPin, Phone } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#231f20] pt-16 text-neutral-300">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {/* Colonne 1 : Marque & Présentation */}
          <div>
            <div className="flex items-center gap-2">
              {/* Remplacez par votre Logo */}
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#C8102E] font-black text-white">
                SB
              </div>
              <span className="text-xl font-black text-white tracking-tight">
                Distribution<span className="text-[#C8102E]">.</span>
              </span>
            </div>
            <p className="mt-6 text-sm leading-relaxed text-neutral-400">
              Partenaire officiel des professionnels du CHR et de la
              distribution dans la région Souss-Massa. Approvisionnez vos stocks
              aux meilleurs tarifs.
            </p>
            <div className="mt-6 flex items-center gap-4">
              <a
                href="#"
                className="text-neutral-400 transition-colors hover:text-white"
              >
                <FacebookIcon className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="text-neutral-400 transition-colors hover:text-white"
              >
                <InstagramIcon className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="text-neutral-400 transition-colors hover:text-white"
              >
                <LinkedInIcon className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Colonne 2 : Espace Client & Liens */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              Liens rapides
            </h3>
            <ul className="mt-6 space-y-3 text-sm">
              <li>
                <Link
                  to="/catalogue"
                  className="group flex items-center gap-2 transition-colors hover:text-white"
                >
                  <ChevronRight className="h-4 w-4 text-[#C8102E] transition-transform group-hover:translate-x-1" />
                  Catalogue complet
                </Link>
              </li>
              <li>
                <Link
                  to="/commande-rapide"
                  className="group flex items-center gap-2 transition-colors hover:text-white"
                >
                  <ChevronRight className="h-4 w-4 text-[#C8102E] transition-transform group-hover:translate-x-1" />
                  Mes Commandes
                </Link>
              </li>
            </ul>
          </div>

          {/* Colonne 3 : Logistique & Horaires */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              Logistique
            </h3>
            <ul className="mt-6 space-y-4 text-sm text-neutral-400">
              <li className="flex items-start gap-3">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#C8102E]" />
                <div>
                  <p className="font-medium text-white">
                    Horaires de livraison
                  </p>
                  <p className="mt-1">Lundi - vendredi : 08h00 - 18h00</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <div className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded bg-[#C8102E]/20 text-xs font-bold text-[#C8102E]">
                  24h
                </div>
                <div>
                  <p className="font-medium text-white">Délai d'expédition</p>
                  <p className="mt-1">
                    Commandez avant 15h pour une livraison le lendemain matin.
                  </p>
                </div>
              </li>
            </ul>
          </div>

          {/* Colonne 4 : Contact */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              Nous contacter
            </h3>
            <ul className="mt-6 space-y-4 text-sm text-neutral-400">
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 shrink-0 text-[#C8102E]" />
                <span className="font-medium text-white">
                  +212 5 28 43 55 34
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 shrink-0 text-[#C8102E]" />
                <a
                  href="mailto:contact@sbgs.ma"
                  className="transition-colors hover:text-white"
                >
                  contact@sbgs.ma
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#C8102E]" />
                <span>
                  Zone Industrielle Tassila
                  <br />
                  80000 Agadir, Maroc
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Barre inférieure (Copyright & Légal) */}
        <div className="mt-16 flex flex-col items-center justify-between border-t border-white/10 py-8 md:flex-row">
          <p className="text-sm text-neutral-500">
            © {currentYear} SBGS Distribution. Tous droits réservés.
          </p>
          <div className="mt-4 flex gap-6 text-sm text-neutral-500 md:mt-0">
            <Link to="/cgv" className="transition-colors hover:text-white">
              Conditions Générales de Vente
            </Link>
            <Link
              to="/confidentialite"
              className="transition-colors hover:text-white"
            >
              Politique de confidentialité
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
