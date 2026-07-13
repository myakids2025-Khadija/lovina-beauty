import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useForm } from 'react-hook-form';
import { Banknote, CreditCard, Smartphone } from 'lucide-react';
import { useCartStore } from '../store/cartStore';
import { useOrderStore } from '../store/orderStore';
import { formatPrice } from '../utils/formatPrice';
import { wilayas, calculateDeliveryCost, FREE_SHIPPING_THRESHOLD } from '../data/wilayas';
import toast from 'react-hot-toast';

function CheckoutPage() {
  const { t, i18n } = useTranslation();
  const lang = i18n.language;
  const navigate = useNavigate();

  const items = useCartStore((state) => state.items);
  const getSubtotal = useCartStore((state) => state.getSubtotal);
  const clearCart = useCartStore((state) => state.clearCart);
  const createOrder = useOrderStore((state) => state.createOrder);

  const [deliveryType, setDeliveryType] = useState('stopDesk');
  const [paymentMethod, setPaymentMethod] = useState('cod');
  const [selectedWilaya, setSelectedWilaya] = useState('');

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const subtotal = getSubtotal();
  const shippingCost = selectedWilaya
    ? calculateDeliveryCost(selectedWilaya, deliveryType, subtotal)
    : 0;
  const total = subtotal + shippingCost;

  const onSubmit = (data) => {
    if (items.length === 0) {
      toast.error('Cart is empty');
      return;
    }

    const order = createOrder({
      customer: {
        firstName: data.firstName,
        lastName: data.lastName,
        phone: data.phone,
        email: data.email || '',
      },
      wilaya: selectedWilaya,
      deliveryType,
      address: data.address || '',
      paymentMethod,
      items: items.map((item) => ({
        id: item.id,
        name: item.name,
        price: item.price,
        quantity: item.quantity,
      })),
      subtotal,
      shipping: shippingCost,
      total,
    });

    clearCart();
    toast.success(t('order.confirmed'));
    navigate(`/order-confirmation/${order.id}`);
  };

  if (items.length === 0) {
    return (
      <div className="empty-state" style={{ minHeight: '60vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
        <h2 className="empty-state__title">{t('cart.empty')}</h2>
        <a href="/shop" className="btn btn--primary">{t('nav.shop')}</a>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div className="checkout">
        {/* Left: Form */}
        <div className="checkout__form">
          <h1 style={{ fontFamily: 'var(--font-heading)' }}>{t('checkout.title')}</h1>

          {/* Personal Info */}
          <div className="checkout__section">
            <h3 className="checkout__section-title">{t('checkout.personalInfo')}</h3>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-4)' }}>
              <div className="input-group">
                <label>{t('checkout.firstName')} *</label>
                <input
                  className={`input ${errors.firstName ? 'input--error' : ''}`}
                  {...register('firstName', { required: true })}
                />
                {errors.firstName && <span className="input-error-text">Required</span>}
              </div>
              <div className="input-group">
                <label>{t('checkout.lastName')} *</label>
                <input
                  className={`input ${errors.lastName ? 'input--error' : ''}`}
                  {...register('lastName', { required: true })}
                />
                {errors.lastName && <span className="input-error-text">Required</span>}
              </div>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-4)', marginTop: 'var(--space-4)' }}>
              <div className="input-group">
                <label>{t('checkout.phone')} *</label>
                <input
                  className={`input ${errors.phone ? 'input--error' : ''}`}
                  type="tel"
                  {...register('phone', { required: true, pattern: /^0[5-7][0-9]{8}$/ })}
                  placeholder="0555123456"
                />
                {errors.phone && <span className="input-error-text">Phone invalide</span>}
              </div>
              <div className="input-group">
                <label>{t('checkout.email')}</label>
                <input
                  className="input"
                  type="email"
                  {...register('email')}
                />
              </div>
            </div>
          </div>

          {/* Delivery */}
          <div className="checkout__section">
            <h3 className="checkout__section-title">{t('checkout.delivery')}</h3>
            <div className="input-group" style={{ marginBottom: 'var(--space-4)' }}>
              <label>{t('checkout.wilaya')} *</label>
              <select
                className="input select"
                value={selectedWilaya}
                onChange={(e) => setSelectedWilaya(e.target.value)}
                required
              >
                <option value="">{t('checkout.wilaya')}...</option>
                {wilayas.map((w) => (
                  <option key={w.code} value={w.code}>
                    {w.code} — {w.name[lang] || w.name.fr}
                  </option>
                ))}
              </select>
            </div>

            {/* Delivery Method Toggle */}
            <div style={{ marginBottom: 'var(--space-4)' }}>
              <label style={{ fontSize: 'var(--text-sm)', fontWeight: 500, display: 'block', marginBottom: 'var(--space-2)' }}>
                {t('checkout.deliveryMethod')}
              </label>
              <div className="tabs">
                <button
                  type="button"
                  className={`tabs__item ${deliveryType === 'stopDesk' ? 'tabs__item--active' : ''}`}
                  onClick={() => setDeliveryType('stopDesk')}
                >
                  {t('checkout.stopDesk')}
                </button>
                <button
                  type="button"
                  className={`tabs__item ${deliveryType === 'home' ? 'tabs__item--active' : ''}`}
                  onClick={() => setDeliveryType('home')}
                >
                  {t('checkout.homeDelivery')}
                </button>
              </div>
            </div>

            {deliveryType === 'home' && (
              <div className="input-group">
                <label>{t('checkout.address')} *</label>
                <textarea
                  className="input"
                  rows={3}
                  {...register('address', { required: deliveryType === 'home' })}
                />
                {errors.address && <span className="input-error-text">Required</span>}
              </div>
            )}
          </div>

          {/* Payment */}
          <div className="checkout__section">
            <h3 className="checkout__section-title">{t('checkout.payment')}</h3>
            <div className="payment-methods">
              <label
                className={`payment-method ${paymentMethod === 'cod' ? 'payment-method--selected' : ''}`}
              >
                <input
                  type="radio"
                  name="payment"
                  value="cod"
                  checked={paymentMethod === 'cod'}
                  onChange={() => setPaymentMethod('cod')}
                  style={{ display: 'none' }}
                />
                <Banknote size={24} style={{ color: 'var(--color-primary)' }} />
                <div>
                  <strong>{t('checkout.cod')}</strong>
                  <p style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-light)' }}>
                    {t('trust.paymentDesc')}
                  </p>
                </div>
              </label>
              <label
                className={`payment-method ${paymentMethod === 'cib' ? 'payment-method--selected' : ''}`}
              >
                <input
                  type="radio"
                  name="payment"
                  value="cib"
                  checked={paymentMethod === 'cib'}
                  onChange={() => setPaymentMethod('cib')}
                  style={{ display: 'none' }}
                />
                <CreditCard size={24} style={{ color: 'var(--color-primary)' }} />
                <div>
                  <strong>{t('checkout.cib')}</strong>
                </div>
              </label>
              <label
                className={`payment-method ${paymentMethod === 'baridimob' ? 'payment-method--selected' : ''}`}
              >
                <input
                  type="radio"
                  name="payment"
                  value="baridimob"
                  checked={paymentMethod === 'baridimob'}
                  onChange={() => setPaymentMethod('baridimob')}
                  style={{ display: 'none' }}
                />
                <Smartphone size={24} style={{ color: 'var(--color-primary)' }} />
                <div>
                  <strong>{t('checkout.baridimob')}</strong>
                </div>
              </label>
            </div>
          </div>
        </div>

        {/* Right: Summary */}
        <div className="checkout__summary">
          <h3 style={{ fontFamily: 'var(--font-heading)', marginBottom: 'var(--space-6)' }}>
            {t('checkout.orderSummary')}
          </h3>

          {items.map((item) => {
            const itemName = item.name[lang] || item.name.fr;
            return (
              <div key={item.id} className="flex flex--between" style={{ marginBottom: 'var(--space-3)', fontSize: 'var(--text-sm)' }}>
                <span>{itemName} × {item.quantity}</span>
                <span>{formatPrice(item.price * item.quantity)}</span>
              </div>
            );
          })}

          <hr className="divider" />

          <div className="flex flex--between" style={{ marginBottom: 'var(--space-2)' }}>
            <span>{t('cart.subtotal')}</span>
            <span>{formatPrice(subtotal)}</span>
          </div>
          <div className="flex flex--between" style={{ marginBottom: 'var(--space-2)' }}>
            <span>{t('cart.shipping')}</span>
            <span>
              {subtotal >= FREE_SHIPPING_THRESHOLD
                ? t('cart.free')
                : selectedWilaya
                  ? formatPrice(shippingCost)
                  : '—'}
            </span>
          </div>

          <hr className="divider" />

          <div className="flex flex--between" style={{ fontWeight: 700, fontSize: 'var(--text-xl)' }}>
            <span>{t('cart.total')}</span>
            <span className="price__current" style={{ fontSize: 'var(--text-2xl)' }}>
              {formatPrice(total)}
            </span>
          </div>

          <button type="submit" className="btn btn--primary btn--full btn--lg" style={{ marginTop: 'var(--space-6)' }}>
            {t('checkout.placeOrder')}
          </button>
        </div>
      </div>
    </form>
  );
}

export default CheckoutPage;
