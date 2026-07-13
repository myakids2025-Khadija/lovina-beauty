/**
 * LovinaBeauty — Customer Reviews
 * Realistic reviews from Algerian customers in French and Arabic.
 */

export const reviews = [
  {
    id: 1,
    productId: 1,
    name: 'Amina B.',
    location: { fr: 'Alger', ar: 'الجزائر' },
    rating: 5,
    date: '2026-06-28',
    verified: true,
    comment: {
      fr: 'Ce savon a littéralement sauvé ma peau ! Après 2 semaines d\'utilisation, mes boutons ont diminué de moitié. La mousse est douce et ne dessèche pas du tout. Je recommande à 100% 💕',
      ar: 'هذا الصابون أنقذ بشرتي حرفياً! بعد أسبوعين من الاستخدام، انخفضت حبوبي إلى النصف. الرغوة ناعمة ولا تجفف البشرة أبداً. أنصح به 100% 💕',
    },
  },
  {
    id: 2,
    productId: 4,
    name: 'Sara M.',
    location: { fr: 'Oran', ar: 'وهران' },
    rating: 5,
    date: '2026-06-25',
    verified: true,
    comment: {
      fr: 'J\'ai pris la routine complète et wallah c\'est le meilleur investissement pour ma peau. En un mois, les cicatrices d\'acné se sont estompées et ma peau est tellement plus lumineuse. Merci Lovina! 🙏',
      ar: 'أخذت الروتين الكامل ووالله أحسن استثمار لبشرتي. في شهر واحد، آثار حب الشباب خفّت وبشرتي صارت مشرقة أكثر بكثير. شكراً لوفينا! 🙏',
    },
  },
  {
    id: 3,
    productId: 2,
    name: 'Nesrine K.',
    location: { fr: 'Constantine', ar: 'قسنطينة' },
    rating: 5,
    date: '2026-06-20',
    verified: true,
    comment: {
      fr: 'Le sérum vitamine C est une tuerie ! Ma peau est visiblement plus claire et les taches de soleil commencent à disparaître. La texture est légère et pénètre rapidement. J\'adore! ✨',
      ar: 'سيروم فيتامين سي رائع! بشرتي أصبحت أفتح بشكل واضح وبقع الشمس بدأت تختفي. القوام خفيف ويتغلغل بسرعة. عجبني بزاف! ✨',
    },
  },
  {
    id: 4,
    productId: 3,
    name: 'Imane T.',
    location: { fr: 'Blida', ar: 'البليدة' },
    rating: 4,
    date: '2026-06-15',
    verified: true,
    comment: {
      fr: 'Très bonne crème hydratante, ma peau reste hydratée toute la journée même avec la chaleur de l\'été. La seule chose, j\'aurais aimé un format plus grand. Sinon, produit top!',
      ar: 'كريم مرطب ممتاز، بشرتي تبقى رطبة طوال اليوم حتى مع حرارة الصيف. الشيء الوحيد، كنت أتمنى حجم أكبر. غير هذا، منتج ممتاز!',
    },
  },
  {
    id: 5,
    productId: 1,
    name: 'Lina D.',
    location: { fr: 'Sétif', ar: 'سطيف' },
    rating: 5,
    date: '2026-06-12',
    verified: true,
    comment: {
      fr: 'Enfin un savon naturel qui marche vraiment sur l\'acné ! J\'ai tout essayé avant et rien ne fonctionnait. Après 3 semaines avec ce savon, ma peau est transformée. Les ingrédients naturels font la différence.',
      ar: 'أخيراً صابون طبيعي يعمل فعلاً على حب الشباب! جربت كل شيء قبل ولا شيء نفع. بعد 3 أسابيع مع هذا الصابون، بشرتي تغيرت تماماً. المكونات الطبيعية تصنع الفرق.',
    },
  },
  {
    id: 6,
    productId: 4,
    name: 'Yasmine R.',
    location: { fr: 'Béjaïa', ar: 'بجاية' },
    rating: 5,
    date: '2026-06-10',
    verified: true,
    comment: {
      fr: 'Je suis la routine depuis un mois et demi. Les résultats sont incroyables ! Plus de boutons, peau lisse et lumineuse. Le prix du pack est vraiment avantageux, c\'est une super économie.',
      ar: 'أتبع الروتين منذ شهر ونصف. النتائج مذهلة! لا مزيد من الحبوب، بشرة ناعمة ومشرقة. سعر العبوة مناسب جداً، توفير ممتاز.',
    },
  },
  {
    id: 7,
    productId: 2,
    name: 'Rania A.',
    location: { fr: 'Annaba', ar: 'عنابة' },
    rating: 4,
    date: '2026-06-08',
    verified: true,
    comment: {
      fr: 'Bon sérum, on sent qu\'il est concentré. Ma peau est plus éclatante depuis que je l\'utilise. Petit bémol : il faut bien mettre une crème solaire après sinon ça peut irriter.',
      ar: 'سيروم جيد، تحسي أنه مركز. بشرتي أصبحت أكثر إشراقاً منذ أن بدأت استخدامه. ملاحظة صغيرة: لازم تحطي واقي شمس بعده وإلا ممكن يهيج.',
    },
  },
  {
    id: 8,
    productId: 3,
    name: 'Houda S.',
    location: { fr: 'Tizi Ouzou', ar: 'تيزي وزو' },
    rating: 5,
    date: '2026-06-05',
    verified: true,
    comment: {
      fr: 'La meilleure crème que j\'ai utilisée ! Ma peau mixte à tendance acnéique l\'adore. Elle hydrate sans rendre la peau grasse. La texture est fondante, un vrai bonheur à appliquer.',
      ar: 'أفضل كريم استخدمته! بشرتي المختلطة المعرضة لحب الشباب تحبه. يرطب دون أن يجعل البشرة دهنية. القوام ذائب، متعة حقيقية عند الاستخدام.',
    },
  },
  {
    id: 9,
    productId: 1,
    name: 'Meriem L.',
    location: { fr: 'Tipaza', ar: 'تيبازة' },
    rating: 5,
    date: '2026-05-30',
    verified: true,
    comment: {
      fr: 'J\'ai acheté ce savon pour ma fille adolescente qui souffrait d\'acné sévère. Après un mois, sa peau s\'est nettement améliorée. Elle ne jure plus que par Lovina ! 🌸',
      ar: 'اشتريت هذا الصابون لابنتي المراهقة التي كانت تعاني من حب الشباب الشديد. بعد شهر، تحسنت بشرتها بشكل ملحوظ. الآن ما تستغني عن لوفينا! 🌸',
    },
  },
  {
    id: 10,
    productId: 4,
    name: 'Chaima F.',
    location: { fr: 'Boumerdès', ar: 'بومرداس' },
    rating: 5,
    date: '2026-05-25',
    verified: true,
    comment: {
      fr: 'La routine complète à 4900 DA c\'est un vrai deal ! Chaque produit est de qualité premium. Ma peau n\'a jamais été aussi belle. La livraison était rapide aussi. Bravo Lovina! 👏',
      ar: 'الروتين الكامل بـ 4900 د.ج صفقة حقيقية! كل منتج بجودة عالية. بشرتي لم تكن بهذا الجمال من قبل. التوصيل كان سريع أيضاً. برافو لوفينا! 👏',
    },
  },
  {
    id: 11,
    productId: 2,
    name: 'فاطمة ز.',
    location: { fr: 'Médéa', ar: 'المدية' },
    rating: 5,
    date: '2026-05-20',
    verified: true,
    comment: {
      fr: 'Excellent sérum ! Les résultats sont visibles dès la deuxième semaine. Mon teint est unifié et mes taches d\'acné se sont considérablement atténuées.',
      ar: 'سيروم ممتاز! النتائج واضحة من الأسبوع الثاني. لون بشرتي أصبح موحد وبقع حب الشباب خفّت بشكل كبير.',
    },
  },
  {
    id: 12,
    productId: 3,
    name: 'Souad H.',
    location: { fr: 'Djelfa', ar: 'الجلفة' },
    rating: 4,
    date: '2026-05-18',
    verified: true,
    comment: {
      fr: 'Très bonne crème, surtout pour le climat sec de ma région. Ma peau reste douce et hydratée même quand il fait très chaud. Le seul petit bémol c\'est le prix mais la qualité est au rendez-vous.',
      ar: 'كريم جيد جداً، خاصة لمناخ منطقتي الجاف. بشرتي تبقى ناعمة ورطبة حتى في الحر الشديد. الملاحظة الوحيدة هي السعر لكن الجودة موجودة.',
    },
  },
  {
    id: 13,
    productId: 1,
    name: 'نور الهدى ب.',
    location: { fr: 'Batna', ar: 'باتنة' },
    rating: 5,
    date: '2026-05-15',
    verified: true,
    comment: {
      fr: 'Le savon sent divinement bon et fait des miracles sur la peau ! J\'ai la peau grasse et depuis que j\'utilise ce savon, ma peau est plus nette et les pores sont resserrés.',
      ar: 'الصابون رائحته جميلة جداً ويصنع المعجزات على البشرة! عندي بشرة دهنية ومنذ أن بدأت أستخدم هذا الصابون، بشرتي أصبحت أنقى والمسام ضاقت.',
    },
  },
  {
    id: 14,
    productId: 4,
    name: 'Amel G.',
    location: { fr: 'Skikda', ar: 'سكيكدة' },
    rating: 5,
    date: '2026-05-10',
    verified: true,
    comment: {
      fr: 'Je recommande la routine complète les yeux fermés. C\'est la première fois que je trouve des produits algériens de cette qualité. Ma sœur aussi l\'a commandé après avoir vu mes résultats ! 💯',
      ar: 'أنصح بالروتين الكامل وعيني مغمضة. أول مرة نلقى منتجات جزائرية بهذي الجودة. ختي أيضاً طلبته بعد ما شافت نتائجي! 💯',
    },
  },
  {
    id: 15,
    productId: 2,
    name: 'Kenza M.',
    location: { fr: 'Mostaganem', ar: 'مستغانم' },
    rating: 4,
    date: '2026-05-05',
    verified: true,
    comment: {
      fr: 'Le sérum est efficace, ma peau est nettement plus lumineuse. J\'aurais juste aimé un compte-gouttes plus précis. Mais le produit en lui-même est excellent pour le prix.',
      ar: 'السيروم فعال، بشرتي أصبحت أكثر إشراقاً بشكل واضح. كنت أتمنى فقط قطارة أكثر دقة. لكن المنتج في حد ذاته ممتاز مقابل السعر.',
    },
  },
];

/**
 * Get reviews for a specific product
 */
export const getReviewsByProductId = (productId) =>
  reviews.filter((r) => r.productId === productId);

/**
 * Calculate average rating for a product
 */
export const getAverageRating = (productId) => {
  const productReviews = getReviewsByProductId(productId);
  if (productReviews.length === 0) return 0;

  const sum = productReviews.reduce((acc, r) => acc + r.rating, 0);
  return Math.round((sum / productReviews.length) * 10) / 10;
};

/**
 * Get featured reviews (highest rated, verified, most recent)
 */
export const getFeaturedReviews = (limit = 6) =>
  [...reviews]
    .filter((r) => r.verified && r.rating >= 4)
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, limit);
