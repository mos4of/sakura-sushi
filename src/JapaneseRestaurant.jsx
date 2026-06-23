import React, { useState, useEffect, useRef } from 'react';

const JapaneseRestaurant = () => {
  const [hoveredItem, setHoveredItem] = useState(null);
  const [visibleSections, setVisibleSections] = useState({
    hero: false,
    menu: false,
    about: false,
    footer: false
  });

  const heroRef = useRef();
  const menuRef = useRef();
  const aboutRef = useRef();
  const footerRef = useRef();

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (entry.target === heroRef.current) {
              setVisibleSections((prev) => ({ ...prev, hero: true }));
            }
            if (entry.target === menuRef.current) {
              setVisibleSections((prev) => ({ ...prev, menu: true }));
            }
            if (entry.target === aboutRef.current) {
              setVisibleSections((prev) => ({ ...prev, about: true }));
            }
            if (entry.target === footerRef.current) {
              setVisibleSections((prev) => ({ ...prev, footer: true }));
            }
          }
        });
      },
      { threshold: 0.1 }
    );

    if (heroRef.current) observer.observe(heroRef.current);
    if (menuRef.current) observer.observe(menuRef.current);
    if (aboutRef.current) observer.observe(aboutRef.current);
    if (footerRef.current) observer.observe(footerRef.current);

    return () => {
      if (heroRef.current) observer.unobserve(heroRef.current);
      if (menuRef.current) observer.unobserve(menuRef.current);
      if (aboutRef.current) observer.unobserve(aboutRef.current);
      if (footerRef.current) observer.unobserve(footerRef.current);
    };
  }, []);

  const menuItems = [
    {
      id: 1,
      name: 'Суши Ассорти',
      description: 'Свежий лосось, тунец и угри с рисом и нори',
      price: '299 ₴',
      emoji: '🍣'
    },
    {
      id: 2,
      name: 'Рамен Тонкоцу',
      description: 'Богатый бульон из свиных костей с лапшой и яйцом',
      price: '249 ₴',
      emoji: '🍜'
    },
    {
      id: 3,
      name: 'Темпура Смесь',
      description: 'Хрустящие овощи и креветки в легком тесте',
      price: '269 ₴',
      emoji: '🍤'
    },
    {
      id: 4,
      name: 'Онигири с Лососем',
      description: 'Треугольные рисовые шарики с лососем и водорослями',
      price: '199 ₴',
      emoji: '🍙'
    }
  ];

  // Removed baseSectionStyle as we now handle opacity and transform per section

  const heroStyle = {
    padding: '4rem 2rem',
    textAlign: 'center',
    transition: 'opacity 0.6s ease-out, transform 0.6s ease-out',
    background: '#0a0a0a',
    color: '#fff',
    minHeight: '80vh',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    opacity: visibleSections.hero ? 1 : 0,
    transform: visibleSections.hero ? 'translateY(0)' : 'translateY(20px)'
  };

  const titleStyle = {
    fontSize: '3.5rem',
    marginBottom: '1rem',
    color: '#e63946',
    fontWeight: 800,
    letterSpacing: '-1px'
  };

  const sloganStyle = {
    fontSize: '1.5rem',
    marginBottom: '2rem',
    color: '#d4a843',
    fontWeight: 300
  };

  const buttonStyle = {
    background: '#e63946',
    color: '#fff',
    border: 'none',
    padding: '1rem 2.5rem',
    fontSize: '1.1rem',
    borderRadius: '50px',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    boxShadow: '0 4px 15px rgba(230, 57, 70, 0.3)'
  };

  const menuSectionStyle = {
    padding: '4rem 2rem',
    textAlign: 'center',
    transition: 'opacity 0.6s ease-out, transform 0.6s ease-out',
    background: '#111',
    color: '#fff',
    opacity: visibleSections.menu ? 1 : 0,
    transform: visibleSections.menu ? 'translateY(0)' : 'translateY(20px)'
  };

  const menuTitleStyle = {
    fontSize: '2.8rem',
    marginBottom: '3rem',
    color: '#e63946'
  };

  const menuGridStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
    gap: '2rem',
    maxWidth: '1200px',
    margin: '0 auto'
  };

  const cardStyle = {
    background: 'rgba(255, 255, 255, 0.05)',
    borderRadius: '20px',
    padding: '2rem',
    transition: 'all 0.4s ease',
    border: '1px solid rgba(230, 57, 70, 0.2)',
    transform: 'translateY(0)',
    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)'
  };

  const cardHoverStyle = {
    transform: 'translateY(-10px)',
    boxShadow: '0 12px 25px rgba(0, 0, 0, 0.15)',
    borderColor: '#e63946'
  };

  const cardContentStyle = {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    textAlign: 'center'
  };

  const emojiStyle = {
    fontSize: '3rem',
    marginBottom: '1.5rem'
  };

  const cardTitleStyle = {
    fontSize: '1.8rem',
    marginBottom: '0.5rem',
    color: '#d4a843'
  };

  const cardDescriptionStyle = {
    fontSize: '1.1rem',
    color: '#ccc',
    marginBottom: '1.5rem',
    lineHeight: '1.6'
  };

  const cardPriceStyle = {
    fontSize: '1.4rem',
    fontWeight: 600,
    color: '#e63946'
  };

  const aboutSectionStyle = {
    padding: '4rem 2rem',
    textAlign: 'center',
    transition: 'opacity 0.6s ease-out, transform 0.6s ease-out',
    background: '#0a0a0a',
    color: '#fff',
    maxWidth: '800px',
    margin: '0 auto',
    opacity: visibleSections.about ? 1 : 0,
    transform: visibleSections.about ? 'translateY(0)' : 'translateY(20px)'
  };

  const aboutTitleStyle = {
    fontSize: '2.5rem',
    marginBottom: '1.5rem',
    color: '#e63946'
  };

  const aboutTextStyle = {
    fontSize: '1.2rem',
    lineHeight: '1.8',
    color: '#ddd',
    maxWidth: '600px',
    margin: '0 auto'
  };

  const footerStyle = {
    padding: '4rem 2rem',
    textAlign: 'center',
    transition: 'opacity 0.6s ease-out, transform 0.6s ease-out',
    background: '#111',
    color: '#ccc',
    fontSize: '1rem',
    opacity: visibleSections.footer ? 1 : 0,
    transform: visibleSections.footer ? 'translateY(0)' : 'translateY(20px)'
  };

  const footerTextStyle = {
    margin: '0.5rem 0',
    color: '#ccc'
  };

  const footerHighlightStyle = {
    color: '#e63946',
    fontWeight: 600
  };

  return (
    <div>
      <section ref={heroRef} style={heroStyle}>
        <h1 style={titleStyle}>Сакура Суши</h1>
        <p style={sloganStyle}>Аутентичная японская кухня в сердце города</p>
        <button style={buttonStyle} onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.05)'} onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}>
          Забронировать стол
        </button>
      </section>

      <section ref={menuRef} style={menuSectionStyle}>
        <h2 style={menuTitleStyle}>Наше Меню</h2>
        <div style={menuGridStyle}>
          {menuItems.map((item) => {
            const isHovered = hoveredItem === item.id;
            const cardStyleCombined = {
              ...cardStyle,
              ...(isHovered ? cardHoverStyle : {})
            };
            return (
              <div
                key={item.id}
                style={cardStyleCombined}
                onMouseEnter={() => setHoveredItem(item.id)}
                onMouseLeave={() => setHoveredItem(null)}
              >
                <div style={cardContentStyle}>
                  <div style={emojiStyle}>{item.emoji}</div>
                  <h3 style={cardTitleStyle}>{item.name}</h3>
                  <p style={cardDescriptionStyle}>{item.description}</p>
                  <p style={cardPriceStyle}>{item.price}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section ref={aboutRef} style={aboutSectionStyle}>
        <h2 style={aboutTitleStyle}>О Нас</h2>
        <p style={aboutTextStyle}>
          В нашем ресторане мы сочетаем традиции японской кухни с современным подходом к гастрономии.
          Каждое блюдо готовится из свежайших ингредиентов, доставляемых напрямую с рынков Токио и Осаки.
          Атмосфера заведения пропитана духом Японии: минималистичный дизайн, тихая музыка и внимательное обслуживание
          создают идеальное место для ужина с близкими или деловой встречи.
          Мы верим, что еда должна быть не только вкусной, но и красивой, поэтому каждое блюдо подается как произведение искусства.
        </p>
      </section>

      <section ref={footerRef} style={footerStyle}>
        <p style={footerTextStyle}>
          <span style={footerHighlightStyle}>Адрес:</span> ул. Сакуры, 12, Киев, Украина
        </p>
        <p style={footerTextStyle}>
          <span style={footerHighlightStyle}>Телефон:</span> +380 (44) 123-45-67
        </p>
        <p style={footerTextStyle}>
          <span style={footerHighlightStyle}>Часы работы:</span> Пн-Вс: 12:00 - 23:00
        </p>
      </section>
    </div>
  );
};

export default JapaneseRestaurant;