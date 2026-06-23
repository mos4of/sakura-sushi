import React from 'react';
import { useCart } from './CartContext.jsx';
import { useAuth } from '../auth/AuthContext.jsx';

const Cart = ({ isOpen, onClose, setIsAuthModalOpen, setIsOrderModalOpen }) => {
  const { items, totalPrice, formatTotal, totalItems, clearCart, removeItem, updateQuantity, setPendingCheckout } = useCart();
  const { user } = useAuth();

  if (!isOpen) return null;

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  const handleCheckout = () => {
    if (!user) {
      setPendingCheckout(true);
      setIsAuthModalOpen(true);
      onClose();
    } else {
      setIsOrderModalOpen(true);
      onClose();
    }
  };

  const modalStyle = {
    display: 'flex',
    position: 'fixed',
    top: 0,
    left: 0,
    width: '100vw',
    height: '100vh',
    backgroundColor: 'rgba(0,0,0,0.5)',
    backdropFilter: 'blur(3px)',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1000
  };

  const cardStyle = {
    background: '#1a0a0e',
    color: '#fdf0f3',
    borderRadius: '20px',
    width: '90%',
    maxWidth: '500px',
    maxHeight: '90vh',
    overflowY: 'auto',
    position: 'relative',
    boxShadow: '0 10px 30px rgba(0,0,0,0.5)',
    padding: '2rem',
    border: '1px solid rgba(201, 98, 122, 0.25)'
  };

  const headerStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '1.5rem',
    paddingBottom: '1rem',
    borderBottom: '1px solid rgba(201, 98, 122, 0.25)'
  };

  const titleStyle = {
    fontSize: '1.8rem',
    margin: 0,
    color: '#e8a0b0',
    fontWeight: '700'
  };

  const closeButtonStyle = {
    position: 'absolute',
    top: '1rem',
    right: '1rem',
    background: 'none',
    border: 'none',
    color: '#d4a8b5',
    fontSize: '1.5rem',
    cursor: 'pointer',
    width: '30px',
    height: '30px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    transition: 'color 0.3s ease'
  };

  const emptyCartStyle = {
    textAlign: 'center',
    padding: '3rem',
    color: '#d4a8b5'
  };

  const cartItemStyle = {
    display: 'flex',
    alignItems: 'center',
    padding: '1rem 0',
    borderBottom: '1px solid rgba(201, 98, 122, 0.15)',
    gap: '1rem'
  };

  const cartItemImageStyle = {
    width: '70px',
    height: '70px',
    objectFit: 'cover',
    borderRadius: '12px',
    border: '1px solid rgba(201, 98, 122, 0.25)'
  };

  const cartItemInfoStyle = {
    flex: 1
  };

  const cartItemNameStyle = {
    fontSize: '1.1rem',
    margin: '0 0 0.5rem 0',
    color: '#fdf0f3',
    fontWeight: '500'
  };

  const cartItemPriceStyle = {
    fontSize: '0.95rem',
    color: '#c9627a',
    marginBottom: '0.5rem'
  };

  const quantityControlStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem'
  };

  const quantityButtonStyle = {
    width: '28px',
    height: '28px',
    background: '#c9627a',
    border: 'none',
    borderRadius: '8px',
    color: '#fff',
    fontSize: '1rem',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    transition: 'background 0.3s ease'
  };

  const quantityDisplayStyle = {
    minWidth: '30px',
    textAlign: 'center',
    color: '#fdf0f3',
    fontSize: '1rem',
    fontWeight: '500'
  };

  const removeButtonStyle = {
    background: 'transparent',
    border: '1px solid rgba(201, 98, 122, 0.25)',
    color: '#c9627a',
    fontSize: '0.85rem',
    cursor: 'pointer',
    padding: '0.3rem 0.8rem',
    borderRadius: '8px',
    transition: 'all 0.3s ease',
    marginLeft: 'auto'
  };

  const footerStyle = {
    marginTop: '2rem',
    paddingTop: '1.5rem',
    borderTop: '1px solid rgba(201, 98, 122, 0.25)'
  };

  const totalStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    fontSize: '1.4rem',
    marginBottom: '1.5rem',
    color: '#fdf0f3',
    fontWeight: '700'
  };

  const totalLabelStyle = {
    color: '#d4a8b5'
  };

  const checkoutButtonStyle = {
    width: '100%',
    padding: '1rem',
    background: '#c9627a',
    border: 'none',
    color: '#fff',
    fontSize: '1.1rem',
    borderRadius: '12px',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: '1px'
  };

  return (
    <div style={modalStyle} onClick={handleBackdropClick}>
      <div style={cardStyle} onClick={e => e.stopPropagation()}>
        <div style={headerStyle}>
          <h2 style={titleStyle}>🛒 Корзина</h2>
          <button style={closeButtonStyle} onClick={onClose}>
            ×
          </button>
        </div>

        {items.length === 0 ? (
          <p style={emptyCartStyle}>Корзина пуста 🌸<br/>Добавьте блюда из меню</p>
        ) : (
          <>
            {items.map((item) => (
              <div key={item.id} style={cartItemStyle}>
                <img
                  src={item.imageUrl}
                  alt={item.name}
                  style={cartItemImageStyle}
                />
                <div style={cartItemInfoStyle}>
                  <h3 style={cartItemNameStyle}>{item.name}</h3>
                  <p style={cartItemPriceStyle}>{item.price}</p>
                  <div style={quantityControlStyle}>
                    <button
                      style={quantityButtonStyle}
                      onMouseEnter={(e) => e.currentTarget.style.background = '#e8a0b0'}
                      onMouseLeave={(e) => e.currentTarget.style.background = '#c9627a'}
                      onClick={() => {
                        const newQuantity = item.quantity - 1;
                        if (newQuantity > 0) {
                          updateQuantity(item.id, newQuantity);
                        } else {
                          removeItem(item.id);
                        }
                      }}
                    >
                      −
                    </button>
                    <span style={quantityDisplayStyle}>{item.quantity}</span>
                    <button
                      style={quantityButtonStyle}
                      onMouseEnter={(e) => e.currentTarget.style.background = '#e8a0b0'}
                      onMouseLeave={(e) => e.currentTarget.style.background = '#c9627a'}
                      onClick={() => {
                        updateQuantity(item.id, item.quantity + 1);
                      }}
                    >
                      +
                    </button>
                    <button
                      style={removeButtonStyle}
                      onMouseEnter={(e) => e.currentTarget.style.borderColor = '#c9627a'}
                      onMouseLeave={(e) => e.currentTarget.style.borderColor = 'rgba(201, 98, 122, 0.25)'}
                      onClick={() => {
                        removeItem(item.id);
                      }}
                    >
                      Удалить
                    </button>
                  </div>
                </div>
              </div>
            ))}

            <div style={footerStyle}>
              <div style={totalStyle}>
                <span style={totalLabelStyle}>Итого:</span>
                <span>{formatTotal(totalPrice())}</span>
              </div>
              <button
                style={checkoutButtonStyle}
                onMouseEnter={(e) => e.currentTarget.style.background = '#e8a0b0'}
                onMouseLeave={(e) => e.currentTarget.style.background = '#c9627a'}
                onClick={handleCheckout}
              >
                {user ? 'Оформить заказ' : 'Войти чтобы оформить'}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Cart;
