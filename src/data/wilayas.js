/**
 * LovinaBeauty — Algerian Wilayas & Delivery Pricing
 *
 * Zones:
 *   A — Algiers & immediate neighbours  → stopDesk 300 DA / home 550 DA
 *   B — Northern coastal & nearby        → stopDesk 400 DA / home 700 DA
 *   C — Interior & far south             → stopDesk 600 DA / home 900 DA
 */

const ZONE_A = { stopDesk: 300, home: 550 };
const ZONE_B = { stopDesk: 400, home: 700 };
const ZONE_C = { stopDesk: 600, home: 900 };

export const wilayas = [
  { code: '01', name: { fr: 'Adrar', ar: 'أدرار' }, ...ZONE_C },
  { code: '02', name: { fr: 'Chlef', ar: 'الشلف' }, ...ZONE_B },
  { code: '03', name: { fr: 'Laghouat', ar: 'الأغواط' }, ...ZONE_C },
  { code: '04', name: { fr: 'Oum El Bouaghi', ar: 'أم البواقي' }, ...ZONE_B },
  { code: '05', name: { fr: 'Batna', ar: 'باتنة' }, ...ZONE_B },
  { code: '06', name: { fr: 'Béjaïa', ar: 'بجاية' }, ...ZONE_B },
  { code: '07', name: { fr: 'Biskra', ar: 'بسكرة' }, ...ZONE_B },
  { code: '08', name: { fr: 'Béchar', ar: 'بشار' }, ...ZONE_C },
  { code: '09', name: { fr: 'Blida', ar: 'البليدة' }, ...ZONE_A },
  { code: '10', name: { fr: 'Bouira', ar: 'البويرة' }, ...ZONE_B },
  { code: '11', name: { fr: 'Tamanrasset', ar: 'تمنراست' }, ...ZONE_C },
  { code: '12', name: { fr: 'Tébessa', ar: 'تبسة' }, ...ZONE_B },
  { code: '13', name: { fr: 'Tlemcen', ar: 'تلمسان' }, ...ZONE_B },
  { code: '14', name: { fr: 'Tiaret', ar: 'تيارت' }, ...ZONE_B },
  { code: '15', name: { fr: 'Tizi Ouzou', ar: 'تيزي وزو' }, ...ZONE_A },
  { code: '16', name: { fr: 'Alger', ar: 'الجزائر' }, ...ZONE_A },
  { code: '17', name: { fr: 'Djelfa', ar: 'الجلفة' }, ...ZONE_B },
  { code: '18', name: { fr: 'Jijel', ar: 'جيجل' }, ...ZONE_B },
  { code: '19', name: { fr: 'Sétif', ar: 'سطيف' }, ...ZONE_B },
  { code: '20', name: { fr: 'Saïda', ar: 'سعيدة' }, ...ZONE_B },
  { code: '21', name: { fr: 'Skikda', ar: 'سكيكدة' }, ...ZONE_B },
  { code: '22', name: { fr: 'Sidi Bel Abbès', ar: 'سيدي بلعباس' }, ...ZONE_B },
  { code: '23', name: { fr: 'Annaba', ar: 'عنابة' }, ...ZONE_B },
  { code: '24', name: { fr: 'Guelma', ar: 'قالمة' }, ...ZONE_B },
  { code: '25', name: { fr: 'Constantine', ar: 'قسنطينة' }, ...ZONE_B },
  { code: '26', name: { fr: 'Médéa', ar: 'المدية' }, ...ZONE_A },
  { code: '27', name: { fr: 'Mostaganem', ar: 'مستغانم' }, ...ZONE_B },
  { code: '28', name: { fr: "M'sila", ar: 'المسيلة' }, ...ZONE_B },
  { code: '29', name: { fr: 'Mascara', ar: 'معسكر' }, ...ZONE_B },
  { code: '30', name: { fr: 'Ouargla', ar: 'ورقلة' }, ...ZONE_C },
  { code: '31', name: { fr: 'Oran', ar: 'وهران' }, ...ZONE_B },
  { code: '32', name: { fr: 'El Bayadh', ar: 'البيض' }, ...ZONE_C },
  { code: '33', name: { fr: 'Illizi', ar: 'إليزي' }, ...ZONE_C },
  { code: '34', name: { fr: 'Bordj Bou Arréridj', ar: 'برج بوعريريج' }, ...ZONE_B },
  { code: '35', name: { fr: 'Boumerdès', ar: 'بومرداس' }, ...ZONE_A },
  { code: '36', name: { fr: 'El Tarf', ar: 'الطارف' }, ...ZONE_B },
  { code: '37', name: { fr: 'Tindouf', ar: 'تندوف' }, ...ZONE_C },
  { code: '38', name: { fr: 'Tissemsilt', ar: 'تيسمسيلت' }, ...ZONE_B },
  { code: '39', name: { fr: 'El Oued', ar: 'الوادي' }, ...ZONE_C },
  { code: '40', name: { fr: 'Khenchela', ar: 'خنشلة' }, ...ZONE_B },
  { code: '41', name: { fr: 'Souk Ahras', ar: 'سوق أهراس' }, ...ZONE_B },
  { code: '42', name: { fr: 'Tipaza', ar: 'تيبازة' }, ...ZONE_A },
  { code: '43', name: { fr: 'Mila', ar: 'ميلة' }, ...ZONE_B },
  { code: '44', name: { fr: 'Aïn Defla', ar: 'عين الدفلى' }, ...ZONE_B },
  { code: '45', name: { fr: 'Naâma', ar: 'النعامة' }, ...ZONE_C },
  { code: '46', name: { fr: 'Aïn Témouchent', ar: 'عين تموشنت' }, ...ZONE_B },
  { code: '47', name: { fr: 'Ghardaïa', ar: 'غرداية' }, ...ZONE_C },
  { code: '48', name: { fr: 'Relizane', ar: 'غليزان' }, ...ZONE_B },
  { code: '49', name: { fr: 'El M\'Ghair', ar: 'المغير' }, ...ZONE_C },
  { code: '50', name: { fr: 'El Meniaa', ar: 'المنيعة' }, ...ZONE_C },
  { code: '51', name: { fr: 'Ouled Djellal', ar: 'أولاد جلال' }, ...ZONE_C },
  { code: '52', name: { fr: 'Bordj Badji Mokhtar', ar: 'برج باجي مختار' }, ...ZONE_C },
  { code: '53', name: { fr: 'Béni Abbès', ar: 'بني عباس' }, ...ZONE_C },
  { code: '54', name: { fr: 'Timimoun', ar: 'تيميمون' }, ...ZONE_C },
  { code: '55', name: { fr: 'Touggourt', ar: 'تقرت' }, ...ZONE_C },
  { code: '56', name: { fr: 'Djanet', ar: 'جانت' }, ...ZONE_C },
  { code: '57', name: { fr: 'In Salah', ar: 'عين صالح' }, ...ZONE_C },
  { code: '58', name: { fr: 'In Guezzam', ar: 'عين قزام' }, ...ZONE_C },
];

/** Free shipping threshold in DA */
export const FREE_SHIPPING_THRESHOLD = 6000;

/**
 * Get a wilaya by its code
 */
export const getWilayaByCode = (code) =>
  wilayas.find((w) => w.code === code);

/**
 * Calculate delivery cost for an order
 * @param {string} wilayaCode — two-digit code
 * @param {'stopDesk'|'home'} deliveryType
 * @param {number} cartTotal — total cart value in DA
 * @returns {number} delivery cost (0 if above threshold)
 */
export const calculateDeliveryCost = (wilayaCode, deliveryType, cartTotal) => {
  if (cartTotal >= FREE_SHIPPING_THRESHOLD) return 0;

  const wilaya = getWilayaByCode(wilayaCode);
  if (!wilaya) return 0;

  return deliveryType === 'home' ? wilaya.home : wilaya.stopDesk;
};

/**
 * Search wilayas by name (French or Arabic)
 */
export const searchWilayas = (query) => {
  if (!query || query.trim().length === 0) return wilayas;

  const q = query.toLowerCase().trim();
  return wilayas.filter(
    (w) =>
      w.code.includes(q) ||
      w.name.fr.toLowerCase().includes(q) ||
      w.name.ar.includes(q)
  );
};
