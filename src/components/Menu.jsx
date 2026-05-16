import React, { useState } from 'react';

const menuData = [
  {
    persons: 4,
    price: 68,
    items: [
      { en: "Beef Tenderloin in Maggi Sauce", zh: "美極牛柳粒" },
      { en: "Steamed Tilapia", zh: "清蒸立魚" },
      { en: "Hand Shredded Chicken or Chicken with Salt", zh: "手撕雞或貴妃雞" },
      { en: "Stir Fried Fish Stomach with Hot Pepper", zh: "尖椒炒魚肚" },
      { en: "Clams with Fish in Soup in Chiu Chow Style", zh: "潮式方魚浸蜆" }
    ]
  },
  {
    persons: 4,
    price: 108,
    items: [
      { en: "Seafood and Fish Maw Thick Soup", zh: "海皇魚肚羹" },
      { en: "Squabs (2 Pcs)", zh: "乳鴿 2 隻" },
      { en: "Stir Fried Assorted Mushroom with Yam", zh: "鮮淮山炒雜菌" },
      { en: "Vancouver Crab in Maggi Sauce or with Scallion and Ginger (Whole)", zh: "美極或薑蔥溫蟹 1 隻" },
      { en: "Steamed Tilapia", zh: "清蒸立魚" }
    ]
  },
  {
    persons: 6,
    price: 188,
    items: [
      { en: "Crabmeat and Fish Maw Thick Soup", zh: "蟹肉魚肚羹" },
      { en: "Smoked Duck (Whole)", zh: "燻鴨 1 隻" },
      { en: "Pork Ribs with Red Fermented Beancurd", zh: "南乳骨" },
      { en: "Lobster in Maggi Sauce (4 lbs)", zh: "美極龍蝦 4 磅" },
      { en: "Eel (Half)", zh: "白鱔 半條" },
      { en: "Snow Pea Leaves with King Oyster Mushroom", zh: "王子菇扒豆苗" }
    ]
  },
  {
    persons: 6,
    price: 208,
    items: [
      { en: "Shark's Fin Thick Soup with Seafood", zh: "海皇大生翅" },
      { en: "Chicken with Salt (Whole)", zh: "貴妃雞 1 隻" },
      { en: "Abalone (6 Persons)", zh: "鮑魚(6位)" },
      { en: "Jumbo Crab with Salted Egg Yolk", zh: "金沙巨蟹" },
      { en: "Steamed Eel with Sun Dried Mandarin (Half)", zh: "陳皮蒸白鱔 半條" },
      { en: "Stir Fried Fish Stomach with XO Sauce", zh: "XO醬炒魚肚" }
    ]
  },
  {
    persons: 8,
    price: 238,
    items: [
      { en: "Crab Meat and Fish Maw Thick Soup", zh: "蟹肉魚肚羹" },
      { en: "Smoked Duck (Whole)", zh: "燻鴨 1 隻" },
      { en: "Deep Fried Shrimp with King Oyster Mushroom", zh: "油泡皇子菇蝦球" },
      { en: "Deep Fried Oyster (8 Pcs)", zh: "酥炸生蠔 8隻" },
      { en: "Stir Fried Assorted Mushroom with Yam", zh: "鮮淮山炒雜菌" },
      { en: "Eel (Half)", zh: "白鱔 半條" },
      { en: "Jumbo Shrimp with Scallion and Ginger (2 Pcs)", zh: "薑蔥大蝦 兩隻" },
      { en: "Jumbo Lobster with Scallion and Ginger (4 Lbs)", zh: "薑蔥大龍蝦 4磅" },
      { en: "Steamed Abalone with Sun Dried Mandarin ( Pcs)", zh: "陳皮蒸鮑魚 8隻" },
      { en: "Braise E-Fu Noodles", zh: "乾燒伊面" }
    ]
  }
];

const Menu = () => {
  const [hoveredCard, setHoveredCard] = useState(null);

  return (
    <section id="menu" style={styles.section} className="container">
      <h2 className="section-title">Signature Set Meals</h2>
      <p style={styles.description}>
        Gather your loved ones and enjoy our specially curated set meals, featuring our freshest seafood and traditional delicacies.
      </p>
      
      <div style={styles.grid}>
        {menuData.map((meal, index) => (
          <div 
            key={index} 
            className="glass-panel" 
            style={{
              ...styles.card,
              transform: hoveredCard === index ? 'translateY(-10px)' : 'none',
              boxShadow: hoveredCard === index ? '0 15px 40px rgba(232, 106, 51, 0.15)' : 'var(--glass-shadow)',
            }}
            onMouseEnter={() => setHoveredCard(index)}
            onMouseLeave={() => setHoveredCard(null)}
          >
            <div style={styles.cardHeader}>
              <div>
                <h3 style={styles.cardTitle}>{meal.persons} 位 <span style={styles.enTitle}>[{meal.persons} PERSONS]</span></h3>
              </div>
              <div style={styles.price}>
                <span style={styles.currency}>$</span>{meal.price}
              </div>
            </div>
            
            <ul style={styles.itemList}>
              {meal.items.map((item, i) => (
                <li key={i} style={styles.listItem}>
                  <div style={styles.zhText}>{item.zh}</div>
                  <div style={styles.enText}>{item.en}</div>
                </li>
              ))}
            </ul>
            <div style={styles.cardFooter}>
              <button className="btn btn-primary" style={styles.orderBtn}>Order Now</button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

const styles = {
  section: {
    paddingTop: '6rem',
    paddingBottom: '6rem',
  },
  description: {
    textAlign: 'center',
    maxWidth: '700px',
    margin: '0 auto 4rem auto',
    color: '#666',
    fontSize: '1.1rem',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
    gap: '2.5rem',
  },
  card: {
    padding: '2rem',
    display: 'flex',
    flexDirection: 'column',
    transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
    background: 'white', // override glass slightly for menu
    borderTop: '5px solid var(--primary-color)',
  },
  cardHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: '2rem',
    borderBottom: '1px dashed #E0E0E0',
    paddingBottom: '1rem',
  },
  cardTitle: {
    fontSize: '1.8rem',
    color: 'var(--text-dark)',
    margin: 0,
    fontFamily: "'Playfair Display', serif",
  },
  enTitle: {
    fontSize: '1rem',
    color: '#888',
    fontWeight: 'normal',
    fontFamily: "'Outfit', sans-serif",
  },
  price: {
    fontSize: '2.5rem',
    fontWeight: 700,
    color: 'var(--primary-dark)',
    fontFamily: "'Playfair Display', serif",
  },
  currency: {
    fontSize: '1.2rem',
    marginRight: '5px',
  },
  itemList: {
    listStyle: 'none',
    padding: 0,
    margin: 0,
    flexGrow: 1,
  },
  listItem: {
    marginBottom: '1.2rem',
  },
  zhText: {
    fontSize: '1.2rem',
    fontWeight: 600,
    color: 'var(--text-dark)',
    marginBottom: '2px',
  },
  enText: {
    fontSize: '0.9rem',
    color: '#666',
  },
  cardFooter: {
    marginTop: '2rem',
    paddingTop: '1.5rem',
    borderTop: '1px solid #F0F0F0',
    textAlign: 'center',
  },
  orderBtn: {
    width: '100%',
  }
};

export default Menu;
