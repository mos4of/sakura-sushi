import React from 'react';

const About = () => {
  const aboutSectionStyle = {
    padding: '5rem 2rem',
    background: '#1a0a0e',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center'
  };

  const aboutTitleStyle = {
    textAlign: 'center',
    fontSize: '2.5rem',
    marginBottom: '1rem',
    color: '#e8a0b0',
    fontWeight: '700',
    letterSpacing: '-1px',
    position: 'relative',
    paddingBottom: '1.5rem'
  };

  const aboutTitleAfter = {
    content: '""',
    position: 'absolute',
    bottom: 0,
    left: '50%',
    transform: 'translateX(-50%)',
    width: '60px',
    height: '3px',
    background: '#c9627a',
    display: 'block'
  };

  const aboutTextStyle = {
    maxWidth: '800px',
    lineHeight: 2,
    color: '#d4a8b5',
    fontSize: '1.1rem',
    textAlign: 'center',
    marginBottom: '3rem'
  };

  const containerStyle = {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '3rem',
    maxWidth: '1200px',
    width: '100%'
  };

  const imageStyle = {
    width: '100%',
    maxWidth: '600px',
    height: '400px',
    objectFit: 'cover',
    borderRadius: '20px',
    border: '2px solid rgba(201, 98, 122, 0.25)',
    filter: 'brightness(0.85) saturate(0.9)',
    boxShadow: '0 20px 40px rgba(0,0,0,0.3)'
  };

  const textContainerStyle = {
    maxWidth: '800px',
    textAlign: 'center'
  };

  return (
    <section style={aboutSectionStyle}>
      <div style={containerStyle}>
        <div style={textContainerStyle}>
          <h2 style={aboutTitleStyle}>
            О ресторане
            <span style={aboutTitleAfter}></span>
          </h2>
          <p style={aboutTextStyle}>
            Добро пожаловать в «Сакуру» — место, где традиции японской кухни встречаются с современным подходом.
            Мы создали уютную атмосферу, наполненную духом Японии, чтобы каждый гость мог насладиться аутентичными вкусами.
            Наши повара с многолетним опытом готовят каждое блюдо с любовью и вниманием к деталям.
          </p>
        </div>
        <img
          src="https://images.unsplash.com/photo-1553163147-622ab57be1c7?w=800"
          alt="Интерьер ресторана"
          style={imageStyle}
        />
      </div>
    </section>
  );
};

export default About;
