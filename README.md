# 🛍️ LovinaBeauty — E-Commerce Platform

Plateforme e-commerce pour la marque **Lovina Skin** — Skincare anti-acné naturel algérien.

## ✨ Fonctionnalités

- 🏠 Page d'accueil premium avec hero banner et animations
- 🛒 Catalogue produits avec filtres, recherche et tri
- 📦 Panier avec codes promo et livraison gratuite
- 💳 Checkout : COD, CIB/Dahabia, BaridiMob
- 🚚 Livraison 58 wilayas (tarifs par zone)
- 👤 Espace client (commandes, wishlist, profil)
- ⚙️ Dashboard admin (stats, commandes, produits)
- 📝 Blog conseils beauté
- 🌐 Trilingue : Français / العربية / English
- 📱 100% responsive (mobile-first)

## 🛠️ Stack Technique

- **React 19** + Vite
- **Zustand** (state management avec localStorage)
- **React Router** (navigation)
- **Framer Motion** (animations)
- **react-i18next** (internationalisation)
- **Lucide React** (icônes)
- **Vanilla CSS** (design system custom)

## 🚀 Installation

```bash
# Cloner le repo
git clone https://github.com/VOTRE_USERNAME/lovina-beauty.git
cd lovina-beauty

# Installer les dépendances
npm install

# Lancer en développement
npm run dev

# Build production
npm run build
```

## 🎨 Design

- **Palette** : Terracotta (#A33E1A), Chocolat (#663C29), Beige (#F5F1EA)
- **Typographie** : Tenor Sans (titres), Inter (corps), Montserrat (accents)
- **Style** : Premium, earth tones, animations fluides

## 📁 Structure

```
src/
├── components/
│   ├── cart/        # CartDrawer
│   ├── layout/      # Navbar, Footer, AnnouncementBar, MobileMenu
│   ├── product/     # ProductCard
│   └── ui/          # LanguageSwitcher
├── data/            # products, wilayas, reviews, blog
├── i18n/            # fr.json, ar.json, en.json
├── pages/           # HomePage, ShopPage, ProductPage, etc.
├── store/           # Zustand stores (cart, auth, order, product)
└── utils/           # formatPrice, validation
```

## 📄 License

© 2026 Lovina Beauty SARL. Tous droits réservés.
