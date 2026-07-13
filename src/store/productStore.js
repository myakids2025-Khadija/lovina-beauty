/**
 * LovinaBeauty — Product Store
 * Zustand store for product filtering, sorting, and review management.
 * Products come from the static data file; only user-generated reviews
 * are persisted to localStorage.
 */

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { products, categories } from '../data/products';
import { reviews as defaultReviews } from '../data/reviews';

/** Sorting strategies */
export const SORT_OPTIONS = {
  DEFAULT: 'default',
  PRICE_ASC: 'price_asc',
  PRICE_DESC: 'price_desc',
  RATING: 'rating',
  NAME_AZ: 'name_az',
  NEWEST: 'newest',
};

/** Trilingual sort labels */
export const SORT_LABELS = {
  default: { fr: 'Pertinence', ar: 'الأكثر صلة', en: 'Relevance' },
  price_asc: { fr: 'Prix croissant', ar: 'السعر: من الأقل', en: 'Price: Low to High' },
  price_desc: { fr: 'Prix décroissant', ar: 'السعر: من الأعلى', en: 'Price: High to Low' },
  rating: { fr: 'Meilleures notes', ar: 'الأعلى تقييماً', en: 'Highest Rated' },
  name_az: { fr: 'Nom (A-Z)', ar: 'الاسم (أ-ي)', en: 'Name (A-Z)' },
  newest: { fr: 'Nouveautés', ar: 'الأحدث', en: 'Newest' },
};

/**
 * Generate a unique review ID.
 */
const generateReviewId = () =>
  `rev_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;

export const useProductStore = create(
  persist(
    (set, get) => ({
      /* ─── State ─── */
      products,
      categories,
      searchQuery: '',
      selectedCategory: 'all',
      sortBy: SORT_OPTIONS.DEFAULT,
      userReviews: [], // reviews added by users (persisted)

      /* ─── Filter & Sort Actions ─── */

      setSearchQuery: (query) => set({ searchQuery: query }),

      setSelectedCategory: (categoryId) => set({ selectedCategory: categoryId }),

      setSortBy: (sortBy) => set({ sortBy }),

      /**
       * Reset all filters to their defaults.
       */
      resetFilters: () =>
        set({
          searchQuery: '',
          selectedCategory: 'all',
          sortBy: SORT_OPTIONS.DEFAULT,
        }),

      /* ─── Computed — Filtered Products ─── */

      /**
       * Get products filtered by category and search query, then sorted.
       * Searches across all three languages (fr, ar, en).
       */
      getFilteredProducts: () => {
        const { searchQuery, selectedCategory, sortBy } = get();
        let filtered = [...products];

        // 1. Filter by category
        if (selectedCategory && selectedCategory !== 'all') {
          filtered = filtered.filter((p) => p.category === selectedCategory);
        }

        // 2. Filter by search query (trilingual)
        if (searchQuery && searchQuery.trim()) {
          const q = searchQuery.toLowerCase().trim();
          filtered = filtered.filter((p) => {
            const nameMatch =
              p.name.fr.toLowerCase().includes(q) ||
              p.name.ar.includes(q) ||
              p.name.en.toLowerCase().includes(q);
            const subtitleMatch =
              p.subtitle.fr.toLowerCase().includes(q) ||
              p.subtitle.ar.includes(q) ||
              p.subtitle.en.toLowerCase().includes(q);
            const descMatch =
              p.description.fr.toLowerCase().includes(q) ||
              p.description.en.toLowerCase().includes(q);
            const categoryMatch = p.category.toLowerCase().includes(q);

            return nameMatch || subtitleMatch || descMatch || categoryMatch;
          });
        }

        // 3. Sort
        switch (sortBy) {
          case SORT_OPTIONS.PRICE_ASC:
            filtered.sort((a, b) => a.price - b.price);
            break;
          case SORT_OPTIONS.PRICE_DESC:
            filtered.sort((a, b) => b.price - a.price);
            break;
          case SORT_OPTIONS.RATING:
            filtered.sort((a, b) => b.rating - a.rating);
            break;
          case SORT_OPTIONS.NAME_AZ:
            filtered.sort((a, b) => a.name.fr.localeCompare(b.name.fr));
            break;
          case SORT_OPTIONS.NEWEST:
            filtered.sort((a, b) => b.id - a.id);
            break;
          case SORT_OPTIONS.DEFAULT:
          default:
            // Default: best-sellers first (by reviewCount), bundles promoted
            filtered.sort((a, b) => {
              if (a.category === 'bundle' && b.category !== 'bundle') return -1;
              if (b.category === 'bundle' && a.category !== 'bundle') return 1;
              return b.reviewCount - a.reviewCount;
            });
            break;
        }

        return filtered;
      },

      /**
       * Get a single product by ID.
       */
      getProductById: (id) => {
        return products.find((p) => p.id === id) || null;
      },

      /**
       * Get a single product by slug.
       */
      getProductBySlug: (slug) => {
        return products.find((p) => p.slug === slug) || null;
      },

      /* ─── Reviews ─── */

      /**
       * Get all reviews for a product (default + user-submitted).
       */
      getReviewsByProductId: (productId) => {
        const defaults = defaultReviews.filter((r) => r.productId === productId);
        const userAdded = get().userReviews.filter((r) => r.productId === productId);
        return [...defaults, ...userAdded].sort(
          (a, b) => new Date(b.date) - new Date(a.date)
        );
      },

      /**
       * Get the total review count for a product.
       */
      getReviewCount: (productId) => {
        return get().getReviewsByProductId(productId).length;
      },

      /**
       * Calculate the average rating for a product.
       */
      getAverageRating: (productId) => {
        const allReviews = get().getReviewsByProductId(productId);
        if (allReviews.length === 0) return 0;
        const sum = allReviews.reduce((acc, r) => acc + r.rating, 0);
        return Math.round((sum / allReviews.length) * 10) / 10;
      },

      /**
       * Add a new user review.
       *
       * @param {{
       *   productId: number,
       *   name: string,
       *   location?: { fr: string, ar?: string },
       *   rating: number,
       *   comment: { fr: string, ar?: string, en?: string }
       * }} reviewData
       */
      addReview: (reviewData) => {
        if (!reviewData.productId || !reviewData.rating || !reviewData.comment) {
          console.warn('Review requires productId, rating, and comment.');
          return null;
        }

        const review = {
          id: generateReviewId(),
          productId: reviewData.productId,
          name: reviewData.name || 'Client(e) vérifié(e)',
          location: reviewData.location || { fr: '' },
          rating: Math.min(5, Math.max(1, reviewData.rating)),
          date: new Date().toISOString().split('T')[0],
          verified: false,
          comment: {
            fr: reviewData.comment.fr || reviewData.comment || '',
            ar: reviewData.comment.ar || '',
            en: reviewData.comment.en || '',
          },
        };

        set((state) => ({
          userReviews: [...state.userReviews, review],
        }));

        return review;
      },

      /**
       * Remove a user-submitted review.
       * (Only user reviews can be removed, not default ones.)
       */
      removeReview: (reviewId) => {
        set((state) => ({
          userReviews: state.userReviews.filter((r) => r.id !== reviewId),
        }));
      },

      /**
       * Get featured / highlighted reviews across all products.
       */
      getFeaturedReviews: (limit = 6) => {
        const allReviews = [...defaultReviews, ...get().userReviews];
        return allReviews
          .filter((r) => r.verified && r.rating >= 4)
          .sort((a, b) => new Date(b.date) - new Date(a.date))
          .slice(0, limit);
      },
    }),
    {
      name: 'lovina-products',
      version: 1,
      // Only persist user-generated data, not the static catalogue
      partialize: (state) => ({
        userReviews: state.userReviews,
      }),
    }
  )
);
