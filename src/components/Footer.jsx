import React from 'react';

const Footer = () => {
  const footerStyle = {
    background: '#0d0508',
    borderTop: '1px solid rgba(201, 98, 122, 0.25)',
    padding: '3rem 2rem 2rem',
    textAlign: 'center',
    color: '#d4a8b5'
  };

  const footerTextStyle = {
    margin: '0.5rem 0',
    fontSize: '0.95rem',
    lineHeight: '1.8'
  };

  const footerHighlightStyle = {
    color: '#e8a0b0',
    fontWeight: '500'
  };

  const copyrightStyle = {
    marginTop: '2rem',
    paddingTop: '1.5rem',
    borderTop: '1px solid rgba(201, 98, 122, 0.15)',
    fontSize: '0.85rem',
    color: '#d4a8b5',
    opacity: 0.8
  };

  return (
    <footer style={footerStyle}>
      <p style={footerTextStyle}>
        📍 <span style={footerHighlightStyle}>Адрес:</span> ул. Сакура, 123, г. Киев
      </p>
      <p style={footerTextStyle}>
        📞 <span style={footerHighlightStyle}>Телефон:</span> +380 (99) 123-45-67
      </p>
      <p style={footerTextStyle}>
        🕐 <span style={footerHighlightStyle}>Режим работы:</span> Пн-Вс: 11:00 - 23:00
      </p>
      <p style={footerTextStyle}>
        ✉️ <span style={footerHighlightStyle}>Email:</span> info@sakura-sushi.ua
      </p>
      <div style={copyrightStyle}>
        © 2025 桜 Сакура. Все права защищены.
      </div>
    </footer>
  );
};

export default Footer;
