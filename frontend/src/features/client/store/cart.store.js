import { create } from "zustand";
import { persist } from "zustand/middleware";

export const useCartStore = create(
  persist(
    (set, get) => ({
      items: [],

      addItem: ({ article, pack, quantity = 1 }) => {
        const currentItems = get().items;

        const existingItem = currentItems.find(
          (item) => item.articleId === article.id && item.packId === pack.id,
        );

        if (existingItem) {
          set({
            items: currentItems.map((item) =>
              item.articleId === article.id && item.packId === pack.id
                ? {
                    ...item,
                    quantity: item.quantity + quantity,
                  }
                : item,
            ),
          });

          return;
        }

        const newItem = {
          articleId: article.id,
          packId: pack.id,

          article: {
            id: article.id,
            libelle: article.libelle,
            images: article.images ?? [],
            categorie: article.categorie,
            packaging: article.packaging,
            volume: article.volume,
          },

          pack: {
            id: pack.id,
            quantity: pack.quantity,
            prix: pack.prix,
            status: pack.status,
          },

          quantity,
        };

        set({
          items: [...currentItems, newItem],
        });
      },

      removeItem: (articleId, packId) => {
        set({
          items: get().items.filter(
            (item) => !(item.articleId === articleId && item.packId === packId),
          ),
        });
      },

      updateQuantity: (articleId, packId, quantity) => {
        if (quantity <= 0) {
          get().removeItem(articleId, packId);

          return;
        }

        set({
          items: get().items.map((item) =>
            item.articleId === articleId && item.packId === packId
              ? {
                  ...item,
                  quantity,
                }
              : item,
          ),
        });
      },

      clearCart: () => {
        set({
          items: [],
        });
      },

      clearItem: (articleId, packId) => {
        get().removeItem(articleId, packId);
      },

      getItemCount: () => {
        return get().items.reduce((total, item) => total + item.quantity, 0);
      },

      getTotal: () => {
        return get().items.reduce(
          (total, item) => total + item.pack.prix * item.quantity,
          0,
        );
      },

      getTotalUnits: () => {
        return get().items.reduce(
          (total, item) => total + item.pack.quantity * item.quantity,
          0,
        );
      },
    }),

    {
      name: "sbgs-client-cart",
    },
  ),
);
