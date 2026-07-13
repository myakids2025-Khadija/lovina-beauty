import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Minus, Plus, Trash2, ShoppingBag, Tag } from 'lucide-react';
import { useCartStore } from '../store/cartStore';
import { formatPrice } from '../utils/formatPrice';
import { FREE_SHIPPING_THRESHOLD } from '../data/wilayas';

function CartPage() {
  const { t, i18n } = useTranslation();
  const lang = i18n.language;
  const items = useCartStore((state) => state.items);
  const removeItem = useCartStore((state) => state.removeItem);
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const getSubtotal = useCartStore((state) => state.getSubtotal);
  const getTotal = useCartStore((state) => state.getTotal);
  const applyPromoCode = useCartStore((state) => state.applyPromoCode);
  const promoCode = useCartStore((state) => state.promoCode);
  const promoDiscount = useCartStore((state) => state.promoDiscount);

  const [promoInput, setPromoInput] = useState('');
  const [promoError, setPromoError] = useState('');

  const subtotal = getSubtotal();
  const total = getTotal();
  const remaining = FREE_SHIPPING_THRESHOLD - subtotal;
  const shippingProgress = Math.min((subtotal / FREE_SHIPPING_THRESHOLD) * 100, 100);

  const handlePromo = () => {
    if (!promoInput.trim()) return;
    const success = applyPromoCode(promoInput);
    if (success) {
      setPromoError('');
    } else {
      setPromoError('Code promo invalide');
    }
  };

  if (items.length === 0) {
    return (
      <div className="empty-state" style={{ minHeight: '60vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
        <div className="empty-state__icon">
          <ShoppingBag size={64} />
        </div>
        <h2 className="empty-state__title">{t('cart.empty')}</h2>
        <p className="empty-state__text">{t('cart.continueShopping')}</p>
        <Link to="/shop" className="btn btn--primary btn--lg">
          {t('nav.shop')}
        </Link>
      </div>
    );
  }

  return (
    <div className="section">
      <div className="container">
        <h1 className="section__title" style={{ textAlign: 'center', marginBottom: 'var(--space-8)' }}>
          {t('cart.title')}
        </h1>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 380px', gap: 'var(--space-10)' }}>
          {/* Cart Items */}
          <div>
            {items.map((item) => {
              const itemName = item.name[lang] || item.name.fr;
              const itemSubtitle = item.subtitle[lang] || item.subtitle.fr;
              return (
                <div key={item.id} className="cart-item" style={{ alignItems: 'center' }}>
                  <div className="cart-item__image" style={{ width: '100px', height: '100px' }}>
                    <div
                      style={{
                        width: '100%',
                        height: '100%',
                        background: 'linear-gradient(135deg, #F5E6D3, #D4A574)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '2rem',
                        borderRadius: 'var(--radius-md)',
                      }}
                    >
                      🧴
                    </div>
                  </div>
                  <div className="cart-item__info" style={{ flex: 1 }}>
                    <h4 className="cart-item__name" style={{ fontSize: 'var(--text-base)' }}>{itemName}</h4>
                    <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-light)' }}>{itemSubtitle}</p>
                    <div className="cart-item__actions" style={{ marginTop: 'var(--space-3)' }}>
                      <div className="qty">
                        <button className="qty__btn" onClick={() => updateQuantity(item.id, item.quantity - 1)}>
                          <Minus size={16} />
                        </button>
                        <span className="qty__value">{item.quantity}</span>
                        <button className="qty__btn" onClick={() => updateQuantity(item.id, item.quantity + 1)}>
                          <Plus size={16} />
                        </button>
                      </div>
                      <span className="price__current">{formatPrice(item.price * item.quantity)}</span>
                      <button
                        onClick={() => removeItem(item.id)}
                        style={{ color: 'var(--color-error)' }}
                        aria-label={t('cart.remove')}
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Summary Sidebar */}
          <div className="checkout__summary">
            {/* Free Shipping Progress */}
            <div style={{ marginBottom: 'var(--space-6)' }}>
              {remaining > 0 ? (
                <>
                  <p style={{ fontSize: 'var(--text-sm)', marginBottom: 'var(--space-2)' }}>
                    {t('cart.addMore', { amount: remaining.toLocaleString() })}
                  </p>
                  <div style={{ height: '6px', background: 'var(--color-border)', borderRadius: 'var(--radius-full)', overflow: 'hidden' }}>
                    <div
                      style={{
                        width: `${shippingProgress}%`,
                        height: '100%',
                        background: 'var(--color-primary)',
                        borderRadius: 'var(--radius-full)',
                        transition: 'width var(--transition-base)',
                      }}
                    />
                  </div>
                </>
              ) : (
                <p style={{ color: 'var(--color-success)', fontWeight: 600, fontSize: 'var(--text-sm)' }}>
                  ✓ {t('cart.free')} {t('cart.shipping')}!
                </p>
              )}
            </div>

            {/* Promo Code */}
            <div style={{ marginBottom: 'var(--space-6)' }}>
              <label style={{ fontSize: 'var(--text-sm)', fontWeight: 500, display: 'block', marginBottom: 'var(--space-2)' }}>
                <Tag size={14} style={{ display: 'inline', verticalAlign: 'middle' }} /> {t('cart.promoCode')}
              </label>
              <div style={{ display: 'flex', gap: 'var(--space-2)' }}>
                <input
                  type="text"
                  className="input"
                  value={promoInput}
                  onChange={(e) => setPromoInput(e.target.value)}
                  placeholder="LOVINA10"
                  style={{ flex: 1 }}
                />
                <button className="btn btn--secondary btn--sm" onClick={handlePromo}>
                  {t('cart.apply')}
                </button>
              </div>
              {promoError && <p className="input-error-text">{promoError}</p>}
              {promoDiscount > 0 && (
                <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-success)', marginTop: 'var(--space-2)' }}>
                  ✓ {promoCode} — {promoDiscount}% off
                </p>
              )}
            </div>

            <hr className="divider" />

            {/* Totals */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
              <div className="flex flex--between">
                <span>{t('cart.subtotal')}</span>
                <span>{formatPrice(subtotal)}</span>
              </div>
              {promoDiscount > 0 && (
                <div className="flex flex--between" style={{ color: 'var(--color-success)' }}>
                  <span>Remise ({promoDiscount}%)</span>
                  <span>-{formatPrice((subtotal * promoDiscount) / 100)}</span>
                </div>
              )}
              <div className="flex flex--between">
                <span>{t('cart.shipping')}</span>
                <span style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-light)' }}>
                  {remaining <= 0 ? t('cart.free') : 'Calculé au checkout'}
                </span>
              </div>
              <hr className="divider" />
              <div className="flex flex--between" style={{ fontWeight: 700, fontSize: 'var(--text-xl)' }}>
                <span>{t('cart.total')}</span>
                <span className="price__current" style={{ fontSize: 'var(--text-2xl)' }}>{formatPrice(total)}</span>
              </div>
            </div>

            <Link to="/checkout" className="btn btn--primary btn--full btn--lg" style={{ marginTop: 'var(--space-6)' }}>
              {t('cart.checkout')}
            </Link>
            <Link to="/shop" className="btn btn--ghost btn--full" style={{ marginTop: 'var(--space-3)' }}>
              {t('cart.continueShopping')}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CartPage;
