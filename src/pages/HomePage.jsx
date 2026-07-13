import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Truck, Banknote, Leaf, Headphones, Star } from 'lucide-react';
import ProductCard from '../components/product/ProductCard';
import { products } from '../data/products';
import { getFeaturedReviews } from '../data/reviews';

function HomePage() {
  const { t, i18n } = useTranslation();
  const lang = i18n.language;
  const featuredReviews = getFeaturedReviews(3);

  const marqueeItems = [
    t('marquee.item1'),
    t('marquee.item2'),
    t('marquee.item3'),
    t('marquee.item4'),
    t('marquee.item5'),
  ];

  const renderStars = (rating) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <Star
          key={i}
          size={14}
          fill={i <= rating ? 'currentColor' : 'none'}
          stroke="currentColor"
        />
      );
    }
    return stars;
  };

  return (
    <div>
      {/* ===== HERO BANNER ===== */}
      <section className="hero">
        <div className="hero__bg">
          <div
            style={{
              width: '100%',
              height: '100%',
              background: 'linear-gradient(135deg, #FFF9EE 0%, #F5F1EA 30%, #E8D5C4 60%, #D4A574 100%)',
            }}
          />
        </div>
        <div className="container">
          <motion.div
            className="hero__content"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            <span className="hero__tag">LOVINA SKIN</span>
            <h1 className="hero__title">{t('hero.title')}</h1>
            <p className="hero__subtitle">{t('hero.subtitle')}</p>
            <div className="hero__actions">
              <Link to="/shop" className="btn btn--primary btn--lg">
                {t('hero.cta')}
              </Link>
              <Link to="/product/routine-complete" className="btn btn--secondary btn--lg">
                {t('hero.ctaSecondary')}
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ===== MARQUEE STRIP ===== */}
      <div className="marquee">
        <div className="marquee__track">
          {[...marqueeItems, ...marqueeItems].map((item, index) => (
            <div key={index} className="marquee__item">
              <span className="marquee__dot" />
              <span>{item}</span>
            </div>
          ))}
        </div>
      </div>

      {/* ===== FEATURED PRODUCTS ===== */}
      <section className="section">
        <div className="container">
          <div className="section__header">
            <h2 className="section__title">{t('sections.bestSellers')}</h2>
          </div>
          <div className="grid grid--4">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* ===== TESTIMONIALS ===== */}
      <section className="section section--warm">
        <div className="container">
          <div className="section__header">
            <h2 className="section__title">{t('sections.testimonials')}</h2>
          </div>
          <div className="grid grid--3">
            {featuredReviews.map((review) => (
              <motion.div
                key={review.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
              >
                <div className="testimonial-card">
                  <div className="testimonial-card__header">
                    <div className="testimonial-card__avatar">
                      {review.name.charAt(0)}
                    </div>
                    <div>
                      <strong>{review.name}</strong>
                      <div style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-light)' }}>
                        {review.location[lang] || review.location.fr}
                      </div>
                    </div>
                  </div>
                  <div className="stars" style={{ marginBottom: 'var(--space-3)' }}>
                    {renderStars(review.rating)}
                  </div>
                  <p className="testimonial-card__text">
                    &ldquo;{review.comment[lang] || review.comment.fr}&rdquo;
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== TRUST BADGES ===== */}
      <section className="section">
        <div className="container">
          <div className="section__header">
            <h2 className="section__title">{t('sections.trust')}</h2>
          </div>
          <div className="trust-badges">
            <div className="trust-badge">
              <div className="trust-badge__icon">
                <Truck size={28} />
              </div>
              <h4 className="trust-badge__title">{t('trust.delivery')}</h4>
              <p className="trust-badge__desc">{t('trust.deliveryDesc')}</p>
            </div>
            <div className="trust-badge">
              <div className="trust-badge__icon">
                <Banknote size={28} />
              </div>
              <h4 className="trust-badge__title">{t('trust.payment')}</h4>
              <p className="trust-badge__desc">{t('trust.paymentDesc')}</p>
            </div>
            <div className="trust-badge">
              <div className="trust-badge__icon">
                <Leaf size={28} />
              </div>
              <h4 className="trust-badge__title">{t('trust.natural')}</h4>
              <p className="trust-badge__desc">{t('trust.naturalDesc')}</p>
            </div>
            <div className="trust-badge">
              <div className="trust-badge__icon">
                <Headphones size={28} />
              </div>
              <h4 className="trust-badge__title">{t('trust.support')}</h4>
              <p className="trust-badge__desc">{t('trust.supportDesc')}</p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== NEWSLETTER ===== */}
      <section className="section section--cream">
        <div className="container">
          <div className="newsletter">
            <h2 className="section__title">{t('sections.newsletter')}</h2>
            <p className="section__subtitle">{t('sections.newsletterSub')}</p>
            <form
              className="newsletter__form"
              onSubmit={(e) => {
                e.preventDefault();
                e.target.reset();
              }}
            >
              <input
                type="email"
                className="input"
                placeholder={t('checkout.email')}
                required
              />
              <button type="submit" className="btn btn--primary">
                {t('common.submit')}
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}

export default HomePage;
