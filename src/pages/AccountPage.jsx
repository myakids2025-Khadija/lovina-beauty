import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { User, ShoppingBag, Heart, MapPin, LogOut } from 'lucide-react';
import { useAuthStore } from '../store/authStore';
import { useOrderStore } from '../store/orderStore';
import { products } from '../data/products';
import ProductCard from '../components/product/ProductCard';
import { formatPrice } from '../utils/formatPrice';
import toast from 'react-hot-toast';

function AccountPage() {
  const { t, i18n } = useTranslation();
  const lang = i18n.language;
  const navigate = useNavigate();
  const user = useAuthStore((state) => state.user);
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const logout = useAuthStore((state) => state.logout);
  const updateProfile = useAuthStore((state) => state.updateProfile);
  const wishlist = useAuthStore((state) => state.wishlist);
  const orders = useOrderStore((state) => state.orders);

  const [activeTab, setActiveTab] = useState('profile');

  // Editable profile fields
  const [firstName, setFirstName] = useState(user?.firstName || '');
  const [lastName, setLastName] = useState(user?.lastName || '');
  const [phone, setPhone] = useState(user?.phone || '');

  if (!isAuthenticated) {
    navigate('/login');
    return null;
  }

  const handleSaveProfile = (e) => {
    e.preventDefault();
    updateProfile({ firstName, lastName, phone });
    toast.success(t('common.success'));
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const wishlistProducts = products.filter((p) => wishlist.includes(p.id));

  const tabs = [
    { id: 'profile', label: t('account.profile'), icon: User },
    { id: 'orders', label: t('account.orders'), icon: ShoppingBag },
    { id: 'wishlist', label: t('account.wishlist'), icon: Heart },
    { id: 'addresses', label: t('account.addresses'), icon: MapPin },
  ];

  const statusColors = {
    pending: 'badge--warning',
    confirmed: 'badge--primary',
    shipped: 'badge--new',
    delivered: 'badge--success',
    cancelled: 'badge--sale',
  };

  return (
    <div className="section">
      <div className="container">
        <h1 className="section__title" style={{ textAlign: 'center', marginBottom: 'var(--space-8)' }}>
          {t('account.title')}
        </h1>

        <div style={{ display: 'grid', gridTemplateColumns: '250px 1fr', gap: 'var(--space-8)' }}>
          {/* Sidebar */}
          <div>
            <div style={{
              background: 'var(--color-bg-warm)',
              borderRadius: 'var(--radius-xl)',
              padding: 'var(--space-6)',
            }}>
              <div style={{ textAlign: 'center', marginBottom: 'var(--space-6)' }}>
                <div style={{
                  width: '64px',
                  height: '64px',
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg, var(--color-primary-lighter), var(--color-primary))',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'white',
                  fontSize: 'var(--text-2xl)',
                  fontWeight: 700,
                  margin: '0 auto var(--space-3)',
                }}>
                  {user?.firstName?.charAt(0) || 'U'}
                </div>
                <strong>{user?.firstName} {user?.lastName}</strong>
                <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-light)' }}>
                  {user?.email}
                </p>
              </div>

              <nav style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-1)' }}>
                {tabs.map((tab) => {
                  const Icon = tab.icon;
                  return (
                    <button
                      key={tab.id}
                      className={`admin-sidebar__link ${activeTab === tab.id ? 'admin-sidebar__link--active' : ''}`}
                      onClick={() => setActiveTab(tab.id)}
                      style={{ color: activeTab === tab.id ? 'var(--color-primary)' : 'var(--color-text-light)' }}
                    >
                      <Icon size={18} />
                      {tab.label}
                    </button>
                  );
                })}
                <button
                  className="admin-sidebar__link"
                  onClick={handleLogout}
                  style={{ color: 'var(--color-error)', marginTop: 'var(--space-4)' }}
                >
                  <LogOut size={18} />
                  {t('auth.logout')}
                </button>
              </nav>
            </div>
          </div>

          {/* Content */}
          <div>
            {/* Profile Tab */}
            {activeTab === 'profile' && (
              <div className="checkout__section">
                <h3 className="checkout__section-title">{t('account.profile')}</h3>
                <form onSubmit={handleSaveProfile} style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-4)' }}>
                    <div className="input-group">
                      <label>{t('checkout.firstName')}</label>
                      <input
                        type="text"
                        className="input"
                        value={firstName}
                        onChange={(e) => setFirstName(e.target.value)}
                      />
                    </div>
                    <div className="input-group">
                      <label>{t('checkout.lastName')}</label>
                      <input
                        type="text"
                        className="input"
                        value={lastName}
                        onChange={(e) => setLastName(e.target.value)}
                      />
                    </div>
                  </div>
                  <div className="input-group">
                    <label>{t('auth.email')}</label>
                    <input
                      type="email"
                      className="input"
                      value={user?.email || ''}
                      disabled
                      style={{ opacity: 0.7 }}
                    />
                  </div>
                  <div className="input-group">
                    <label>{t('checkout.phone')}</label>
                    <input
                      type="tel"
                      className="input"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                    />
                  </div>
                  <button type="submit" className="btn btn--primary" style={{ alignSelf: 'flex-start' }}>
                    {t('common.save')}
                  </button>
                </form>
              </div>
            )}

            {/* Orders Tab */}
            {activeTab === 'orders' && (
              <div className="checkout__section">
                <h3 className="checkout__section-title">{t('account.orders')}</h3>
                {orders.length === 0 ? (
                  <div className="empty-state">
                    <ShoppingBag size={48} style={{ color: 'var(--color-text-lighter)', margin: '0 auto var(--space-4)' }} />
                    <p>{t('account.noOrders')}</p>
                  </div>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
                    {orders.map((order) => (
                      <div
                        key={order.id}
                        style={{
                          border: '1px solid var(--color-border-light)',
                          borderRadius: 'var(--radius-lg)',
                          padding: 'var(--space-4)',
                        }}
                      >
                        <div className="flex flex--between" style={{ marginBottom: 'var(--space-2)' }}>
                          <strong style={{ fontFamily: 'var(--font-accent)' }}>{order.id}</strong>
                          <span className={`badge ${statusColors[order.status] || 'badge--primary'}`}>
                            {t(`account.orderStatus.${order.status}`)}
                          </span>
                        </div>
                        <div style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-light)' }}>
                          {new Date(order.createdAt).toLocaleDateString(lang === 'ar' ? 'ar-DZ' : 'fr-FR')}
                        </div>
                        <div className="flex flex--between" style={{ marginTop: 'var(--space-2)' }}>
                          <span>{order.items?.length || 0} {t('admin.products').toLowerCase()}</span>
                          <span className="price__current">{formatPrice(order.total)}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Wishlist Tab */}
            {activeTab === 'wishlist' && (
              <div>
                <h3 style={{ fontFamily: 'var(--font-heading)', marginBottom: 'var(--space-6)' }}>
                  {t('account.wishlist')}
                </h3>
                {wishlistProducts.length === 0 ? (
                  <div className="empty-state">
                    <Heart size={48} style={{ color: 'var(--color-text-lighter)', margin: '0 auto var(--space-4)' }} />
                    <p>No items in wishlist</p>
                  </div>
                ) : (
                  <div className="grid grid--3">
                    {wishlistProducts.map((product) => (
                      <ProductCard key={product.id} product={product} />
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Addresses Tab */}
            {activeTab === 'addresses' && (
              <div className="checkout__section">
                <h3 className="checkout__section-title">{t('account.addresses')}</h3>
                <div className="empty-state">
                  <MapPin size={48} style={{ color: 'var(--color-text-lighter)', margin: '0 auto var(--space-4)' }} />
                  <p>No saved addresses</p>
                  <button className="btn btn--secondary" style={{ marginTop: 'var(--space-4)' }}>
                    {t('common.add')}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default AccountPage;
