import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, ImageOff } from "lucide-react";

/**
 * ImageCarousel
 *
 * Props:
 * - images: string[] | { src: string, alt?: string }[]
 * - className: string (optionnel, pour la taille/le radius du conteneur)
 * - autoPlay: boolean (optionnel, défilement automatique)
 * - interval: number (ms entre chaque slide si autoPlay, défaut 5000)
 */
export default function ImageCarousel({
  images = [],
  className = "",
  autoPlay = false,
  interval = 5000,
}) {
  // Normalise le format des images (accepte des strings ou des objets)

  const slides = (images || [])
    .filter(Boolean)
    .map((img) => (typeof img === "string" ? { src: img, alt: "" } : img))
    .filter((img) => !!img.src);

  const [current, setCurrent] = useState(0);

  const hasImages = slides.length > 0;
  const hasMultiple = slides.length > 1;

  const goTo = (index) => {
    if (!hasImages) return;
    const next = (index + slides.length) % slides.length;
    setCurrent(next);
  };

  const goNext = () => goTo(current + 1);
  const goPrev = () => goTo(current - 1);

  // Remet l'index à 0 si la liste d'images change (évite un index hors bornes)
  useEffect(() => {
    setCurrent(0);
  }, [images?.length]);

  // Défilement automatique optionnel
  useEffect(() => {
    if (!autoPlay || !hasMultiple) return;
    const id = setInterval(goNext, interval);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoPlay, interval, current, hasMultiple]);

  // ---- Cas : aucune image ----
  if (!hasImages) {
    return (
      <div
        className={`relative w-full aspect-[4/3] rounded-2xl bg-gray-100 border border-gray-200 flex flex-col items-center justify-center gap-2 text-gray-400 ${className}`}
      >
        <ImageOff className="w-10 h-10" strokeWidth={1.5} />
        <p className="text-sm font-medium">Aucune image disponible</p>
      </div>
    );
  }

  // ---- Cas : une ou plusieurs images ----
  return (
    <div
      className={`relative w-full aspect-4/3 max-sm:max-w-77  rounded-2xl overflow-hidden bg-gray-100 group ${className}`}
    >
      {/* Image courante */}
      <img
        key={slides[current].src}
        src={slides[current].src}
        alt={slides[current].alt || `Image ${current + 1}`}
        className="w-full h-full object-cover select-none"
        draggable={false}
      />

      {/* Flèches de navigation (uniquement si plusieurs images) */}
      {hasMultiple && (
        <>
          <button
            type="button"
            onClick={goPrev}
            aria-label="Image précédente"
            className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/80 hover:bg-white text-gray-700 flex items-center justify-center shadow-md opacity-0 group-hover:opacity-100 transition-opacity"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={goNext}
            aria-label="Image suivante"
            className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/80 hover:bg-white text-gray-700 flex items-center justify-center shadow-md transition-opacity"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </>
      )}

      {/* Indicateurs (points) */}
      {hasMultiple && (
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-1.5">
          {slides.map((_, index) => (
            <button
              key={index}
              type="button"
              onClick={() => goTo(index)}
              aria-label={`Aller à l'image ${index + 1}`}
              className={`h-1.5 rounded-full transition-all ${
                index === current
                  ? "w-5 bg-white"
                  : "w-1.5 bg-white/60 hover:bg-white/80"
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}

/* ---------------------------------------------------------------------- */
/* Démo — à retirer une fois le composant intégré à votre projet          */
/* ---------------------------------------------------------------------- */
export function ImageCarouselDemo() {
  const withImages = [
    "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800&q=80",
    "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=800&q=80",
    "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=800&q=80",
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center gap-10 p-6">
      <div className="w-full max-w-md">
        <p className="mb-2 text-sm font-semibold text-gray-500">Avec images</p>
        <ImageCarousel images={withImages} />
      </div>

      <div className="w-full max-w-md">
        <p className="mb-2 text-sm font-semibold text-gray-500">
          Une seule image
        </p>
        <ImageCarousel images={[withImages[0]]} />
      </div>

      <div className="w-full max-w-md">
        <p className="mb-2 text-sm font-semibold text-gray-500">Sans image</p>
        <ImageCarousel images={[]} />
      </div>
    </div>
  );
}
