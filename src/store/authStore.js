/**
 * LovinaBeauty — Auth Store
 * Zustand store with localStorage persistence for authentication,
 * wishlist, and saved addresses.
 */

import { create } from 'zustand';
import { persist } from 'zustand/middleware';

/**
 * Simulate network latency (300–600 ms).
 */
const simulateDelay = () =>
  new Promise((resolve) => setTimeout(resolve, 300 + Math.random() * 300));

/**
 * Generate a simple unique ID.
 */
const generateId = () =>
  `usr_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;

/**
 * Generate a unique address ID.
 */
const generateAddressId = () =>
  `addr_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;

export const useAuthStore = create(
  persist(
    (set, get) => ({
      /* ─── State ─── */
      user: null,
      isLoading: false,
      error: null,
      wishlist: [],
      addresses: [],

      /* ─── Computed ─── */

      /**
       * Whether a user is currently authenticated.
       */
      getIsAuthenticated: () => get().user !== null,

      /* ─── Auth Actions ─── */

      /**
       * Simulate login with email + password.
       * In production this would hit a real API.
       */
      login: async (email, password) => {
        set({ isLoading: true, error: null });

        try {
          await simulateDelay();

          // Basic validation
          if (!email || !password) {
            set({ isLoading: false, error: 'Email et mot de passe requis.' });
            return false;
          }

          if (password.length < 6) {
            set({ isLoading: false, error: 'Mot de passe incorrect.' });
            return false;
          }

          // Check if this user was previously "registered" in localStorage
          const storedUsers = JSON.parse(
            localStorage.getItem('lovina-users') || '[]'
          );
          const existingUser = storedUsers.find(
            (u) => u.email.toLowerCase() === email.toLowerCase()
          );

          if (existingUser) {
            // Simulate password check (in a real app, this would be hashed)
            if (existingUser.password !== password) {
              set({ isLoading: false, error: 'Mot de passe incorrect.' });
              return false;
            }

            const { password: _, ...userWithoutPassword } = existingUser;
            set({
              user: userWithoutPassword,
              isLoading: false,
              error: null,
            });
            return true;
          }

          // If user doesn't exist, simulate with a generic user
          const user = {
            id: generateId(),
            firstName: email.split('@')[0],
            lastName: '',
            email: email.toLowerCase(),
            phone: '',
            createdAt: new Date().toISOString(),
          };

          set({ user, isLoading: false, error: null });
          return true;
        } catch {
          set({
            isLoading: false,
            error: 'Une erreur est survenue. Veuillez réessayer.',
          });
          return false;
        }
      },

      /**
       * Register a new user.
       * @param {{ firstName, lastName, email, phone, password }} userData
       */
      register: async (userData) => {
        set({ isLoading: true, error: null });

        try {
          await simulateDelay();

          const { firstName, lastName, email, phone, password } = userData;

          // Validation
          if (!firstName || !email || !password) {
            set({
              isLoading: false,
              error: 'Veuillez remplir tous les champs obligatoires.',
            });
            return false;
          }

          if (password.length < 6) {
            set({
              isLoading: false,
              error: 'Le mot de passe doit contenir au moins 6 caractères.',
            });
            return false;
          }

          // Check for existing user
          const storedUsers = JSON.parse(
            localStorage.getItem('lovina-users') || '[]'
          );
          const emailExists = storedUsers.some(
            (u) => u.email.toLowerCase() === email.toLowerCase()
          );

          if (emailExists) {
            set({
              isLoading: false,
              error: 'Cet email est déjà utilisé.',
            });
            return false;
          }

          const newUser = {
            id: generateId(),
            firstName: firstName.trim(),
            lastName: (lastName || '').trim(),
            email: email.toLowerCase().trim(),
            phone: (phone || '').trim(),
            password, // stored for simulation only
            createdAt: new Date().toISOString(),
          };

          // Persist to simulated "database"
          storedUsers.push(newUser);
          localStorage.setItem('lovina-users', JSON.stringify(storedUsers));

          // Set user state (without password)
          const { password: _, ...userWithoutPassword } = newUser;
          set({
            user: userWithoutPassword,
            isLoading: false,
            error: null,
          });

          return true;
        } catch {
          set({
            isLoading: false,
            error: 'Une erreur est survenue. Veuillez réessayer.',
          });
          return false;
        }
      },

      /**
       * Log the user out and clear session data.
       * Wishlist and addresses are preserved (persisted separately).
       */
      logout: () => {
        set({ user: null, isLoading: false, error: null });
      },

      /**
       * Update the authenticated user's profile data.
       */
      updateProfile: async (data) => {
        set({ isLoading: true, error: null });

        try {
          await simulateDelay();

          const currentUser = get().user;
          if (!currentUser) {
            set({ isLoading: false, error: 'Utilisateur non connecté.' });
            return false;
          }

          const updatedUser = {
            ...currentUser,
            ...data,
            id: currentUser.id, // prevent ID overwrite
            email: data.email?.toLowerCase().trim() || currentUser.email,
          };

          // Also update in the simulated "database"
          const storedUsers = JSON.parse(
            localStorage.getItem('lovina-users') || '[]'
          );
          const index = storedUsers.findIndex((u) => u.id === currentUser.id);
          if (index > -1) {
            storedUsers[index] = { ...storedUsers[index], ...data };
            localStorage.setItem('lovina-users', JSON.stringify(storedUsers));
          }

          set({ user: updatedUser, isLoading: false, error: null });
          return true;
        } catch {
          set({
            isLoading: false,
            error: 'Mise à jour échouée. Veuillez réessayer.',
          });
          return false;
        }
      },

      /**
       * Clear any auth error.
       */
      clearError: () => set({ error: null }),

      /* ─── Wishlist Actions ─── */

      /**
       * Toggle a product in/out of the wishlist.
       */
      toggleWishlist: (productId) => {
        set((state) => {
          const isWishlisted = state.wishlist.includes(productId);
          return {
            wishlist: isWishlisted
              ? state.wishlist.filter((id) => id !== productId)
              : [...state.wishlist, productId],
          };
        });
      },

      /**
       * Check if a product is in the wishlist.
       */
      isWishlisted: (productId) => {
        return get().wishlist.includes(productId);
      },

      /**
       * Clear the entire wishlist.
       */
      clearWishlist: () => set({ wishlist: [] }),

      /* ─── Address Actions ─── */

      /**
       * Add a new shipping address.
       * @param {{ fullName, phone, wilayaCode, commune, address, isDefault? }} address
       */
      addAddress: (address) => {
        const newAddress = {
          ...address,
          id: generateAddressId(),
          createdAt: new Date().toISOString(),
        };

        set((state) => {
          let updatedAddresses = [...state.addresses];

          // If this is the first address or marked as default, set it as default
          if (updatedAddresses.length === 0 || address.isDefault) {
            updatedAddresses = updatedAddresses.map((a) => ({
              ...a,
              isDefault: false,
            }));
            newAddress.isDefault = true;
          }

          return { addresses: [...updatedAddresses, newAddress] };
        });

        return newAddress;
      },

      /**
       * Update an existing address.
       */
      updateAddress: (addressId, data) => {
        set((state) => ({
          addresses: state.addresses.map((a) => {
            if (a.id === addressId) return { ...a, ...data };
            // If the updated address becomes default, un-default others
            if (data.isDefault && a.id !== addressId) {
              return { ...a, isDefault: false };
            }
            return a;
          }),
        }));
      },

      /**
       * Remove an address by ID.
       */
      removeAddress: (addressId) => {
        set((state) => {
          const filtered = state.addresses.filter((a) => a.id !== addressId);
          // If the removed address was default, make the first remaining one default
          if (
            filtered.length > 0 &&
            !filtered.some((a) => a.isDefault)
          ) {
            filtered[0].isDefault = true;
          }
          return { addresses: filtered };
        });
      },

      /**
       * Set a specific address as the default.
       */
      setDefaultAddress: (addressId) => {
        set((state) => ({
          addresses: state.addresses.map((a) => ({
            ...a,
            isDefault: a.id === addressId,
          })),
        }));
      },

      /**
       * Get the current default address.
       */
      getDefaultAddress: () => {
        return get().addresses.find((a) => a.isDefault) || null;
      },
    }),
    {
      name: 'lovina-auth',
      version: 1,
      partialize: (state) => ({
        user: state.user,
        wishlist: state.wishlist,
        addresses: state.addresses,
      }),
    }
  )
);
