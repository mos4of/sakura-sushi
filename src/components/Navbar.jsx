import React from 'react';
import { useAuth } from './auth/AuthContext.jsx';
import { useCart } from './order/CartContext.jsx';

const Navbar = ({ onCartClick, onAuthClick }) => {
  const { user, logout } = useAuth();
  const { totalItems } = useCart();

  const navbarStyle = {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 999,
    background: 'rgba(26, 10, 14, 0.85)',
    backdropFilter: 'blur(20px)',
    borderBottom: '1px solid rgba(201, 98, 122, 0.25)',
    padding: '1rem 2rem',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center'
  };

  const logoStyle = {
    fontSize: '1.8rem',
    fontWeight: 800,
    color: '#e8a0b0',
    letterSpacing: '-1px',
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem'
  };

  const navLinksStyle = {
    display: 'flex',
    gap: '1.5rem',
    alignItems: 'center'
  };

  const navLinkStyle = {
    background: 'transparent',
    border: '1px solid rgba(201, 98, 122, 0.25)',
    color: '#fdf0f3',
    padding: '0.5rem 1.2rem',
    borderRadius: '50px',
    cursor: 'pointer',
    fontSize: '0.95rem',
    transition: 'all 0.3s ease',
    textDecoration: 'none'
  };

  const authButtonStyle = {
    background: '#c9627a',
    border: 'none',
    color: '#fff',
    padding: '0.6rem 1.5rem',
    borderRadius: '50px',
    cursor: 'pointer',
    fontSize: '0.95rem',
    fontWeight: '500',
    transition: 'all 0.3s ease'
  };

  const userGreetingStyle = {
    color: '#d4a8b5',
    fontSize: '0.9rem',
    marginRight: '1rem'
  };

  const logoutButtonStyle = {
    background: 'transparent',
    border: '1px solid rgba(201, 98, 122, 0.25)',
    color: '#d4a8b5',
    padding: '0.4rem 1rem',
    borderRadius: '50px',
    cursor: 'pointer',
    fontSize: '0.85rem',
    transition: 'all 0.3s ease'
  };

  const cartIconStyle = {
    position: 'relative',
    background: 'transparent',
    border: '1px solid rgba(201, 98, 122, 0.25)',
    color: '#fdf0f3',
    width: '45px',
    height: '45px',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    fontSize: '1.3rem',
    transition: 'all 0.3s ease'
  };

  const cartBadgeStyle = {
    position: 'absolute',
    top: '-8px',
    right: '-8px',
    background: '#c9627a',
    color: '#fff',
    borderRadius: '50%',
    width: '22px',
    height: '22px',
    fontSize: '0.75rem',
    fontWeight: 'bold',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    border: '2px solid #1a0a0e'
  };

  const cartCount = totalItems();

  return (
    <nav style={navbarStyle}>
      <div style={logoStyle}>
        🌸 桜 Сакура
      </div>

      <div style={navLinksStyle}>
        {user && (
          <span style={userGreetingStyle}>
            Привет, {user.name || user.email.split('@')[0]}!
          </span>
        )}
        {user && (
          <button style={logoutButtonStyle} onClick={logout}>
            Выйти
          </button>
        )}
        <button style={authButtonStyle} onClick={onAuthClick}>
          {user ? 'Профиль' : 'Войти'}
        </button>
        <button style={cartIconStyle} onClick={onCartClick}>
          🛒
          {cartCount > 0 && (
            <span style={cartBadgeStyle}>{cartCount}</span>
          )}
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
