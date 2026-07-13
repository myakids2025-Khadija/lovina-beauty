import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { X, Minus, Plus, ShoppingBag } from 'lucide-react';
import { useCartStore } from '../../store/cartStore';
import { formatPrice } from '../../utils/formatPrice';
import { FREE_SHIPPING_THRESHOLD } from '../../data/wilayas';

function CartDrawer({ isOpen, onClose }) {
  const { t, i18n } = useTranslation();
  const lang = i18n.language;
  const items = useCartStore((state) => state.items);
  const removeItem = useCartStore((state) => state.removeItem);
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const getSubtotal = useCartStore((state) => state.getSubtotal);

  const subtotal = getSubtotal();
  const remaining = FREE_SHIPPING_THRESHOLD - subtotal;
  const shippingProgress = Math.min((subtotal / FREE_SHIPPING_THRESHOLD) * 100, 100);

  return (
    <>
      <div
        className={`mobile-menu__overlay ${isOpen ? 'mobile-menu__overlay--visible' : ''}`}
        onClick={onClose}
      />
      <div className={`cart-drawer ${isOpen ? 'cart-drawer--open' : ''}`}>
        {/* Header */}
        <div className="cart-drawer__header">
          <h3 style={{ fontFamily: 'var(--font-heading)' }}>
            {t('cart.title')} ({items.length})
          </h3>
          <button className="btn btn--icon" onClick={onClose} aria-label={t('common.close')}>
            <X size={22} />
          </button>
        </div>

        {/* Items */}
        <div className="cart-drawer__items">
          {items.length === 0 ? (
            <div className="empty-state">
              <div className="empty-state__icon">
                <ShoppingBag size={64} />
              </div>
              <h4 className="empty-state__title">{t('cart.empty')}</h4>
              <p className="empty-state__text">{t('cart.continueShopping')}</p>
              <Link to="/shop" className="btn btn--primary" onClick={onClose}>
                {t('nav.shop')}
              </Link>
            </div>
          ) : (
            items.map((item) => {
              const itemName = item.name[lang] || item.name.fr;
              return (
                <div key={item.id} className="cart-item">
                  <div className="cart-item__image">
                    <div
                      style={{
                        width: '100%',
                        height: '100%',
                        background: 'linear-gradient(135deg, #F5E6D3, #D4A574)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '1.5rem',
                      }}
                    >
                      🧴
                    </div>
                  </div>
                  <div className="cart-item__info">
                    <span className="cart-item__name">{itemName}</span>
                    <span className="price__current" style={{ fontSize: 'var(--text-sm)' }}>
                      {formatPrice(item.price)}
                    </span>
                    <div className="cart-item__actions">
                      <div className="qty">
                        <button
                          className="qty__btn"
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        >
                          <Minus size={16} />
                        </button>
                        <span className="qty__value">{item.quantity}</span>
                        <button
                          className="qty__btn"
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        >
                          <Plus size={16} />
                        </button>
                      </div>
                      <button
                        onClick={() => removeItem(item.id)}
                        style={{ color: 'var(--color-error)', fontSize: 'var(--text-xs)' }}
                      >
                        {t('cart.remove')}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="cart-drawer__footer">
            {/* Free shipping progress */}
            {remaining > 0 && (
              <div style={{ marginBottom: 'var(--space-4)' }}>
                <p style={{ fontSize: 'var(--text-sm)', marginBottom: 'var(--space-2)' }}>
                  {t('cart.addMore', { amount: remaining.toLocaleString() })}
                </p>
                <div
                  style={{
                    height: '4px',
                    background: 'var(--color-border)',
                    borderRadius: 'var(--radius-full)',
                    overflow: 'hidden',
                  }}
                >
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
              </div>
            )}
            {remaining <= 0 && (
              <p style={{
                fontSize: 'var(--text-sm)',
                color: 'var(--color-success)',
                fontWeight: 600,
                marginBottom: 'var(--space-4)',
              }}>
                ✓ {t('cart.free')} — {t('cart.shipping')}!
              </p>
            )}

            <div className="flex flex--between" style={{ marginBottom: 'var(--space-4)' }}>
              <span style={{ fontWeight: 600 }}>{t('cart.subtotal')}</span>
              <span className="price__current">{formatPrice(subtotal)}</span>
            </div>

            <Link
              to="/checkout"
              className="btn btn--primary btn--full btn--lg"
              onClick={onClose}
            >
              {t('cart.checkout')}
            </Link>
            <Link
              to="/cart"
              className="btn btn--ghost btn--full"
              onClick={onClose}
              style={{ marginTop: 'var(--space-3)' }}
            >
              {t('nav.cart')}
            </Link>
          </div>
        )}
      </div>
    </>
  );
}

export default CartDrawer;
