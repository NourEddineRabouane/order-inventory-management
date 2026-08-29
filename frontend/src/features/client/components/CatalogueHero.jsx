import video from "../../../assets/vid_coca.mp4";

export default function CatalogueHero() {
  return (
    <div className="relative w-full h-70 sm:h-72 rounded-3xl overflow-hidden mb-8 shadow-sm">
      {/* Vidéo d'arrière-plan en boucle */}

      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
        src={video}
      >
        <source src={video} type="video/mp4" />
      </video>

      {/* Mask Dégradé sombre */}
      <div className="absolute inset-0 bg-linear-to-r from-slate-800/85 via-slate-800/50 to-transparent" />

      {/* Contenu Texte & CTA */}
      <div className="relative z-10 h-full flex flex-col justify-center px-6 sm:px-12 max-w-2xl text-white">
        <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-red-600 text-white w-fit mb-3 uppercase tracking-wider">
          Distributeur Officiel SBGS
        </span>
        <h1 className="text-2xl sm:text-4xl font-black leading-tight tracking-tight">
          Approvisionnez votre commerce en un clic
        </h1>
        <p className="mt-2 text-sm sm:text-base text-gray-200 font-medium">
          Découvrez notre catalogue complet de boissons gazeuses et eaux
          minérales au format pack.
        </p>
      </div>
    </div>
  );
}
