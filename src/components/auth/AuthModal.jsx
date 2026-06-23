import React, { useState } from 'react';
import { useAuth } from './AuthContext.jsx';

const AuthModal = ({ isOpen, onClose, onSuccess }) => {
  const { login, register, user } = useAuth();
  const [tab, setTab] = useState('register');
  const [formState, setFormState] = useState({
    email: '',
    password: '',
    name: '',
    confirmPassword: ''
  });
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormState(prev => ({ ...prev, [name]: value }));
    setErrors(prev => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors({});

    let isValid = true;
    const newErrors = {};

    if (tab === 'login') {
      if (!formState.email.includes('@')) {
        newErrors.email = 'Введите корректный email';
        isValid = false;
      }
      if (formState.password.length < 6) {
        newErrors.password = 'Пароль должен быть длиннее 6 символов';
        isValid = false;
      }
    } else {
      if (!formState.name.trim()) {
        newErrors.name = 'Введите имя';
        isValid = false;
      }
      if (!formState.email.includes('@')) {
        newErrors.email = 'Введите корректный email';
        isValid = false;
      }
      if (formState.password.length < 6) {
        newErrors.password = 'Пароль должен быть длиннее 6 символов';
        isValid = false;
      }
      if (formState.password !== formState.confirmPassword) {
        newErrors.confirmPassword = 'Пароли не совпадают';
        isValid = false;
      }
    }

    setErrors(newErrors);

    if (!isValid) return;

    try {
      if (tab === 'login') {
        await login(formState.email, formState.password);
      } else {
        await register(formState.name, formState.email, formState.password);
      }
      setSuccess(true);
      if (onSuccess) {
        onSuccess();
      }
      setTimeout(() => {
        onClose();
        setSuccess(false);
      }, 1500);
    } catch (err) {
      if (tab === 'login') {
        setErrors({ email: err.message || 'Неверный email или пароль' });
      } else {
        setErrors({ email: err.message || 'Пользователь с таким email уже существует' });
      }
    }
  };

  if (success && !user) {
    return null;
  }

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
    maxWidth: '400px',
    maxHeight: '90vh',
    overflowY: 'auto',
    position: 'relative',
    boxShadow: '0 10px 30px rgba(0,0,0,0.5)',
    padding: '3rem'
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

  const tabContainerStyle = {
    display: 'flex',
    marginBottom: '2rem',
    borderBottom: '1px solid rgba(201, 98, 122, 0.25)'
  };

  const tabStyle = {
    flex: 1,
    padding: '0.75rem 1.5rem',
    background: tab === 'register' ? '#c9627a' : 'transparent',
    border: 'none',
    color: tab === 'register' ? '#fff' : '#d4a8b5',
    cursor: 'pointer',
    fontSize: '1rem',
    borderRadius: '50px 50px 0 0',
    transition: 'all 0.3s ease',
    fontWeight: '500'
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
    transition: 'border-color 0.3s ease',
    outline: 'none'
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
    padding: '2rem',
    color: '#d4a8b5'
  };

  return (
    <div style={modalStyle} onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div style={cardStyle} onClick={e => e.stopPropagation()}>
        <button style={closeButtonStyle} onClick={onClose}>×</button>

        {success ? (
          <div style={successStyle}>
            <h2 style={{ fontSize: '1.8rem', marginBottom: '1rem', color: '#c9627a' }}>Успешно!</h2>
            <p>{tab === 'login' ? 'Вы вошли в систему' : 'Регистрация завершена'}</p>
          </div>
        ) : (
          <>
            <div style={tabContainerStyle}>
              <button
                style={tabStyle}
                onClick={() => setTab('login')}
              >
                Вход
              </button>
              <button
                style={tabStyle}
                onClick={() => setTab('register')}
              >
                Регистрация
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              {tab === 'login' ? (
                <>
                  <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    value={formState.email}
                    onChange={handleChange}
                    style={inputStyle}
                  />
                  {errors.email && <span style={errorStyle}>{errors.email}</span>}

                  <input
                    type="password"
                    name="password"
                    placeholder="Пароль"
                    value={formState.password}
                    onChange={handleChange}
                    style={inputStyle}
                  />
                  {errors.password && <span style={errorStyle}>{errors.password}</span>}
                </>
              ) : (
                <>
                  <input
                    type="text"
                    name="name"
                    placeholder="Имя"
                    value={formState.name}
                    onChange={handleChange}
                    style={inputStyle}
                  />
                  {errors.name && <span style={errorStyle}>{errors.name}</span>}

                  <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    value={formState.email}
                    onChange={handleChange}
                    style={inputStyle}
                  />
                  {errors.email && <span style={errorStyle}>{errors.email}</span>}

                  <input
                    type="password"
                    name="password"
                    placeholder="Пароль"
                    value={formState.password}
                    onChange={handleChange}
                    style={inputStyle}
                  />
                  {errors.password && <span style={errorStyle}>{errors.password}</span>}

                  <input
                    type="password"
                    name="confirmPassword"
                    placeholder="Подтвердите пароль"
                    value={formState.confirmPassword}
                    onChange={handleChange}
                    style={inputStyle}
                  />
                  {errors.confirmPassword && <span style={errorStyle}>{errors.confirmPassword}</span>}
                </>
              )}

              <button type="submit" style={buttonStyle}>
                {tab === 'login' ? 'Войти' : 'Зарегистрироваться'}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
};

export default AuthModal;
