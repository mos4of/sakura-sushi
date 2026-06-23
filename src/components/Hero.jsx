import React, { useState, useEffect, useRef } from 'react';

const Hero = () => {
  const [visible, setVisible] = useState(false);
  const ref = useRef();

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
          }
        });
      },
      { threshold: 0.1 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, []);

  const heroStyle = {
    position: 'relative',
    overflow: 'hidden',
    minHeight: '100vh',
    padding: '0',
    textAlign: 'center',
    transition: 'opacity 0.6s ease-out, transform 0.6s ease-out',
    background: '#1a0a0e',
    color: '#fdf0f3',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    opacity: visible ? 1 : 0,
    transform: visible ? 'translateY(0)' : 'translateY(20px)'
  };

  const titleStyle = {
    fontSize: '5rem',
    marginBottom: '1rem',
    color: '#fdf0f3',
    fontWeight: 800,
    letterSpacing: '-2px',
    textShadow: '0 4px 20px rgba(0,0,0,0.3)'
  };

  const sloganStyle = {
    fontSize: '1.4rem',
    marginBottom: '2rem',
    color: '#e8a0b0',
    fontWeight: 300,
    letterSpacing: '1px'
  };

  const japaneseTextStyle = {
    fontSize: '0.9rem',
    color: '#fdf0f3',
    opacity: 0.5,
    marginBottom: '3rem',
    letterSpacing: '2px',
    fontWeight: '300'
  };

  const buttonStyle = {
    background: 'transparent',
    color: '#e8a0b0',
    border: '2px solid #e8a0b0',
    padding: '1rem 3rem',
    fontSize: '1.1rem',
    borderRadius: '50px',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    textTransform: 'uppercase',
    letterSpacing: '1px',
    fontWeight: '500'
  };

  const videoStyle = {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    zIndex: 0
  };

  const overlayStyle = {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    background: 'rgba(0, 0, 0, 0.55)',
    zIndex: 1
  };

  const gradientOverlayStyle = {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    background: 'linear-gradient(135deg, rgba(26,10,14,0.7) 0%, rgba(201,98,122,0.15) 100%)',
    zIndex: 2
  };

  const heroContentStyle = {
    position: 'relative',
    zIndex: 3,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    padding: '0 2rem'
  };

  return (
    <section ref={ref} style={heroStyle}>
      <video autoPlay muted loop playsInline style={videoStyle}>
        <source src="https://cdn.pixabay.com/video/2021/09/30/90794-627494289_large.mp4" type="video/mp4" />
      </video>
      <div style={overlayStyle} />
      <div style={gradientOverlayStyle} />
      <div style={heroContentStyle}>
        <h1 style={titleStyle}>Сакура — ресторан японской кухни</h1>
        <p style={sloganStyle}>Аутентичные блюда, привезённые прямо из Японии</p>
        <p style={japaneseTextStyle}>本格的な日本料理</p>
        <button
          style={buttonStyle}
          onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
          onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
        >
          Забронировать стол
        </button>
      </div>
    </section>
  );
};

export default Hero;
