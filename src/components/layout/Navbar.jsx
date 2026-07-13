import { useState, useEffect } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Search, User, ShoppingBag, Menu } from 'lucide-react';
import { useCartStore } from '../../store/cartStore';
import LanguageSwitcher from '../ui/LanguageSwitcher';

function Navbar({ onMenuClick, onCartClick }) {
  const { t } = useTranslation();
  const [scrolled, setScrolled] = useState(false);
  const itemCount = useCartStore((state) => state.items.reduce((c, i) => c + i.quantity, 0));

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="navbar__inner">
        <Link to="/" className="navbar__logo">
          LOVINA SKIN
        </Link>

        <div className="navbar__links">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `navbar__link ${isActive ? 'navbar__link--active' : ''}`
            }
          >
            {t('nav.home')}
          </NavLink>
          <NavLink
            to="/shop"
            className={({ isActive }) =>
              `navbar__link ${isActive ? 'navbar__link--active' : ''}`
            }
          >
            {t('nav.shop')}
          </NavLink>
          <NavLink
            to="/blog"
            className={({ isActive }) =>
              `navbar__link ${isActive ? 'navbar__link--active' : ''}`
            }
          >
            {t('nav.blog')}
          </NavLink>
        </div>

        <div className="navbar__actions">
          <LanguageSwitcher />
          <button className="btn btn--icon" aria-label={t('nav.search')}>
            <Search size={20} />
          </button>
          <Link to="/account" className="btn btn--icon" aria-label={t('nav.account')}>
            <User size={20} />
          </Link>
          <button
            className="btn btn--icon"
            onClick={onCartClick}
            aria-label={t('nav.cart')}
            style={{ position: 'relative' }}
          >
            <ShoppingBag size={20} />
            {itemCount > 0 && (
              <span className="navbar__cart-count">{itemCount}</span>
            )}
          </button>
          <button
            className="btn btn--icon navbar__mobile-toggle"
            onClick={onMenuClick}
            aria-label="Menu"
          >
            <Menu size={22} />
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
