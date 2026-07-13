import { useState, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { Search } from 'lucide-react';
import ProductCard from '../components/product/ProductCard';
import { products, categories } from '../data/products';

function ShopPage() {
  const { t, i18n } = useTranslation();
  const lang = i18n.language;
  const [activeCategory, setActiveCategory] = useState('all');
  const [sortBy, setSortBy] = useState('popular');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProducts = useMemo(() => {
    let result = [...products];

    // Filter by category
    if (activeCategory !== 'all') {
      result = result.filter((p) => p.category === activeCategory);
    }

    // Filter by search
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (p) =>
          (p.name.fr && p.name.fr.toLowerCase().includes(q)) ||
          (p.name.en && p.name.en.toLowerCase().includes(q)) ||
          (p.name.ar && p.name.ar.includes(q))
      );
    }

    // Sort
    switch (sortBy) {
      case 'priceAsc':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'priceDesc':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'newest':
        result.sort((a, b) => b.id - a.id);
        break;
      case 'popular':
      default:
        result.sort((a, b) => b.reviewCount - a.reviewCount);
        break;
    }

    return result;
  }, [activeCategory, sortBy, searchQuery]);

  return (
    <div className="section">
      <div className="container">
        {/* Header */}
        <div className="section__header">
          <h1 className="section__title">{t('nav.shop')}</h1>
        </div>

        {/* Filters Bar */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: 'var(--space-4)',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: 'var(--space-8)',
          }}
        >
          {/* Category Tabs */}
          <div className="tabs">
            {categories.map((cat) => (
              <button
                key={cat.id}
                className={`tabs__item ${activeCategory === cat.id ? 'tabs__item--active' : ''}`}
                onClick={() => setActiveCategory(cat.id)}
              >
                {cat.name[lang] || cat.name.fr}
              </button>
            ))}
          </div>

          {/* Search + Sort */}
          <div style={{ display: 'flex', gap: 'var(--space-3)', alignItems: 'center' }}>
            <div style={{ position: 'relative' }}>
              <Search
                size={18}
                style={{
                  position: 'absolute',
                  left: '12px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  color: 'var(--color-text-light)',
                }}
              />
              <input
                type="text"
                className="input"
                placeholder={t('common.search')}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                style={{ paddingLeft: '40px', minWidth: '200px' }}
              />
            </div>
            <select
              className="input select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="popular">{t('product.popular')}</option>
              <option value="newest">{t('product.newest')}</option>
              <option value="priceAsc">{t('product.priceAsc')}</option>
              <option value="priceDesc">{t('product.priceDesc')}</option>
            </select>
          </div>
        </div>

        {/* Product Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid--4">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <p className="empty-state__title">{t('product.noResults')}</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default ShopPage;
