import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Sparkles,
  Tag,
  Truck,
  PackageCheck,
  FileText,
} from "lucide-react";
import { Link } from "react-router";

/**
 * CatalogueHero — Version Entreprise de Boissons (SBGS / Distribution)
 */
export default function CatalogueHero({
  eyebrow = "Distribution Officielle & Gros",
  title = "Approvisionnez vos stocks en ",
  highlight = "boissons fraîcheur",
  subtitle = "Tarifs préférentiels réservés aux professionnels (CHR, épiceries, événements). Cartons & palettes Hawaï, Top's, Coca-Cola et eaux.",
  primaryCtaLabel = "Parcourir le catalogue",
  onPrimaryCta,
  primaryCtaHref = "/client/catalogue",
  secondaryCtaLabel = "Grille tarifaire PDF",
  onSecondaryCta,
  secondaryCtaHref,
  productImage,
  productLabel = "Pack Hawaï Tropical 1.5L (x6)",
  discountBadge = { value: "-15%", label: "dès 10 cartons" },
  deliveryBadge = {
    label: "Livraison Directe",
    caption: "24h Agadir & région",
  },
}) {
  const prefersReducedMotion = useReducedMotion();
  const [imgError, setImgError] = useState(false);

  const floatMain = prefersReducedMotion
    ? {}
    : {
        animate: { y: [-6, 6, -6] },
        transition: { duration: 4, repeat: Infinity, ease: "easeInOut" },
      };

  const floatBadge = (delay = 0) =>
    prefersReducedMotion
      ? {}
      : {
          animate: { y: [4, -4, 4] },
          transition: {
            duration: 3.5,
            repeat: Infinity,
            ease: "easeInOut",
            delay,
          },
        };

  return (
    <section className="relative overflow-hidden bg-[#FAFAFA]">
      {/* Motifs de fond (Bulles / Maillage discret) */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "radial-gradient(circle, #231f20 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 py-16 sm:px-8 md:py-20 lg:grid-cols-2 lg:gap-10 lg:px-10 lg:py-20">
        {/* COLONNE GAUCHE — Contenu textuel */}
        <div className="relative z-10">
          {/* Badge Eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="inline-flex items-center gap-2 rounded-full border border-[#C8102E]/20 bg-[#C8102E]/[0.06] px-4 py-1.5"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#C8102E] opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#C8102E]" />
            </span>
            <span className="text-xs font-extrabold uppercase tracking-wider text-[#C8102E]">
              {eyebrow}
            </span>
          </motion.div>

          {/* Titre principal */}
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.6,
              delay: 0.15,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mt-5 text-4xl font-black leading-[1.1] tracking-tight text-[#231f20] sm:text-5xl lg:text-[3.2rem]"
          >
            {title}
            <span className="bg-gradient-to-r from-[#C8102E] via-[#e12a47] to-[#F59E42] bg-clip-text text-transparent">
              {highlight}
            </span>
          </motion.h1>

          {/* Sous-titre */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 max-w-lg text-base text-neutral-600 sm:text-lg leading-relaxed"
          >
            {subtitle}
          </motion.p>

          {/* Boutons d'action */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.45, ease: "easeOut" }}
            className="mt-8 flex flex-wrap items-center gap-3.5"
          >
            <Link
              className="group inline-flex items-center gap-2.5 rounded-xl bg-[#C8102E] px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#C8102E]/25 transition-all hover:bg-[#a80d26] hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8102E]/50"
              to={primaryCtaHref}
            >
              <PackageCheck className="h-4 w-4" />
              {primaryCtaLabel}
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </motion.div>
        </div>

        {/* COLONNE DROITE — Visuel Produit */}
        <div className="relative z-10 flex items-center justify-center py-6 lg:py-0">
          {/* Halo lumineux rouge & orange (Effet fraîcheur) */}
          <motion.div
            aria-hidden
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{
              opacity: 1,
              scale: prefersReducedMotion ? 1 : [1, 1.06, 1],
            }}
            transition={
              prefersReducedMotion
                ? { duration: 0.8 }
                : {
                    opacity: { duration: 0.8 },
                    scale: { duration: 5, repeat: Infinity, ease: "easeInOut" },
                  }
            }
            className="absolute h-[340px] w-[340px] rounded-full bg-[radial-gradient(circle_at_center,rgba(200,16,46,0.20),rgba(245,158,66,0.12)_50%,transparent_75%)] blur-2xl sm:h-[420px] sm:w-[420px]"
          />

          {/* Wrapper du produit */}
          <motion.div
            initial={{ opacity: 0, scale: 0.88 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              duration: 0.7,
              delay: 0.5,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative"
          >
            {/* Animation de flottement */}
            <motion.div {...floatMain} className="relative">
              <div className="relative flex h-80 w-64 flex-col items-center justify-center rounded-[2.5rem] border border-white/80 bg-white/70 p-6 shadow-2xl shadow-[#231f20]/10 backdrop-blur-xl sm:h-96 sm:w-80">
                {productImage && !imgError ? (
                  <img
                    src={productImage}
                    alt={productLabel}
                    onError={() => setImgError(true)}
                    className="h-full w-full object-contain drop-shadow-2xl"
                  />
                ) : (
                  <BeveragePlaceholder />
                )}
              </div>

              <p className="mt-4 text-center text-xs font-bold uppercase tracking-wider text-neutral-400">
                {productLabel}
              </p>
            </motion.div>

            {/* Badge 1 : Remise / Promotion */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.8, ease: "easeOut" }}
              className="absolute -left-6 -top-4 sm:-left-8"
            >
              <motion.div
                {...floatBadge(0)}
                className="flex items-center gap-3 rounded-2xl border border-white/80 bg-white/90 px-4 py-2.5 shadow-xl shadow-[#231f20]/10 backdrop-blur-md"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#C8102E]/10">
                  <Tag className="h-4 w-4 text-[#C8102E]" />
                </span>
                <span className="leading-tight">
                  <span className="block text-sm font-black text-[#C8102E]">
                    {discountBadge.value}
                  </span>
                  <span className="block text-[11px] font-medium text-neutral-500">
                    {discountBadge.label}
                  </span>
                </span>
              </motion.div>
            </motion.div>

            {/* Badge 2 : Livraison rapide */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8, y: -10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.95, ease: "easeOut" }}
              className="absolute -bottom-4 -right-4 sm:-right-6"
            >
              <motion.div
                {...floatBadge(0.4)}
                className="flex items-center gap-3 rounded-2xl border border-white/80 bg-white/90 px-4 py-2.5 shadow-xl shadow-[#231f20]/10 backdrop-blur-md"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#231f20]/8">
                  <Truck className="h-4 w-4 text-[#231f20]" />
                </span>
                <span className="leading-tight">
                  <span className="block text-sm font-bold text-[#231f20]">
                    {deliveryBadge.label}
                  </span>
                  <span className="block text-[11px] font-medium text-neutral-500">
                    {deliveryBadge.caption}
                  </span>
                </span>
              </motion.div>
            </motion.div>

            {/* Étincelle décorative */}
            <motion.div
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: 1.1, ease: "easeOut" }}
              className="absolute -top-3 right-6 hidden sm:block"
            >
              <motion.span
                animate={prefersReducedMotion ? {} : { opacity: [0.6, 1, 0.6] }}
                transition={{
                  duration: 2.2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-[#C8102E] shadow-lg shadow-[#C8102E]/30"
              >
                <Sparkles className="h-4 w-4 text-white" />
              </motion.span>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/**
 * Silhouette de bouteille de boisson stylisée (fallback quand pas d'image)
 */
function BeveragePlaceholder() {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-0.5 py-2">
      {/* Bouchon */}
      <div className="h-4 w-7 rounded-t-md bg-gradient-to-r from-[#a80d26] via-[#C8102E] to-[#a80d26] shadow-sm" />
      {/* Bague */}
      <div className="h-1.5 w-8 bg-[#231f20]/20 rounded-xs" />
      {/* Col */}
      <div className="h-8 w-12 bg-gradient-to-b from-[#C8102E] to-[#be1a35] clip-path-neck rounded-t-sm" />
      {/* Corps de la bouteille */}
      <div className="relative flex h-40 w-28 flex-col items-center justify-center rounded-3xl bg-gradient-to-b from-[#C8102E] via-[#e12a47] to-[#a80d26] shadow-inner sm:h-48 sm:w-32">
        {/* Étiquette centrale */}
        <div className="w-full bg-white/95 py-3 shadow-md border-y border-neutral-100 flex flex-col items-center justify-center">
          <span className="text-[10px] font-black tracking-widest text-[#C8102E] uppercase">
            HAWAÏ
          </span>
          <span className="text-[8px] font-bold text-neutral-400">
            TROPICAL 1.5L
          </span>
        </div>
      </div>
    </div>
  );
}
