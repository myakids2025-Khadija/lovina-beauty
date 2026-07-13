import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Heart, Star, ShoppingBag } from 'lucide-react';
import { motion } from 'framer-motion';
import { useCartStore } from '../../store/cartStore';
import { useAuthStore } from '../../store/authStore';
import { formatPrice } from '../../utils/formatPrice';
import toast from 'react-hot-toast';

const gradients = [
  'linear-gradient(135deg, #F5E6D3, #E8C4A0, #D4A574)',
  'linear-gradient(135deg, #E8D5C4, #C9A882, #B8956A)',
  'linear-gradient(135deg, #F0E0D0, #D4B896, #C2A07E)',
  'linear-gradient(135deg, #FAE8D4, #E8C9A0, #D4B088)',
];

function ProductCard({ product }) {
  const { t, i18n } = useTranslation();
  const lang = i18n.language;
  const addItem = useCartStore((state) => state.addItem);
  const toggleWishlist = useAuthStore((state) => state.toggleWishlist);
  const wishlist = useAuthStore((state) => state.wishlist);
  const isInWishlist = wishlist.includes(product.id);

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addItem(product, 1);
    toast.success(t('product.addToCart'));
  };

  const handleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product.id);
  };

  const renderStars = (rating) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <Star
          key={i}
          size={14}
          fill={i <= Math.round(rating) ? 'currentColor' : 'none'}
          stroke="currentColor"
        />
      );
    }
    return stars;
  };

  const gradientBg = gradients[product.id % gradients.length];
  const productName = product.name[lang] || product.name.fr;
  const productSubtitle = product.subtitle[lang] || product.subtitle.fr;
  const badgeText = product.badge ? (product.badge[lang] || product.badge.fr) : null;

  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ duration: 0.25 }}
    >
      <Link to={`/product/${product.slug}`} style={{ display: 'block' }}>
        <div className="product-card">
          {badgeText && (
            <div className="product-card__badge">
              <span className={`badge ${product.oldPrice ? 'badge--sale' : 'badge--new'}`}>
                {badgeText}
              </span>
            </div>
          )}

          <button
            className={`product-card__wishlist ${isInWishlist ? 'product-card__wishlist--active' : ''}`}
            onClick={handleWishlist}
            aria-label="Wishlist"
          >
            <Heart size={18} fill={isInWishlist ? 'currentColor' : 'none'} />
          </button>

          <div className="product-card__image">
            <div
              style={{
                width: '100%',
                height: '100%',
                background: gradientBg,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '3rem',
              }}
            >
              🧴
            </div>
            <div className="product-card__quick-add">
              <button
                className="btn btn--primary btn--full btn--sm"
                onClick={handleAddToCart}
              >
                <ShoppingBag size={16} />
                {t('product.addToCart')}
              </button>
            </div>
          </div>

          <div className="product-card__body">
            <div className="product-card__category">
              {product.category}
            </div>
            <h3 className="product-card__name">{productName}</h3>
            <p className="product-card__subtitle">{productSubtitle}</p>
            <div className="product-card__footer">
              <div className="price">
                <span className="price__current">{formatPrice(product.price)}</span>
                {product.oldPrice && (
                  <span className="price__old">{formatPrice(product.oldPrice)}</span>
                )}
              </div>
              <div className="product-card__rating">
                <div className="stars">
                  {renderStars(product.rating)}
                </div>
                <span>({product.reviewCount})</span>
              </div>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

export default ProductCard;
