import React, { useState } from 'react';
import { useCart } from './CartContext.jsx';
import { useAuth } from '../auth/AuthContext.jsx';

const Payment = ({ isOpen, orderNumber, onClose }) => {
  if (!isOpen) return null;

  const { items, totalPrice, formatTotal, clearCart } = useCart();
  const { user } = useAuth();
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [cardNumber, setCardNumber] = useState('');
  const [expiryDate, setExpiryDate] = useState('');
  const [cvv, setCvv] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentComplete, setPaymentComplete] = useState(false);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setErrors(prev => ({ ...prev, [name]: '' }));
    if (name === 'cardNumber') {
      const formatted = value.replace(/\D/g, '').slice(0, 16);
      setCardNumber(formatted);
    } else if (name === 'expiryDate') {
      const formatted = value.replace(/\D/g, '').slice(0, 4);
      if (formatted.length >= 2) {
        setExpiryDate(formatted.slice(0, 2) + '/' + formatted.slice(2));
      } else {
        setExpiryDate(formatted);
      }
    } else if (name === 'cvv') {
      setCvv(value.replace(/\D/g, '').slice(0, 3));
    } else {
      if (name === 'paymentMethod') {
        setPaymentMethod(value);
      }
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (paymentMethod === 'card') {
      if (!cardNumber || cardNumber.length < 16) {
        newErrors.cardNumber = 'Введите корректный номер карты';
      }
      if (!expiryDate || expiryDate.length < 5) {
        newErrors.expiryDate = 'Введите срок действия (MM/YY)';
      }
      if (!cvv || cvv.length < 3) {
        newErrors.cvv = 'Введите CVV';
      }
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsProcessing(true);

    setTimeout(() => {
      setIsProcessing(false);
      setPaymentComplete(true);
      clearCart();
    }, 2000);
  };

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
    maxWidth: '600px',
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

  const titleStyle = {
    fontSize: '1.8rem',
    marginBottom: '1.5rem',
    color: '#e8a0b0',
    fontWeight: '700'
  };

  const sectionTitleStyle = {
    fontSize: '1.2rem',
    marginBottom: '1rem',
    marginTop: '1.5rem',
    color: '#c9627a',
    fontWeight: '600'
  };

  const orderItemStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    padding: '0.5rem 0',
    borderBottom: '1px solid rgba(201, 98, 122, 0.15)'
  };

  const totalStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    fontSize: '1.3rem',
    fontWeight: 'bold',
    marginTop: '1rem',
    paddingTop: '1rem',
    borderTop: '2px solid #c9627a',
    color: '#fdf0f3'
  };

  const inputGroupStyle = {
    marginBottom: '1rem'
  };

  const labelStyle = {
    display: 'block',
    marginBottom: '0.5rem',
    fontSize: '0.9rem',
    color: '#d4a8b5'
  };

  const inputStyle = {
    width: '100%',
    padding: '0.9rem 1.2rem',
    background: '#2d1018',
    border: errors.cardNumber ? '1px solid #e8a0b0' : '1px solid rgba(201, 98, 122, 0.25)',
    borderRadius: '12px',
    color: '#fdf0f3',
    fontSize: '1rem',
    boxSizing: 'border-box',
    outline: 'none'
  };

  const radioGroupStyle = {
    display: 'flex',
    gap: '1rem',
    marginBottom: '1rem'
  };

  const radioLabelStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    cursor: 'pointer',
    color: '#fdf0f3'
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
    opacity: isProcessing ? 0.7 : 1,
    fontWeight: '500',
    marginTop: '1rem'
  };

  const errorStyle = {
    color: '#e8a0b0',
    fontSize: '0.875rem',
    marginTop: '0.25rem',
    textAlign: 'left'
  };

  const successStyle = {
    textAlign: 'center',
    padding: '2rem'
  };

  const checkmarkStyle = {
    fontSize: '4rem',
    color: '#c9627a',
    marginBottom: '1rem'
  };

  const successTitleStyle = {
    fontSize: '1.8rem',
    marginBottom: '1rem',
    color: '#e8a0b0'
  };

  const successTextStyle = {
    fontSize: '1rem',
    color: '#d4a8b5',
    marginBottom: '1rem',
    lineHeight: '1.5'
  };

  if (paymentComplete) {
    return (
      <div style={modalStyle}>
        <div style={cardStyle}>
          <div style={successStyle}>
            <div style={checkmarkStyle}>✓</div>
            <h2 style={successTitleStyle}>Оплата прошла успешно!</h2>
            <p style={successTextStyle}>Номер заказа: {orderNumber}</p>
            <p style={successTextStyle}>Спасибо за ваш заказ! Мы начали готовить ваши блюда.</p>
            <p style={successTextStyle}>Время доставки: 30-45 минут</p>
            <button
              style={buttonStyle}
              onClick={onClose}
            >
              Закрыть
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

        <h2 style={titleStyle}>Оплата заказа №{orderNumber}</h2>

        <div style={{ ...sectionTitleStyle, fontSize: '1rem', color: '#d4a8b5' }}>
          Клиент: {user?.name || user?.email}
        </div>

        <h3 style={sectionTitleStyle}>Состав заказа:</h3>
        {items.map(item => (
          <div key={item.id} style={orderItemStyle}>
            <span>{item.name} × {item.quantity}</span>
            <span>{formatTotal(totalPrice())}</span>
          </div>
        ))}

        <div style={totalStyle}>
          <span>Итого:</span>
          <span>{formatTotal(totalPrice())}</span>
        </div>

        <h3 style={sectionTitleStyle}>Способ оплаты:</h3>
        <div style={radioGroupStyle}>
          <label style={radioLabelStyle}>
            <input
              type="radio"
              name="paymentMethod"
              value="card"
              checked={paymentMethod === 'card'}
              onChange={handleChange}
            />
            Карта
          </label>
          <label style={radioLabelStyle}>
            <input
              type="radio"
              name="paymentMethod"
              value="cash"
              checked={paymentMethod === 'cash'}
              onChange={handleChange}
            />
            Наличные
          </label>
        </div>

        {paymentMethod === 'card' && (
          <>
            <div style={inputGroupStyle}>
              <label style={labelStyle}>Номер карты</label>
              <input
                type="text"
                name="cardNumber"
                value={cardNumber}
                onChange={handleChange}
                placeholder="1234 5678 9012 3456"
                style={inputStyle}
              />
              {errors.cardNumber && <span style={errorStyle}>{errors.cardNumber}</span>}
            </div>

            <div style={{ display: 'flex', gap: '1rem' }}>
              <div style={{ flex: 1 }}>
                <div style={inputGroupStyle}>
                  <label style={labelStyle}>Срок действия</label>
                  <input
                    type="text"
                    name="expiryDate"
                    value={expiryDate}
                    onChange={handleChange}
                    placeholder="MM/YY"
                    style={inputStyle}
                  />
                  {errors.expiryDate && <span style={errorStyle}>{errors.expiryDate}</span>}
                </div>
              </div>
              <div style={{ flex: 1 }}>
                <div style={inputGroupStyle}>
                  <label style={labelStyle}>CVV</label>
                  <input
                    type="password"
                    name="cvv"
                    value={cvv}
                    onChange={handleChange}
                    placeholder="123"
                    style={inputStyle}
                  />
                  {errors.cvv && <span style={errorStyle}>{errors.cvv}</span>}
                </div>
              </div>
            </div>
          </>
        )}

        {paymentMethod === 'cash' && (
          <div style={{ ...inputGroupStyle, padding: '1rem', background: '#2d1018', borderRadius: '12px' }}>
            <p style={{ color: '#d4a8b5', margin: 0 }}>
              Вы оплатите наличными при получении заказа.
            </p>
          </div>
        )}

        <button
          style={buttonStyle}
          onClick={handleSubmit}
          disabled={isProcessing}
        >
          {isProcessing ? 'Обработка...' : `Оплатить ${formatTotal(totalPrice())}`}
        </button>
      </div>
    </div>
  );
};

export default Payment;
