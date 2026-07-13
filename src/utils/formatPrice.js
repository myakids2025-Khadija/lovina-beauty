/**
 * Format price in Algerian Dinar
 * @param {number} price - Price in DA
 * @returns {string} Formatted price string
 */
export const formatPrice = (price) => {
  if (price == null || isNaN(price)) return '0 DA';
  return new Intl.NumberFormat('fr-DZ').format(price) + ' DA';
};

export default formatPrice;
