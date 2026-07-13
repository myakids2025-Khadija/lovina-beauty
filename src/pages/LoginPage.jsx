import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useAuthStore } from '../store/authStore';
import toast from 'react-hot-toast';

function LoginPage() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const login = useAuthStore((state) => state.login);
  const register = useAuthStore((state) => state.register);

  const [isLogin, setIsLogin] = useState(true);

  // Login form state
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');

  // Register form state
  const [regFirstName, setRegFirstName] = useState('');
  const [regLastName, setRegLastName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPhone, setRegPhone] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [regConfirmPassword, setRegConfirmPassword] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();
    if (!loginEmail || !loginPassword) return;
    const success = login(loginEmail, loginPassword);
    if (success) {
      toast.success(t('common.success'));
      navigate('/account');
    }
  };

  const handleRegister = (e) => {
    e.preventDefault();
    if (regPassword !== regConfirmPassword) {
      toast.error('Passwords do not match');
      return;
    }
    const success = register({
      firstName: regFirstName,
      lastName: regLastName,
      email: regEmail,
      phone: regPhone,
    });
    if (success) {
      toast.success(t('common.success'));
      navigate('/account');
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h2 className="auth-card__title">
          {isLogin ? t('auth.login') : t('auth.register')}
        </h2>
        <p className="auth-card__subtitle">LOVINA SKIN</p>

        {/* Toggle Tabs */}
        <div className="tabs" style={{ marginBottom: 'var(--space-8)' }}>
          <button
            className={`tabs__item ${isLogin ? 'tabs__item--active' : ''}`}
            onClick={() => setIsLogin(true)}
          >
            {t('auth.login')}
          </button>
          <button
            className={`tabs__item ${!isLogin ? 'tabs__item--active' : ''}`}
            onClick={() => setIsLogin(false)}
          >
            {t('auth.register')}
          </button>
        </div>

        {isLogin ? (
          <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
            <div className="input-group">
              <label>{t('auth.email')}</label>
              <input
                type="email"
                className="input"
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                required
              />
            </div>
            <div className="input-group">
              <label>{t('auth.password')}</label>
              <input
                type="password"
                className="input"
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                required
              />
            </div>
            <button type="button" style={{
              fontSize: 'var(--text-sm)',
              color: 'var(--color-primary)',
              textAlign: 'right',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
            }}>
              {t('auth.forgotPassword')}
            </button>
            <button type="submit" className="btn btn--primary btn--full btn--lg">
              {t('auth.login')}
            </button>
            <p style={{ textAlign: 'center', fontSize: 'var(--text-sm)', color: 'var(--color-text-light)' }}>
              {t('auth.noAccount')}{' '}
              <button
                type="button"
                onClick={() => setIsLogin(false)}
                style={{ color: 'var(--color-primary)', fontWeight: 600, background: 'none', border: 'none', cursor: 'pointer' }}
              >
                {t('auth.register')}
              </button>
            </p>
          </form>
        ) : (
          <form onSubmit={handleRegister} style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-4)' }}>
              <div className="input-group">
                <label>{t('checkout.firstName')}</label>
                <input
                  type="text"
                  className="input"
                  value={regFirstName}
                  onChange={(e) => setRegFirstName(e.target.value)}
                  required
                />
              </div>
              <div className="input-group">
                <label>{t('checkout.lastName')}</label>
                <input
                  type="text"
                  className="input"
                  value={regLastName}
                  onChange={(e) => setRegLastName(e.target.value)}
                  required
                />
              </div>
            </div>
            <div className="input-group">
              <label>{t('auth.email')}</label>
              <input
                type="email"
                className="input"
                value={regEmail}
                onChange={(e) => setRegEmail(e.target.value)}
                required
              />
            </div>
            <div className="input-group">
              <label>{t('checkout.phone')}</label>
              <input
                type="tel"
                className="input"
                value={regPhone}
                onChange={(e) => setRegPhone(e.target.value)}
                required
              />
            </div>
            <div className="input-group">
              <label>{t('auth.password')}</label>
              <input
                type="password"
                className="input"
                value={regPassword}
                onChange={(e) => setRegPassword(e.target.value)}
                required
              />
            </div>
            <div className="input-group">
              <label>{t('auth.confirmPassword')}</label>
              <input
                type="password"
                className="input"
                value={regConfirmPassword}
                onChange={(e) => setRegConfirmPassword(e.target.value)}
                required
              />
            </div>
            <button type="submit" className="btn btn--primary btn--full btn--lg">
              {t('auth.register')}
            </button>
            <p style={{ textAlign: 'center', fontSize: 'var(--text-sm)', color: 'var(--color-text-light)' }}>
              {t('auth.hasAccount')}{' '}
              <button
                type="button"
                onClick={() => setIsLogin(true)}
                style={{ color: 'var(--color-primary)', fontWeight: 600, background: 'none', border: 'none', cursor: 'pointer' }}
              >
                {t('auth.login')}
              </button>
            </p>
          </form>
        )}
      </div>
    </div>
  );
}

export default LoginPage;
