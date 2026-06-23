import React, { useState } from 'react';
import { useCart } from './CartContext.jsx';
import { useAuth } from '../auth/AuthContext.jsx';

const OrderModal = ({ isOpen, onClose, onPayment }) => {
  const { clearCart } = useCart();
  const { user } = useAuth();
  const [formState, setFormState] = useState({
    address: '',
    phone: '',
    comment: ''
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [orderNumber, setOrderNumber] = useState('');

  if (!isOpen) return null;

  const modalStyle = {
    display: 'flex',
    position: 'fixed',
    top: 0,
    left: 0,
    width: '100vw',
    height: '100vh',
    backgroundColor: 'rgba(0,0,0,0.5)',
    backdropFilter: 'blur(5px)',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1000
  };

  const cardStyle = {
    background: '#1a0a0e',
    border: '1px solid rgba(201, 98, 122, 0.25)',
    color: '#fdf0f3',
    borderRadius: '24px',
    width: '90%',
    maxWidth: '500px',
    maxHeight: '90vh',
    overflowY: 'auto',
    position: 'relative',
    boxShadow: '0 10px 30px rgba(0,0,0,0.5)',
    padding: '2rem'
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

  const headerStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '2rem',
    paddingBottom: '1rem',
    borderBottom: '1px solid rgba(201, 98, 122, 0.25)'
  };

  const titleStyle = {
    fontSize: '1.8rem',
    margin: 0,
    color: '#e8a0b0',
    fontWeight: '700'
  };

  const inputStyle = {
    width: '100%',
    padding: '0.9rem 1.2rem',
    margin: '0.5rem 0 1.5rem 0',
    background: '#2d1018',
    border: '1px solid rgba(201, 98, 122, 0.25)',
    borderRadius: '12px',
    color: '#fdf0f3',
    fontSize: '1rem',
    boxSizing: 'border-box',
    outline: 'none'
  };

  const errorStyle = {
    color: '#e8a0b0',
    fontSize: '0.875rem',
    marginTop: '0.25rem',
    textAlign: 'left'
  };

  const buttonStyle = {
    width: '100%',
    padding: '0.75rem',
    background: '#c9627a',
    border: 'none',
    color: '#fff',
    fontSize: '1rem',
    borderRadius: '12px',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    fontWeight: '500',
    marginTop: '1rem',
    opacity: isSubmitting ? 0.7 : 1
  };

  const successCardStyle = {
    background: '#1a0a0e',
    border: '1px solid rgba(201, 98, 122, 0.25)',
    color: '#fdf0f3',
    borderRadius: '24px',
    width: '90%',
    maxWidth: '400px',
    textAlign: 'center',
    padding: '2rem',
    position: 'relative',
    boxShadow: '0 10px 30px rgba(0,0,0,0.5)'
  };

  const successContentStyle = {
    padding: '2rem'
  };

  const checkmarkStyle = {
    fontSize: '4rem',
    color: '#c9627a',
    marginBottom: '1.5rem'
  };

  const successTitleStyle = {
    fontSize: '1.8rem',
    marginBottom: '1rem',
    color: '#e8a0b0'
  };

  const successTextStyle = {
    fontSize: '1rem',
    color: '#d4a8b5',
    marginBottom: '1.5rem',
    lineHeight: '1.5'
  };

  const successButtonStyle = {
    ...buttonStyle,
    background: '#e8a0b0',
    color: '#1a0a0e',
    marginTop: '1.5rem'
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormState(prev => ({ ...prev, [name]: value }));
    setErrors(prev => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setErrors({});

    let isValid = true;
    const newErrors = {};

    if (!formState.address.trim()) {
      newErrors.address = 'Введите адрес доставки';
      isValid = false;
    }
    if (!formState.phone.trim()) {
      newErrors.phone = 'Введите телефон';
      isValid = false;
    }
    const phoneDigits = formState.phone.replace(/\D/g, '');
    if (phoneDigits.length < 10) {
      newErrors.phone = 'Введите корректный телефон';
      isValid = false;
    }

    setErrors(newErrors);

    if (!isValid) return;

    setIsSubmitting(true);

    setTimeout(() => {
      const randomOrderNumber = Math.floor(1000 + Math.random() * 9000).toString();
      setOrderNumber(randomOrderNumber);
      setShowSuccess(true);
      setIsSubmitting(false);
      clearCart();
    }, 1500);
  };

  if (showSuccess) {
    return (
      <div style={modalStyle}>
        <div style={successCardStyle}>
          <button style={closeButtonStyle} onClick={onClose}>×</button>
          <div style={successContentStyle}>
            <div style={checkmarkStyle}>✓</div>
            <h2 style={successTitleStyle}>Заказ оформлен!</h2>
            <p style={successTextStyle}>Номер вашего заказа: <strong>{orderNumber}</strong></p>
            <p style={successTextStyle}>Для завершения заказа требуется оплата.</p>
            <button
              style={successButtonStyle}
              onClick={() => onPayment(orderNumber)}
            >
              Перейти к оплате
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={modalStyle} onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div style={cardStyle} onClick={e => e.stopPropagation()}>
        <button style={closeButtonStyle} onClick={onClose}>×</button>

        <div style={headerStyle}>
          <h2 style={titleStyle}>Оформление заказа</h2>
        </div>

        <form onSubmit={handleSubmit} style={{ padding: '0 2rem 2rem' }}>
          <div>
            <label htmlFor="address" style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500', color: '#d4a8b5' }}>
              Адрес доставки
            </label>
            <input
              type="text"
              id="address"
              name="address"
              placeholder="Улица, дом, квартира"
              value={formState.address}
              onChange={handleChange}
              style={inputStyle}
            />
            {errors.address && <span style={errorStyle}>{errors.address}</span>}
          </div>

          <div>
            <label htmlFor="phone" style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500', color: '#d4a8b5' }}>
              Номер телефона
            </label>
            <input
              type="tel"
              id="phone"
              name="phone"
              placeholder="+380 (__) ___-__-__"
              value={formState.phone}
              onChange={handleChange}
              style={inputStyle}
            />
            {errors.phone && <span style={errorStyle}>{errors.phone}</span>}
          </div>

          <div>
            <label htmlFor="comment" style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500', color: '#d4a8b5' }}>
              Комментарий к заказу (опционально)
            </label>
            <textarea
              id="comment"
              name="comment"
              placeholder="Например: позвонить за 10 минут до прибытия"
              value={formState.comment}
              onChange={handleChange}
              style={{
                ...inputStyle,
                height: '80px',
                resize: 'vertical'
              }}
            />
          </div>

          <button type="submit" style={buttonStyle} disabled={isSubmitting}>
            {isSubmitting ? 'Оформление...' : 'Подтвердить заказ →'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default OrderModal;
