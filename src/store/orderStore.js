/**
 * LovinaBeauty — Order Store
 * Zustand store with localStorage persistence for order management.
 */

import { create } from 'zustand';
import { persist } from 'zustand/middleware';

/** Valid order statuses in lifecycle order */
export const ORDER_STATUSES = {
  PENDING: 'pending',
  CONFIRMED: 'confirmed',
  SHIPPED: 'shipped',
  DELIVERED: 'delivered',
  CANCELLED: 'cancelled',
};

/** Human-readable status labels (trilingual) */
export const ORDER_STATUS_LABELS = {
  pending: { fr: 'En attente', ar: 'قيد الانتظار', en: 'Pending' },
  confirmed: { fr: 'Confirmée', ar: 'مؤكدة', en: 'Confirmed' },
  shipped: { fr: 'Expédiée', ar: 'تم الشحن', en: 'Shipped' },
  delivered: { fr: 'Livrée', ar: 'تم التوصيل', en: 'Delivered' },
  cancelled: { fr: 'Annulée', ar: 'ملغاة', en: 'Cancelled' },
};

/**
 * Generate a human-readable order number: LV-YYMMDD-XXXX
 */
const generateOrderNumber = () => {
  const now = new Date();
  const yy = String(now.getFullYear()).slice(-2);
  const mm = String(now.getMonth() + 1).padStart(2, '0');
  const dd = String(now.getDate()).padStart(2, '0');
  const seq = Math.floor(1000 + Math.random() * 9000); // 4-digit random

  return `LV-${yy}${mm}${dd}-${seq}`;
};

/**
 * Generate a unique order ID.
 */
const generateOrderId = () =>
  `ord_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;

export const useOrderStore = create(
  persist(
    (set, get) => ({
      /* ─── State ─── */
      orders: [],

      /* ─── Actions ─── */

      /**
       * Create a new order from cart + customer data.
       *
       * @param {{
       *   items: Array<{ product, quantity }>,
       *   customer: { firstName, lastName, email, phone },
       *   shippingAddress: { wilayaCode, commune, address, fullName, phone },
       *   deliveryType: 'stopDesk' | 'home',
       *   subtotal: number,
       *   discount: number,
       *   deliveryCost: number,
       *   total: number,
       *   promoCode?: string,
       *   notes?: string,
       * }} orderData
       *
       * @returns {object} The created order
       */
      createOrder: (orderData) => {
        const order = {
          id: generateOrderId(),
          orderNumber: generateOrderNumber(),
          status: ORDER_STATUSES.PENDING,
          items: orderData.items.map((item) => ({
            productId: item.product.id,
            productSlug: item.product.slug,
            name: item.product.name,
            price: item.product.price,
            quantity: item.quantity,
            lineTotal: item.product.price * item.quantity,
          })),
          customer: { ...orderData.customer },
          shippingAddress: { ...orderData.shippingAddress },
          deliveryType: orderData.deliveryType || 'stopDesk',
          subtotal: orderData.subtotal,
          discount: orderData.discount || 0,
          deliveryCost: orderData.deliveryCost || 0,
          total: orderData.total,
          promoCode: orderData.promoCode || null,
          notes: orderData.notes || '',
          paymentMethod: 'cod', // Cash on Delivery — only option for Algeria
          statusHistory: [
            {
              status: ORDER_STATUSES.PENDING,
              timestamp: new Date().toISOString(),
              note: 'Commande créée',
            },
          ],
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        };

        set((state) => ({
          orders: [order, ...state.orders],
        }));

        return order;
      },

      /**
       * Get a single order by its ID.
       */
      getOrderById: (id) => {
        return get().orders.find((o) => o.id === id) || null;
      },

      /**
       * Get a single order by its human-readable order number.
       */
      getOrderByNumber: (orderNumber) => {
        return get().orders.find((o) => o.orderNumber === orderNumber) || null;
      },

      /**
       * Update the status of an order.
       * Adds an entry to the order's statusHistory.
       *
       * @param {string} id
       * @param {string} status — one of ORDER_STATUSES values
       * @param {string} [note] — optional note for the status change
       */
      updateOrderStatus: (id, status, note = '') => {
        const validStatuses = Object.values(ORDER_STATUSES);
        if (!validStatuses.includes(status)) {
          console.warn(`Invalid order status: ${status}`);
          return false;
        }

        set((state) => ({
          orders: state.orders.map((order) => {
            if (order.id !== id) return order;

            return {
              ...order,
              status,
              statusHistory: [
                ...order.statusHistory,
                {
                  status,
                  timestamp: new Date().toISOString(),
                  note:
                    note ||
                    `Statut mis à jour: ${ORDER_STATUS_LABELS[status]?.fr || status}`,
                },
              ],
              updatedAt: new Date().toISOString(),
            };
          }),
        }));

        return true;
      },

      /**
       * Cancel an order (only if it is still pending or confirmed).
       */
      cancelOrder: (id) => {
        const order = get().getOrderById(id);
        if (!order) return false;

        const cancellable = [ORDER_STATUSES.PENDING, ORDER_STATUSES.CONFIRMED];
        if (!cancellable.includes(order.status)) {
          console.warn('Cannot cancel an order that is already shipped or delivered.');
          return false;
        }

        return get().updateOrderStatus(id, ORDER_STATUSES.CANCELLED, 'Annulée par le client');
      },

      /**
       * Get all orders for a specific user email.
       */
      getOrdersByEmail: (email) => {
        return get().orders.filter(
          (o) => o.customer.email?.toLowerCase() === email?.toLowerCase()
        );
      },

      /**
       * Get the most recent N orders.
       */
      getRecentOrders: (limit = 5) => {
        return get().orders.slice(0, limit);
      },

      /**
       * Get orders filtered by status.
       */
      getOrdersByStatus: (status) => {
        return get().orders.filter((o) => o.status === status);
      },

      /**
       * Get the total count of orders.
       */
      getOrderCount: () => {
        return get().orders.length;
      },
    }),
    {
      name: 'lovina-orders',
      version: 1,
    }
  )
);
