import React from 'react';
import { useCart } from './order/CartContext.jsx';

const Menu = () => {
  const { addItem } = useCart();

  const menuItems = [
    {
      id: 1,
      name: 'Суши Ассорти',
      description: 'Свежий лосось, тунец и угри с рисом и нори',
      price: '299 ₴',
      emoji: '🍣',
      imageUrl: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=400'
    },
    {
      id: 2,
      name: 'Рамен Тонкоцу',
      description: 'Богатый бульон из свиных костей с лапшой и яйцом',
      price: '249 ₴',
      emoji: '🍜',
      imageUrl: 'https://images.unsplash.com/photo-1569563547747-fd1e83e1f0a8?w=400'
    },
    {
      id: 3,
      name: 'Темпура Смесь',
      description: 'Хрустящие овощи и креветки в легком тесте',
      price: '269 ₴',
      emoji: '🍤',
      imageUrl: 'https://images.unsplash.com/photo-1615361200141-f45040f367be?w=400'
    },
    {
      id: 4,
      name: 'Онигири с Лососем',
      description: 'Треугольные рисовые шарики с лососем и водорослями',
      price: '199 ₴',
      emoji: '🍙',
      imageUrl: 'https://images.unsplash.com/photo-1617196034183-421b4040ed20?w=400'
    },
    {
      id: 5,
      name: 'Мисо Суп',
      description: 'Традиционный японский суп с тофу и водорослями',
      price: '129 ₴',
      emoji: '🍲',
      imageUrl: 'https://images.unsplash.com/photo-1547928576-b8156be0c2a8?w=400'
    },
    {
      id: 6,
      name: 'Гедза (Димсам)',
      description: 'Пельмени с свининой и овощами на пару',
      price: '179 ₴',
      emoji: '🥟',
      imageUrl: 'https://images.unsplash.com/photo-1496116218417-1a781b1c416c?w=400'
    },
    {
      id: 7,
      name: 'Чикен Тендон',
      description: 'Кусочки курицы в сладком соусе на рисе',
      price: '229 ₴',
      emoji: '🍗',
      imageUrl: 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=400'
    },
    {
      id: 8,
      name: 'Салат с Тунцом',
      description: 'Свежий тунец с авокадо и овощами',
      price: '189 ₴',
      emoji: '🥗',
      imageUrl: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400'
    },
    {
      id: 9,
      name: 'Якитори',
      description: 'Куриные шашлычки с соусом терияки',
      price: '159 ₴',
      emoji: '🍢',
      imageUrl: 'https://images.unsplash.com/photo-1555939600-2539ebd190fd?w=400'
    },
    {
      id: 10,
      name: 'Тяхо-Гёдза',
      description: 'Жареные пельмени с соусом для макания',
      price: '169 ₴',
      emoji: '🥢',
      imageUrl: 'https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?w=400'
    },
    {
      id: 11,
      name: 'Кимчи',
      description: 'Кислая капуста традиционного приготовления',
      price: '99 ₴',
      emoji: '🥬',
      imageUrl: 'https://images.unsplash.com/photo-1583224964978-0c63a8a9e1e9?w=400'
    },
    {
      id: 12,
      name: 'Моти с Азuki',
      description: 'Сладкие рисовые пирожки с красной фасолью',
      price: '139 ₴',
      emoji: '🍡',
      imageUrl: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400'
    }
  ];

  const menuSectionStyle = {
    padding: '5rem 2rem',
    background: '#2d1018'
  };

  const menuTitleStyle = {
    textAlign: 'center',
    fontSize: '2.5rem',
    marginBottom: '3rem',
    color: '#e8a0b0',
    fontWeight: '700',
    letterSpacing: '-1px'
  };

  const menuGridStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
    gap: '2rem',
    maxWidth: '1400px',
    margin: '0 auto'
  };

  const cardStyle = {
    background: '#2d1018',
    borderRadius: '20px',
    overflow: 'hidden',
    border: '1px solid rgba(201, 98, 122, 0.25)',
    transition: 'all 0.3s ease',
    cursor: 'pointer'
  };

  const cardHoverStyle = {
    borderColor: '#c9627a',
    transform: 'translateY(-8px)',
    boxShadow: '0 20px 40px rgba(201, 98, 122, 0.2)'
  };

  const imageStyle = {
    width: '100%',
    height: '220px',
    objectFit: 'cover',
    filter: 'brightness(0.9) saturate(1.1)',
    transition: 'filter 0.3s ease'
  };

  const cardContentStyle = {
    padding: '1.5rem'
  };

  const emojiStyle = {
    fontSize: '2.5rem',
    marginBottom: '0.5rem',
    display: 'block'
  };

  const cardTitleStyle = {
    fontSize: '1.4rem',
    margin: '0 0 0.5rem 0',
    color: '#e8a0b0',
    fontWeight: '600'
  };

  const cardDescriptionStyle = {
    fontSize: '0.95rem',
    color: '#d4a8b5',
    lineHeight: '1.6',
    marginBottom: '1rem'
  };

  const cardPriceStyle = {
    fontSize: '1.5rem',
    color: '#c9627a',
    fontWeight: '700',
    marginBottom: '1rem'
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
    fontWeight: '500'
  };

  const buttonAddedStyle = {
    background: '#e8a0b0',
    color: '#1a0a0e'
  };

  return (
    <section style={menuSectionStyle}>
      <h2 style={menuTitleStyle}>Наше меню</h2>
      <div style={menuGridStyle}>
        {menuItems.map((item) => (
          <div
            key={item.id}
            style={cardStyle}
            onMouseEnter={(e) => {
              Object.assign(e.currentTarget.style, cardHoverStyle);
            }}
            onMouseLeave={(e) => {
              Object.assign(e.currentTarget.style, {
                borderColor: 'rgba(201, 98, 122, 0.25)',
                transform: 'translateY(0)',
                boxShadow: 'none'
              });
            }}
          >
            <img
              src={item.imageUrl}
              alt={item.name}
              style={imageStyle}
            />
            <div style={cardContentStyle}>
              <span style={emojiStyle}>{item.emoji}</span>
              <h3 style={cardTitleStyle}>{item.name}</h3>
              <p style={cardDescriptionStyle}>{item.description}</p>
              <p style={cardPriceStyle}>{item.price}</p>
              <button
                style={buttonStyle}
                onClick={(event) => {
                  addItem(item);
                  const button = event.currentTarget;
                  const originalText = button.textContent;
                  button.textContent = 'Добавлено ✓';
                  Object.assign(button.style, buttonAddedStyle);
                  setTimeout(() => {
                    button.textContent = originalText;
                    Object.assign(button.style, buttonStyle);
                  }, 1500);
                }}
              >
                В корзину
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Menu;
