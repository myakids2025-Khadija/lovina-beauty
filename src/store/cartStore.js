/**
 * LovinaBeauty — Cart Store
 * Zustand store with localStorage persistence for the shopping cart.
 */

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { FREE_SHIPPING_THRESHOLD } from '../data/wilayas';

/** Available promo codes with their discount rules */
const PROMO_CODES = {
  LOVINA10: { type: 'percentage', value: 10, minOrder: 0 },
  BEAUTY20: { type: 'percentage', value: 20, minOrder: 4000 },
  WELCOME15: { type: 'percentage', value: 15, minOrder: 0, firstOrderOnly: true },
  FREESHIP: { type: 'freeShipping', value: 0, minOrder: 0 },
  EID500: { type: 'fixed', value: 500, minOrder: 3000 },
};

export const useCartStore = create(
  persist(
    (set, get) => ({
      /* ─── State ─── */
      items: [],
      promoCode: '',
      appliedPromo: null, // { code, type, value } once validated
      promoError: null,

      /* ─── Actions — Items ─── */

      /**
       * Add a product to the cart.
       * If it already exists, increment its quantity by `qty`.
       */
      addItem: (product, qty = 1) => {
        set((state) => {
          const existingIndex = state.items.findIndex(
            (item) => item.product.id === product.id
          );

          if (existingIndex > -1) {
            const updatedItems = [...state.items];
            updatedItems[existingIndex] = {
              ...updatedItems[existingIndex],
              quantity: updatedItems[existingIndex].quantity + qty,
            };
            return { items: updatedItems };
          }

          return {
            items: [...state.items, { product, quantity: qty }],
          };
        });
      },

      /**
       * Remove a product from the cart entirely.
       */
      removeItem: (productId) => {
        set((state) => ({
          items: state.items.filter((item) => item.product.id !== productId),
        }));
      },

      /**
       * Set the quantity for a specific item.
       * If qty ≤ 0 the item is removed.
       */
      updateQuantity: (productId, qty) => {
        if (qty <= 0) {
          get().removeItem(productId);
          return;
        }

        set((state) => ({
          items: state.items.map((item) =>
            item.product.id === productId
              ? { ...item, quantity: qty }
              : item
          ),
        }));
      },

      /**
       * Empty the cart and clear any applied promo.
       */
      clearCart: () => {
        set({ items: [], promoCode: '', appliedPromo: null, promoError: null });
      },

      /* ─── Actions — Promo codes ─── */

      setPromoCode: (code) => {
        set({ promoCode: code, promoError: null });
      },

      /**
       * Validate and apply the current promo code.
       * Returns `true` on success.
       */
      applyPromo: () => {
        const { promoCode, items } = get();
        const upperCode = promoCode.trim().toUpperCase();

        if (!upperCode) {
          set({ promoError: 'Veuillez entrer un code promo.', appliedPromo: null });
          return false;
        }

        const promo = PROMO_CODES[upperCode];
        if (!promo) {
          set({ promoError: 'Code promo invalide.', appliedPromo: null });
          return false;
        }

        // Check minimum order
        const subtotal = items.reduce(
          (sum, item) => sum + item.product.price * item.quantity,
          0
        );

        if (subtotal < promo.minOrder) {
          set({
            promoError: `Commande minimum de ${promo.minOrder} DA requise pour ce code.`,
            appliedPromo: null,
          });
          return false;
        }

        set({
          appliedPromo: {
            code: upperCode,
            type: promo.type,
            value: promo.value,
          },
          promoError: null,
        });
        return true;
      },

      /**
       * Remove the currently applied promo code.
       */
      removePromo: () => {
        set({ promoCode: '', appliedPromo: null, promoError: null });
      },

      /* ─── Computed / Getters ─── */

      /**
       * Total number of items in the cart (sum of quantities).
       */
      getItemCount: () => {
        return get().items.reduce((count, item) => count + item.quantity, 0);
      },

      /**
       * Subtotal before discounts.
       */
      getSubtotal: () => {
        return get().items.reduce(
          (sum, item) => sum + item.product.price * item.quantity,
          0
        );
      },

      /**
       * Discount amount from applied promo.
       */
      getDiscount: () => {
        const { appliedPromo } = get();
        if (!appliedPromo) return 0;

        const subtotal = get().getSubtotal();

        switch (appliedPromo.type) {
          case 'percentage':
            return Math.round(subtotal * (appliedPromo.value / 100));
          case 'fixed':
            return Math.min(appliedPromo.value, subtotal);
          case 'freeShipping':
            return 0; // handled separately in delivery
          default:
            return 0;
        }
      },

      /**
       * Final total after discount (before delivery).
       */
      getTotal: () => {
        return get().getSubtotal() - get().getDiscount();
      },

      /**
       * Whether the order qualifies for free shipping.
       */
      hasFreeShipping: () => {
        const { appliedPromo } = get();
        if (appliedPromo?.type === 'freeShipping') return true;
        return get().getTotal() >= FREE_SHIPPING_THRESHOLD;
      },

      /**
       * How much more the customer needs to spend for free shipping.
       * Returns 0 if already qualified.
       */
      amountUntilFreeShipping: () => {
        if (get().hasFreeShipping()) return 0;
        return FREE_SHIPPING_THRESHOLD - get().getTotal();
      },

      /**
       * Check if a product is already in the cart.
       */
      isInCart: (productId) => {
        return get().items.some((item) => item.product.id === productId);
      },

      /**
       * Get the quantity of a specific product in the cart.
       */
      getItemQuantity: (productId) => {
        const item = get().items.find((i) => i.product.id === productId);
        return item ? item.quantity : 0;
      },
    }),
    {
      name: 'lovina-cart',
      version: 1,
    }
  )
);
