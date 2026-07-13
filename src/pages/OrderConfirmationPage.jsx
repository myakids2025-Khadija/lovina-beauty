import { Link, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { CheckCircle, Package } from 'lucide-react';
import { useOrderStore } from '../store/orderStore';
import { formatPrice } from '../utils/formatPrice';

function OrderConfirmationPage() {
  const { id } = useParams();
  const { t, i18n } = useTranslation();
  const lang = i18n.language;
  const getOrderById = useOrderStore((state) => state.getOrderById);
  const order = getOrderById(id);

  return (
    <div className="order-confirmed">
      <div className="order-confirmed__icon">
        <CheckCircle size={48} />
      </div>
      <h1 style={{ fontFamily: 'var(--font-heading)', marginBottom: 'var(--space-4)' }}>
        {t('order.confirmed')}
      </h1>
      <p style={{ fontSize: 'var(--text-lg)', color: 'var(--color-text-light)', marginBottom: 'var(--space-6)' }}>
        {t('order.thankYou')}
      </p>

      {order ? (
        <div style={{
          background: 'var(--color-bg-warm)',
          borderRadius: 'var(--radius-xl)',
          padding: 'var(--space-8)',
          textAlign: 'left',
          marginBottom: 'var(--space-8)',
        }}>
          <div className="flex flex--between" style={{ marginBottom: 'var(--space-4)' }}>
            <span style={{ fontWeight: 600 }}>{t('order.orderNumber')}</span>
            <span style={{ fontFamily: 'var(--font-accent)', fontWeight: 700, color: 'var(--color-primary)' }}>
              {order.id}
            </span>
          </div>
          <hr className="divider" />
          {order.items && order.items.map((item) => {
            const itemName = item.name[lang] || item.name.fr;
            return (
              <div key={item.id} className="flex flex--between" style={{ padding: 'var(--space-2) 0' }}>
                <span>
                  <Package size={14} style={{ display: 'inline', verticalAlign: 'middle', marginRight: 'var(--space-2)' }} />
                  {itemName} × {item.quantity}
                </span>
                <span>{formatPrice(item.price * item.quantity)}</span>
              </div>
            );
          })}
          <hr className="divider" />
          <div className="flex flex--between" style={{ fontWeight: 700 }}>
            <span>{t('cart.total')}</span>
            <span className="price__current">{formatPrice(order.total)}</span>
          </div>
        </div>
      ) : (
        <div style={{
          background: 'var(--color-bg-warm)',
          borderRadius: 'var(--radius-xl)',
          padding: 'var(--space-8)',
          marginBottom: 'var(--space-8)',
        }}>
          <p style={{ fontWeight: 600 }}>{t('order.orderNumber')}: {id}</p>
        </div>
      )}

      <p style={{
        fontSize: 'var(--text-sm)',
        color: 'var(--color-text-light)',
        marginBottom: 'var(--space-8)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 'var(--space-2)',
      }}>
        📱 {t('order.trackingInfo')}
      </p>

      <Link to="/shop" className="btn btn--primary btn--lg">
        {t('order.backToShop')}
      </Link>
    </div>
  );
}

export default OrderConfirmationPage;
