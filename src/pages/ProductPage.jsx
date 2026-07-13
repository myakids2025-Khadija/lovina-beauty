import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Minus, Plus, ShoppingBag, Zap, Star } from 'lucide-react';
import { getProductBySlug, getRelatedProducts } from '../data/products';
import { getReviewsByProductId } from '../data/reviews';
import { useCartStore } from '../store/cartStore';
import { formatPrice } from '../utils/formatPrice';
import ProductCard from '../components/product/ProductCard';
import toast from 'react-hot-toast';

const gradients = [
  'linear-gradient(135deg, #F5E6D3, #E8C4A0, #D4A574)',
  'linear-gradient(135deg, #E8D5C4, #C9A882, #B8956A)',
  'linear-gradient(135deg, #F0E0D0, #D4B896, #C2A07E)',
  'linear-gradient(135deg, #FAE8D4, #E8C9A0, #D4B088)',
];

function ProductPage() {
  const { slug } = useParams();
  const { t, i18n } = useTranslation();
  const lang = i18n.language;
  const addItem = useCartStore((state) => state.addItem);

  const product = getProductBySlug(slug);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('description');
  const [activeImage, setActiveImage] = useState(0);

  if (!product) {
    return (
      <div className="empty-state" style={{ minHeight: '60vh' }}>
        <h2 className="empty-state__title">Product not found</h2>
        <Link to="/shop" className="btn btn--primary">{t('nav.shop')}</Link>
      </div>
    );
  }

  const productReviews = getReviewsByProductId(product.id);
  const relatedProducts = getRelatedProducts(product.id, 3);
  const productName = product.name[lang] || product.name.fr;
  const productSubtitle = product.subtitle[lang] || product.subtitle.fr;

  const handleAddToCart = () => {
    addItem(product, quantity);
    toast.success(t('product.addToCart'));
  };

  const handleBuyNow = () => {
    addItem(product, quantity);
    window.location.href = '/checkout';
  };

  const renderStars = (rating) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <Star
          key={i}
          size={16}
          fill={i <= Math.round(rating) ? 'currentColor' : 'none'}
          stroke="currentColor"
        />
      );
    }
    return stars;
  };

  const gradientBg = gradients[product.id % gradients.length];
  const discount = product.oldPrice
    ? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)
    : null;

  const tabs = [
    { id: 'description', label: t('product.description') },
    { id: 'ingredients', label: t('product.ingredients') },
    { id: 'howToUse', label: t('product.howToUse') },
    { id: 'reviews', label: `${t('product.reviews')} (${productReviews.length})` },
  ];

  const getTabContent = () => {
    switch (activeTab) {
      case 'description':
        return <p>{product.description[lang] || product.description.fr}</p>;
      case 'ingredients':
        return <p>{product.ingredients[lang] || product.ingredients.fr}</p>;
      case 'howToUse':
        return <p style={{ whiteSpace: 'pre-line' }}>{product.howToUse[lang] || product.howToUse.fr}</p>;
      case 'reviews':
        return (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
            {productReviews.length === 0 ? (
              <p style={{ color: 'var(--color-text-light)' }}>No reviews yet</p>
            ) : (
              productReviews.map((review) => (
                <div key={review.id} style={{ borderBottom: '1px solid var(--color-border-light)', paddingBottom: 'var(--space-4)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)', marginBottom: 'var(--space-2)' }}>
                    <strong>{review.name}</strong>
                    <span style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-light)' }}>
                      {review.location[lang] || review.location.fr}
                    </span>
                    {review.verified && (
                      <span className="badge badge--success">✓</span>
                    )}
                  </div>
                  <div className="stars" style={{ marginBottom: 'var(--space-2)' }}>
                    {renderStars(review.rating)}
                  </div>
                  <p style={{ color: 'var(--color-text-light)', lineHeight: 1.7 }}>
                    {review.comment[lang] || review.comment.fr}
                  </p>
                </div>
              ))
            )}
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div>
      {/* Product Section */}
      <div className="product-page">
        {/* Gallery */}
        <motion.div
          className="product-gallery"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="product-gallery__main">
            <div
              style={{
                width: '100%',
                height: '100%',
                background: gradientBg,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '6rem',
              }}
            >
              🧴
            </div>
          </div>
          <div className="product-gallery__thumbs">
            {product.images.map((_, index) => (
              <button
                key={index}
                className={`product-gallery__thumb ${activeImage === index ? 'product-gallery__thumb--active' : ''}`}
                onClick={() => setActiveImage(index)}
              >
                <div
                  style={{
                    width: '100%',
                    height: '100%',
                    background: gradientBg,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '1.5rem',
                  }}
                >
                  🧴
                </div>
              </button>
            ))}
          </div>
        </motion.div>

        {/* Product Info */}
        <motion.div
          className="product-info"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <div>
            <span style={{
              fontFamily: 'var(--font-accent)',
              fontSize: 'var(--text-xs)',
              fontWeight: 600,
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
              color: 'var(--color-primary)',
            }}>
              {product.category}
            </span>
            <h1 style={{ marginTop: 'var(--space-2)' }}>{productName}</h1>
            <p style={{ color: 'var(--color-text-light)', fontSize: 'var(--text-lg)' }}>
              {productSubtitle}
            </p>
          </div>

          {/* Rating */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
            <div className="stars">{renderStars(product.rating)}</div>
            <span style={{ fontWeight: 600 }}>{product.rating}</span>
            <span style={{ color: 'var(--color-text-light)', fontSize: 'var(--text-sm)' }}>
              ({product.reviewCount} {t('product.reviews').toLowerCase()})
            </span>
          </div>

          {/* Price */}
          <div className="price" style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
            <span className="price__current" style={{ fontSize: 'var(--text-3xl)' }}>
              {formatPrice(product.price)}
            </span>
            {product.oldPrice && (
              <>
                <span className="price__old" style={{ fontSize: 'var(--text-lg)' }}>
                  {formatPrice(product.oldPrice)}
                </span>
                <span className="price__discount">-{discount}%</span>
              </>
            )}
          </div>

          {/* Stock Status */}
          <div>
            {product.inStock ? (
              <span style={{ color: 'var(--color-success)', fontWeight: 600, fontSize: 'var(--text-sm)' }}>
                ● {t('product.inStock')}
              </span>
            ) : (
              <span style={{ color: 'var(--color-error)', fontWeight: 600, fontSize: 'var(--text-sm)' }}>
                ● {t('product.outOfStock')}
              </span>
            )}
          </div>

          <hr className="divider" />

          {/* Quantity + Add to Cart */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-4)', flexWrap: 'wrap' }}>
            <div>
              <label style={{ fontSize: 'var(--text-sm)', fontWeight: 500, display: 'block', marginBottom: 'var(--space-2)' }}>
                {t('product.quantity')}
              </label>
              <div className="qty">
                <button
                  className="qty__btn"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                >
                  <Minus size={16} />
                </button>
                <span className="qty__value">{quantity}</span>
                <button
                  className="qty__btn"
                  onClick={() => setQuantity(quantity + 1)}
                >
                  <Plus size={16} />
                </button>
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', gap: 'var(--space-4)', flexWrap: 'wrap' }}>
            <button
              className="btn btn--primary btn--lg"
              onClick={handleAddToCart}
              disabled={!product.inStock}
              style={{ flex: 1 }}
            >
              <ShoppingBag size={20} />
              {t('product.addToCart')}
            </button>
            <button
              className="btn btn--dark btn--lg"
              onClick={handleBuyNow}
              disabled={!product.inStock}
              style={{ flex: 1 }}
            >
              <Zap size={20} />
              {t('product.buyNow')}
            </button>
          </div>

          <hr className="divider" />

          {/* Tabs */}
          <div className="product-info__tabs">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                className={`product-info__tab ${activeTab === tab.id ? 'product-info__tab--active' : ''}`}
                onClick={() => setActiveTab(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>
          <div className="product-info__tab-content">
            {getTabContent()}
          </div>
        </motion.div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="section section--warm">
          <div className="container">
            <div className="section__header">
              <h2 className="section__title">{t('sections.relatedProducts')}</h2>
            </div>
            <div className="grid grid--3">
              {relatedProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}

export default ProductPage;
