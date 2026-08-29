import { Minus, Plus, X } from "lucide-react";
import { useCartStore } from "../../store/cart.store";

export default function CartItem({ item }) {
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const removeItem = useCartStore((state) => state.removeItem);

  const image =
    item.article.images?.[0]?.secureUrl || "/placeholder-product.png";
  const total = item.pack.prix * item.quantity;

  return (
    <div className="flex items-center gap-4 py-4 border-b border-[#e7e4df]">
      {/* Miniature */}
      <div className="h-14 w-14 flex-shrink-0 rounded-xl overflow-hidden bg-[#f1efec]">
        <img
          src={image}
          alt={item.article.libelle}
          className="h-full w-full object-cover"
        />
      </div>

      {/* Libellé + pack */}
      <div className="flex-1 min-w-0">
        <p className="truncate text-[15px] font-bold text-[#231f20]">
          {item.article.libelle}
        </p>
        <p className="text-[13px] leading-snug text-[#8a8886]">
          {item.article.volume?.value &&
            `${item.article?.packaging.libelle} ${item.article.volume.value}${item.article.volume.unitee} · `}
          Carton de {item.pack.quantity}
        </p>
      </div>

      {/* Stepper quantité */}
      <div className="flex items-center max-sm:flex-col max-sm:gap-2">
        <div className="flex flex-shrink-0 items-center rounded-lg border border-[#e7e4df]">
          <button
            type="button"
            onClick={() =>
              updateQuantity(item.articleId, item.packId, item.quantity - 1)
            }
            className="flex h-8 w-8 items-center justify-center text-[#231f20] hover:bg-[#f1efec] rounded-l-lg transition-colors"
            aria-label="Diminuer la quantité"
          >
            <Minus className="h-3.5 w-3.5" />
          </button>

          <span className="w-6 text-center text-sm font-bold text-[#231f20]">
            {item.quantity}
          </span>

          <button
            type="button"
            onClick={() =>
              updateQuantity(item.articleId, item.packId, item.quantity + 1)
            }
            className="flex h-8 w-8 items-center justify-center text-[#231f20] hover:bg-[#f1efec] rounded-r-lg transition-colors"
            aria-label="Augmenter la quantité"
          >
            <Plus className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* Prix total de la ligne */}
        <p className="flex-shrink-0 min-w-[76px] text-right max-sm:text-center text-[15px] font-bold text-[#231f20]">
          {total.toFixed(0)} MAD
        </p>
      </div>

      {/* Supprimer */}
      <button
        type="button"
        onClick={() => removeItem(item.articleId, item.packId)}
        className="flex-shrink-0 text-[#8a8886] hover:text-[#bf1e2d] transition-colors p-1"
        aria-label="Supprimer l'article"
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  );
}
