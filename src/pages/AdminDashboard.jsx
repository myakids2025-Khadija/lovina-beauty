import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  Users,
  BarChart3,
  TrendingUp,
  TrendingDown,
  DollarSign,
} from 'lucide-react';
import { useOrderStore } from '../store/orderStore';
import { products } from '../data/products';
import { formatPrice } from '../utils/formatPrice';

function AdminDashboard() {
  const { t, i18n } = useTranslation();
  const lang = i18n.language;
  const orders = useOrderStore((state) => state.orders);
  const [activeSection, setActiveSection] = useState('dashboard');

  // Mock stats data
  const totalRevenue = orders.reduce((sum, o) => sum + (o.total || 0), 0) || 485000;
  const totalOrders = orders.length || 127;
  const totalCustomers = Math.max(orders.length, 89);
  const avgOrder = totalOrders > 0 ? Math.round(totalRevenue / totalOrders) : 3820;

  const stats = [
    {
      label: t('admin.totalRevenue'),
      value: formatPrice(totalRevenue),
      change: '+12.5%',
      up: true,
      icon: DollarSign,
    },
    {
      label: t('admin.totalOrders'),
      value: totalOrders.toString(),
      change: '+8.2%',
      up: true,
      icon: ShoppingCart,
    },
    {
      label: t('admin.totalCustomers'),
      value: totalCustomers.toString(),
      change: '+15.3%',
      up: true,
      icon: Users,
    },
    {
      label: t('admin.avgOrder'),
      value: formatPrice(avgOrder),
      change: '-2.1%',
      up: false,
      icon: BarChart3,
    },
  ];

  const sidebarLinks = [
    { id: 'dashboard', label: t('admin.dashboard'), icon: LayoutDashboard },
    { id: 'products', label: t('admin.products'), icon: Package },
    { id: 'orders', label: t('admin.orders'), icon: ShoppingCart },
    { id: 'customers', label: t('admin.customers'), icon: Users },
    { id: 'analytics', label: t('admin.analytics'), icon: BarChart3 },
  ];

  // Mock recent orders
  const recentOrders = orders.length > 0
    ? orders.slice(0, 5)
    : [
        { id: 'LV-ABC123', customer: { firstName: 'Amina', lastName: 'B.' }, total: 4900, status: 'delivered', createdAt: '2026-07-12T10:00:00Z' },
        { id: 'LV-DEF456', customer: { firstName: 'Sara', lastName: 'M.' }, total: 2200, status: 'shipped', createdAt: '2026-07-12T09:30:00Z' },
        { id: 'LV-GHI789', customer: { firstName: 'Nesrine', lastName: 'K.' }, total: 6300, status: 'confirmed', createdAt: '2026-07-11T15:00:00Z' },
        { id: 'LV-JKL012', customer: { firstName: 'Imane', lastName: 'T.' }, total: 1600, status: 'pending', createdAt: '2026-07-11T14:00:00Z' },
        { id: 'LV-MNO345', customer: { firstName: 'Lina', lastName: 'D.' }, total: 4700, status: 'delivered', createdAt: '2026-07-10T11:00:00Z' },
      ];

  // Top products mock data
  const topProducts = products.map((p) => ({
    ...p,
    sold: Math.floor(Math.random() * 200) + 50,
    revenue: p.price * (Math.floor(Math.random() * 200) + 50),
  })).sort((a, b) => b.sold - a.sold);

  const statusColors = {
    pending: 'badge--warning',
    confirmed: 'badge--primary',
    shipped: 'badge--new',
    delivered: 'badge--success',
    cancelled: 'badge--sale',
  };

  return (
    <div className="admin-layout">
      {/* Sidebar */}
      <aside className="admin-sidebar">
        <div style={{ marginBottom: 'var(--space-8)' }}>
          <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: 'var(--text-xl)', color: 'var(--color-text-inverse)' }}>
            LOVINA SKIN
          </h3>
          <p style={{ fontSize: 'var(--text-xs)', color: 'rgba(250,246,242,0.5)', marginTop: 'var(--space-1)' }}>
            {t('nav.admin')}
          </p>
        </div>
        <nav>
          {sidebarLinks.map((link) => {
            const Icon = link.icon;
            return (
              <button
                key={link.id}
                className={`admin-sidebar__link ${activeSection === link.id ? 'admin-sidebar__link--active' : ''}`}
                onClick={() => setActiveSection(link.id)}
              >
                <Icon size={18} />
                {link.label}
              </button>
            );
          })}
        </nav>
      </aside>

      {/* Main Content */}
      <main className="admin-content">
        <h1 style={{ fontFamily: 'var(--font-heading)', marginBottom: 'var(--space-8)' }}>
          {t('admin.dashboard')}
        </h1>

        {/* Stats Cards */}
        <div className="grid grid--4" style={{ marginBottom: 'var(--space-8)' }}>
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div key={index} className="stat-card">
                <div className="flex flex--between" style={{ marginBottom: 'var(--space-3)' }}>
                  <div
                    style={{
                      width: '44px',
                      height: '44px',
                      borderRadius: 'var(--radius-lg)',
                      background: 'var(--color-bg-cream)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'var(--color-primary)',
                    }}
                  >
                    <Icon size={22} />
                  </div>
                </div>
                <div className="stat-card__value">{stat.value}</div>
                <div className="stat-card__label">{stat.label}</div>
                <div className={`stat-card__change ${stat.up ? 'stat-card__change--up' : 'stat-card__change--down'}`}>
                  {stat.up ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
                  {' '}{stat.change}
                </div>
              </div>
            );
          })}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 'var(--space-8)' }}>
          {/* Recent Orders Table */}
          <div className="stat-card" style={{ padding: 0 }}>
            <div style={{ padding: 'var(--space-6)', borderBottom: '1px solid var(--color-border-light)' }}>
              <h3 style={{ fontFamily: 'var(--font-heading)' }}>{t('admin.recentOrders')}</h3>
            </div>
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid var(--color-border-light)' }}>
                    <th style={{ padding: 'var(--space-3) var(--space-4)', textAlign: 'left', fontSize: 'var(--text-xs)', textTransform: 'uppercase', color: 'var(--color-text-light)', fontWeight: 600, letterSpacing: '0.05em' }}>Order</th>
                    <th style={{ padding: 'var(--space-3) var(--space-4)', textAlign: 'left', fontSize: 'var(--text-xs)', textTransform: 'uppercase', color: 'var(--color-text-light)', fontWeight: 600, letterSpacing: '0.05em' }}>Client</th>
                    <th style={{ padding: 'var(--space-3) var(--space-4)', textAlign: 'left', fontSize: 'var(--text-xs)', textTransform: 'uppercase', color: 'var(--color-text-light)', fontWeight: 600, letterSpacing: '0.05em' }}>Total</th>
                    <th style={{ padding: 'var(--space-3) var(--space-4)', textAlign: 'left', fontSize: 'var(--text-xs)', textTransform: 'uppercase', color: 'var(--color-text-light)', fontWeight: 600, letterSpacing: '0.05em' }}>Status</th>
                    <th style={{ padding: 'var(--space-3) var(--space-4)', textAlign: 'left', fontSize: 'var(--text-xs)', textTransform: 'uppercase', color: 'var(--color-text-light)', fontWeight: 600, letterSpacing: '0.05em' }}>Date</th>
                  </tr>
                </thead>
                <tbody>
                  {recentOrders.map((order) => (
                    <tr key={order.id} style={{ borderBottom: '1px solid var(--color-border-light)' }}>
                      <td style={{ padding: 'var(--space-3) var(--space-4)', fontSize: 'var(--text-sm)', fontFamily: 'var(--font-accent)', fontWeight: 600 }}>
                        {order.id}
                      </td>
                      <td style={{ padding: 'var(--space-3) var(--space-4)', fontSize: 'var(--text-sm)' }}>
                        {order.customer?.firstName} {order.customer?.lastName}
                      </td>
                      <td style={{ padding: 'var(--space-3) var(--space-4)', fontSize: 'var(--text-sm)', fontWeight: 600 }}>
                        {formatPrice(order.total)}
                      </td>
                      <td style={{ padding: 'var(--space-3) var(--space-4)' }}>
                        <span className={`badge ${statusColors[order.status] || 'badge--primary'}`}>
                          {t(`account.orderStatus.${order.status}`)}
                        </span>
                      </td>
                      <td style={{ padding: 'var(--space-3) var(--space-4)', fontSize: 'var(--text-sm)', color: 'var(--color-text-light)' }}>
                        {new Date(order.createdAt).toLocaleDateString('fr-FR')}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Top Products */}
          <div className="stat-card" style={{ padding: 0 }}>
            <div style={{ padding: 'var(--space-6)', borderBottom: '1px solid var(--color-border-light)' }}>
              <h3 style={{ fontFamily: 'var(--font-heading)' }}>{t('admin.topProducts')}</h3>
            </div>
            <div style={{ padding: 'var(--space-4)' }}>
              {topProducts.map((product) => {
                const productName = product.name[lang] || product.name.fr;
                const maxSold = Math.max(...topProducts.map((p) => p.sold));
                const barWidth = (product.sold / maxSold) * 100;
                return (
                  <div key={product.id} style={{ marginBottom: 'var(--space-4)' }}>
                    <div className="flex flex--between" style={{ marginBottom: 'var(--space-1)' }}>
                      <span style={{ fontSize: 'var(--text-sm)', fontWeight: 500 }}>{productName}</span>
                      <span style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-light)' }}>{product.sold} sold</span>
                    </div>
                    <div style={{ height: '8px', background: 'var(--color-bg-warm)', borderRadius: 'var(--radius-full)', overflow: 'hidden' }}>
                      <div
                        style={{
                          width: `${barWidth}%`,
                          height: '100%',
                          background: 'linear-gradient(90deg, var(--color-primary), var(--color-primary-light))',
                          borderRadius: 'var(--radius-full)',
                          transition: 'width 1s ease',
                        }}
                      />
                    </div>
                    <span style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-light)' }}>
                      {formatPrice(product.revenue)}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default AdminDashboard;
