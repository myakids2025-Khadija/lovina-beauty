/**
 * LovinaBeauty — Product Catalogue
 * All prices in Algerian Dinar (DA)
 */

export const products = [
  {
    id: 1,
    slug: 'savon-naturel-anti-acne',
    name: { fr: 'Savon Naturel Anti-Acné', ar: 'صابون طبيعي مضاد لحب الشباب', en: 'Natural Anti-Acne Soap' },
    subtitle: { fr: 'Lait de Chèvre & Avoine', ar: 'حليب الماعز والشوفان', en: 'Goat Milk & Oats' },
    price: 1600,
    oldPrice: null,
    category: 'cleanser',
    images: ['/images/savon-1.jpg', '/images/savon-2.jpg'],
    rating: 4.8,
    reviewCount: 234,
    inStock: true,
    badge: { fr: 'Best-seller', ar: 'الأكثر مبيعاً', en: 'Best-seller' },
    description: {
      fr: 'Notre savon anti-acné combine la douceur du lait de chèvre avec les propriétés apaisantes de l\'avoine pour nettoyer votre peau en profondeur sans l\'agresser. Formulé spécialement pour les peaux acnéiques et sensibles.',
      ar: 'صابوننا المضاد لحب الشباب يجمع بين نعومة حليب الماعز وخصائص الشوفان المهدئة لتنظيف بشرتك بعمق دون إيذائها.',
      en: 'Our anti-acne soap combines the gentleness of goat milk with the soothing properties of oats to deeply cleanse your skin without irritation.'
    },
    ingredients: {
      fr: 'Lait de chèvre frais, Flocons d\'avoine colloïdale, Huile d\'olive vierge, Beurre de karité, Huile de coco, Miel naturel, Vitamine E',
      ar: 'حليب الماعز الطازج، رقائق الشوفان، زيت الزيتون البكر، زبدة الشيا، زيت جوز الهند، عسل طبيعي، فيتامين E',
      en: 'Fresh goat milk, Colloidal oatmeal, Virgin olive oil, Shea butter, Coconut oil, Natural honey, Vitamin E'
    },
    howToUse: {
      fr: 'Mouillez le visage. Faites mousser le savon entre vos mains. Appliquez la mousse en mouvements circulaires. Rincez à l\'eau tiède. Utilisez matin et soir.',
      ar: 'بللي الوجه. أرغي الصابون بين يديك. ضعي الرغوة بحركات دائرية. اشطفي بالماء الفاتر. يستخدم صباحاً ومساءً.',
      en: 'Wet your face. Lather the soap between your hands. Apply the foam in circular motions. Rinse with lukewarm water. Use morning and evening.'
    }
  },
  {
    id: 2,
    slug: 'serum-vitamine-c',
    name: { fr: 'Sérum Illuminateur Vitamine C', ar: 'سيروم فيتامين سي المضيء', en: 'Vitamin C Brightening Serum' },
    subtitle: { fr: 'Éclat & Anti-taches', ar: 'إشراق ومضاد للبقع', en: 'Glow & Anti-spots' },
    price: 2200,
    oldPrice: null,
    category: 'serum',
    images: ['/images/serum-1.jpg', '/images/serum-2.jpg'],
    rating: 4.9,
    reviewCount: 189,
    inStock: true,
    badge: { fr: 'Nouveau', ar: 'جديد', en: 'New' },
    description: {
      fr: 'Ce sérum concentré en Vitamine C pure illumine votre teint, réduit les taches et les cicatrices d\'acné, et protège votre peau des radicaux libres. Texture légère et absorption rapide.',
      ar: 'هذا السيروم المركز بفيتامين C النقي يضيء بشرتك، يقلل البقع وآثار حب الشباب، ويحمي بشرتك من الجذور الحرة.',
      en: 'This concentrated pure Vitamin C serum brightens your complexion, reduces spots and acne scars, and protects your skin from free radicals.'
    },
    ingredients: {
      fr: 'Vitamine C (acide L-ascorbique) 15%, Acide hyaluronique, Niacinamide, Extrait d\'aloe vera, Vitamine E, Acide férulique',
      ar: 'فيتامين C (حمض الأسكوربيك) 15%، حمض الهيالورونيك، نياسيناميد، خلاصة الصبار، فيتامين E، حمض الفيروليك',
      en: 'Vitamin C (L-ascorbic acid) 15%, Hyaluronic acid, Niacinamide, Aloe vera extract, Vitamin E, Ferulic acid'
    },
    howToUse: {
      fr: 'Appliquez 3-4 gouttes sur le visage propre. Tapotez délicatement jusqu\'à absorption. Utilisez le matin avant la crème hydratante et la protection solaire.',
      ar: 'ضعي 3-4 قطرات على الوجه النظيف. ربّتي بلطف حتى الامتصاص. يستخدم صباحاً قبل الكريم المرطب وواقي الشمس.',
      en: 'Apply 3-4 drops on clean face. Gently pat until absorbed. Use in the morning before moisturizer and sunscreen.'
    }
  },
  {
    id: 3,
    slug: 'creme-hydratante',
    name: { fr: 'Crème Hydratation Intense', ar: 'كريم الترطيب المكثف', en: 'Intense Hydration Cream' },
    subtitle: { fr: 'Acide Hyaluronique', ar: 'حمض الهيالورونيك', en: 'Hyaluronic Acid' },
    price: 2500,
    oldPrice: null,
    category: 'moisturizer',
    images: ['/images/creme-1.jpg', '/images/creme-2.jpg'],
    rating: 4.7,
    reviewCount: 156,
    inStock: true,
    badge: null,
    description: {
      fr: 'Notre crème hydratante à l\'acide hyaluronique offre une hydratation intense pendant 24h. Elle repulpe la peau, lisse les ridules et crée une barrière protectrice contre les agressions extérieures.',
      ar: 'كريمنا المرطب بحمض الهيالورونيك يوفر ترطيباً مكثفاً لمدة 24 ساعة. ينفخ البشرة، يملس الخطوط الدقيقة ويخلق حاجزاً واقياً ضد العوامل الخارجية.',
      en: 'Our hyaluronic acid moisturizing cream provides intense 24h hydration. It plumps the skin, smooths fine lines and creates a protective barrier against external aggressors.'
    },
    ingredients: {
      fr: 'Acide hyaluronique (3 poids moléculaires), Beurre de karité, Squalane, Céramides, Panthénol (B5), Allantoïne, Extrait de camomille',
      ar: 'حمض الهيالورونيك (3 أوزان جزيئية)، زبدة الشيا، سكوالان، سيراميدات، بانثينول (B5)، ألانتوين، خلاصة البابونج',
      en: 'Hyaluronic acid (3 molecular weights), Shea butter, Squalane, Ceramides, Panthenol (B5), Allantoin, Chamomile extract'
    },
    howToUse: {
      fr: 'Appliquez une noisette sur le visage et le cou après le sérum. Massez en mouvements ascendants. Utilisez matin et soir.',
      ar: 'ضعي كمية بحجم حبة البندق على الوجه والرقبة بعد السيروم. دلكي بحركات صعودية. يستخدم صباحاً ومساءً.',
      en: 'Apply a pea-sized amount on face and neck after serum. Massage in upward motions. Use morning and evening.'
    }
  },
  {
    id: 4,
    slug: 'routine-complete',
    name: { fr: 'La Routine Complète', ar: 'الروتين الكامل', en: 'The Complete Routine' },
    subtitle: { fr: 'Savon + Sérum + Crème', ar: 'صابون + سيروم + كريم', en: 'Soap + Serum + Cream' },
    price: 4900,
    oldPrice: 6300,
    category: 'bundle',
    images: ['/images/routine-1.jpg', '/images/routine-2.jpg'],
    rating: 4.9,
    reviewCount: 312,
    inStock: true,
    badge: { fr: 'Promo -22%', ar: 'خصم 22%', en: '22% OFF' },
    description: {
      fr: 'Le pack complet pour une routine anti-acné efficace. Inclut le Savon au Lait de Chèvre, le Sérum Vitamine C et la Crème Hydratante. Économisez 1 400 DA par rapport à l\'achat séparé.',
      ar: 'العبوة الكاملة لروتين فعال مضاد لحب الشباب. يتضمن صابون حليب الماعز، سيروم فيتامين C والكريم المرطب. وفّري 1,400 د.ج مقارنة بالشراء المنفصل.',
      en: 'The complete pack for an effective anti-acne routine. Includes the Goat Milk Soap, Vitamin C Serum and Moisturizing Cream. Save 1,400 DA compared to buying separately.'
    },
    ingredients: {
      fr: 'Voir chaque produit individuellement pour la liste complète des ingrédients.',
      ar: 'انظري كل منتج على حدة للاطلاع على قائمة المكونات الكاملة.',
      en: 'See each product individually for the complete ingredients list.'
    },
    howToUse: {
      fr: '1. Nettoyez avec le Savon Anti-Acné\n2. Appliquez le Sérum Vitamine C\n3. Terminez avec la Crème Hydratante\nMatin et soir pour des résultats optimaux.',
      ar: '1. نظفي بصابون مضاد لحب الشباب\n2. ضعي سيروم فيتامين C\n3. أنهي بالكريم المرطب\nصباحاً ومساءً للحصول على أفضل النتائج.',
      en: '1. Cleanse with the Anti-Acne Soap\n2. Apply the Vitamin C Serum\n3. Finish with the Moisturizing Cream\nMorning and evening for optimal results.'
    }
  }
];

export const categories = [
  { id: 'all', name: { fr: 'Tous les produits', ar: 'جميع المنتجات', en: 'All Products' } },
  { id: 'cleanser', name: { fr: 'Nettoyants', ar: 'منظفات', en: 'Cleansers' } },
  { id: 'serum', name: { fr: 'Sérums', ar: 'سيرومات', en: 'Serums' } },
  { id: 'moisturizer', name: { fr: 'Crèmes', ar: 'كريمات', en: 'Moisturizers' } },
  { id: 'bundle', name: { fr: 'Packs', ar: 'عروض', en: 'Bundles' } },
];

/**
 * Helper to find a product by slug
 */
export const getProductBySlug = (slug) => products.find((p) => p.slug === slug);

/**
 * Helper to find a product by id
 */
export const getProductById = (id) => products.find((p) => p.id === id);

/**
 * Helper to filter products by category
 */
export const getProductsByCategory = (categoryId) =>
  categoryId === 'all' ? products : products.filter((p) => p.category === categoryId);

/**
 * Get related products (same category, excluding current)
 */
export const getRelatedProducts = (productId, limit = 3) => {
  const product = getProductById(productId);
  if (!product) return [];

  const related = products.filter(
    (p) => p.id !== productId && (p.category === product.category || p.category === 'bundle')
  );

  return related.slice(0, limit);
};
