import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';

const setMenuPricing = [
  { dishes: 3, price: 36.95 },
  { dishes: 4, price: 45.95 },
  { dishes: 5, price: 54.50 }
];

const setMenuItems = [
  { id: 1, en: "Steamed Pork Belly with Miso", zh: "麵豉蒸五花腩" },
  { id: 2, en: "Pork Belly w/ Lotus Roots in Red Fermented Beancurd", zh: "南乳藕片炒五花腩" },
  { id: 3, en: "Salt and Chilly Pepper Fried Pork Ribs", zh: "椒鹽肉排" },
  { id: 4, en: "Pork Ribs with Peking Sauce", zh: "京都肉排" },
  { id: 5, en: "Beef with Bitter Melon", zh: "涼瓜牛肉" },
  { id: 6, en: "Beef with Mushrooms", zh: "蘑菇牛肉" },
  { id: 7, en: "Satay Beef with Mustard Greens", zh: "沙爹芥蘭牛肉" },
  { id: 8, en: "Sweet and Sour Pork with Pineapple", zh: "菠蘿咕嚕肉" },
  { id: 9, en: "Beef Short Ribs in Honey Sauce", zh: "蜜椒牛仔骨" },
  { id: 10, en: "Beef Short Ribs in Chinese Style", zh: "中式牛仔骨" },
  { id: 11, en: "Shredded Chicken with Chiu Chow Ginger", zh: "紫薑雞片" },
  { id: 12, en: "Stir Fried Pig Intestine w/ Preserved Vegetables", zh: "味菜炒大腸" },
  { id: 13, en: "Beef Brisket with Tofu Skin in Hot Pot", zh: "枝竹牛腩煲" },
  { id: 14, en: "Pork Belly with Preserved Vegetables", zh: "梅菜扣肉" },
  { id: 15, en: "Fish Fillet with Sweet Corn Sauce", zh: "粟米斑塊" },
  { id: 16, en: "Fish with Tofu in Hot Pot", zh: "豆腐斑腩" },
  { id: 17, en: "Fish Fillet with Vegetables", zh: "時菜龍利柳" },
  { id: 21, en: "Taiwanese Special", zh: "台灣小炒" },
  { id: 22, en: "Steamed Meat Patty w/ Dried Squids & Water Chest Nuts", zh: "新鮮魷皇蒸肉餅" },
  { id: 23, en: "Oyster Omelet with Vegetables", zh: "菜脯蠔煎蛋" },
  { id: 24, en: "Fried Egg with Shrimp", zh: "滑蛋蝦仁" },
  { id: 25, en: "Stir Fried Beans with Eggplant", zh: "干煸茄子四季豆" },
  { id: 26, en: "Eggplant with Garlic and Chili in Hot Pot", zh: "魚香茄子煲" },
  { id: 33, en: "Pan Fried Tofu with Soy Sauce", zh: "豉油皇煎豆腐" },
  { id: 34, en: "Steamed Trio Egg", zh: "三色蒸水蛋" },
  { id: 41, en: "Braised Tofu", zh: "紅燒豆腐" }
];

const houseSpecials = [
  { id: 42, en: "Fried Pig Intestine", zh: "炒大腸", price: 15.95 },
  { id: 43, en: "Stir Fried Pig Intestine with Preserved Vegetables", zh: "味菜炒大腸", price: 15.95 },
  { id: 44, en: "Spicy Stir Fried Pig Intestine", zh: "尖椒炒大腸", price: 15.95 },
  { id: 45, en: "Steamed Pork Belly with Preserved Vegetables", zh: "家鄉梅菜扣肉", price: 14.95 },
  { id: 46, en: "Pork Belly and Lotus Root with Red Fermented Beancurd", zh: "南乳藕片炒五花腩", price: 14.95 },
  { id: 50, en: "Taiwanese Special Stir Fried", zh: "台灣小炒", price: 13.95 },
  { id: 51, en: "Spicy Stir Fried Goose's Kidney", zh: "尖椒炒腎球", price: 15.95 },
  { id: 54, en: "Small Conch with Black Bean Sauce", zh: "豉汁石螺", price: 16.95 },
  { id: 55, en: "Steamed Small Conch with Garlic", zh: "生蒜蒸石螺", price: 16.95 },
  { id: 56, en: "Vegetable Omelette", zh: "菜脯煎蛋角", price: 12.95 },
  { id: 57, en: "Whitebait Fish Omelette", zh: "白飯魚煎蛋角", price: 16.95 },
  { id: 60, en: "Salt and Spicy Pepper Fried Duck Chin", zh: "椒鹽鴨下巴", price: 13.95 },
  { id: 63, en: "Beef Tenderloin in Maggi Sauce with Garlic", zh: "蒜香美極牛柳粒", price: 19.95 },
  { id: 64, en: "Bitter Melon with Salted Egg Yolk", zh: "金沙涼瓜", price: 16.95 },
  { id: 69, en: "Beef Tenderloin in Honey Sauce", zh: "蜜椒牛柳粒", price: 19.95 },
  { id: 70, en: "Beef Tenderloin in BBQ Sauce with Mushrooms", zh: "燒汁野菌牛柳粒", price: 19.95 },
  { id: 76, en: "Salt and Spicy Pepper Fried Pumpkin and King Oyster Mushroom", zh: "椒鹽南瓜拼皇子菇", price: 26.95 },
  { id: 80, en: "Baked Deep Fried Oyster in Honey Sauce", zh: "蜜椒汁焗生蠔", price: 25.95 },
  { id: 82, en: "Spicy Stir Fried Eel", zh: "尖椒黃鱔片", price: 28.95 },
  { id: 84, en: "Boiled White Sea Cucumber Meat", zh: "白灼貴花蚌", price: 36.95 },
  { id: 85, en: "Stir Fried Tiger Prawn with Garlic", zh: "金蒜干煎老虎蝦", price: 18.95 },
  { id: 87, en: "Deep Fried Fish Fillet", zh: "脆皮龍利柳", price: 18.95 }
];

const Menu = () => {
  const [activeTab, setActiveTab] = useState('set');
  const { language } = useLanguage();

  const content = {
    en: {
      title: "Our Menu",
      setTab: "Set Menu",
      houseTab: "House Special",
      dishes: "Dishes",
      note: "Pick your favorite dishes from the selection below:"
    },
    zh: {
      title: "我們的菜單",
      setTab: "自選和菜",
      houseTab: "特式小炒",
      dishes: "款菜",
      note: "請從以下選項中挑選您喜愛的菜式："
    }
  };

  const current = content[language];

  return (
    <section id="menu" style={styles.section} className="container">
      <h2 className="section-title">{current.title}</h2>
      
      <div style={styles.tabContainer}>
        <button 
          style={{...styles.tabBtn, ...(activeTab === 'set' ? styles.activeTab : {})}} 
          onClick={() => setActiveTab('set')}
        >
          {current.setTab}
        </button>
        <button 
          style={{...styles.tabBtn, ...(activeTab === 'house' ? styles.activeTab : {})}} 
          onClick={() => setActiveTab('house')}
        >
          {current.houseTab}
        </button>
      </div>

      {activeTab === 'set' && (
        <div className="animate-fade-in" style={styles.menuWrapper}>
          <div style={styles.pricingContainer}>
            {setMenuPricing.map((pricing, idx) => (
              <div key={idx} className="glass-panel" style={styles.priceCard}>
                <h3 style={styles.priceDishes}>{pricing.dishes} {current.dishes}</h3>
                <div style={styles.priceAmount}>${pricing.price.toFixed(2)}</div>
              </div>
            ))}
          </div>
          <p style={styles.setMenuNote}>{current.note}</p>
          <div style={styles.gridContainer}>
            {setMenuItems.map((item) => (
              <div key={item.id} style={styles.menuItem}>
                <div style={styles.itemNumber}>{item.id}</div>
                <div style={styles.itemDetails}>
                  <div style={styles.primaryText}>{item[language]}</div>
                  <div style={styles.secondaryText}>{language === 'en' ? item.zh : item.en}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'house' && (
        <div className="animate-fade-in" style={styles.menuWrapper}>
          <div style={styles.gridContainer}>
            {houseSpecials.map((item) => (
              <div key={item.id} style={styles.menuItem}>
                <div style={styles.itemNumber}>{item.id}</div>
                <div style={styles.itemDetails}>
                  <div style={styles.itemHeader}>
                    <div style={styles.primaryText}>{item[language]}</div>
                    <div style={styles.housePrice}>${item.price.toFixed(2)}</div>
                  </div>
                  <div style={styles.secondaryText}>{language === 'en' ? item.zh : item.en}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
};

const styles = {
  section: {
    paddingTop: '6rem',
    paddingBottom: '6rem',
  },
  tabContainer: {
    display: 'flex',
    justifyContent: 'center',
    gap: '1rem',
    marginBottom: '3rem',
  },
  tabBtn: {
    padding: '0.8rem 2rem',
    fontSize: '1.2rem',
    fontFamily: "'Outfit', sans-serif",
    backgroundColor: 'transparent',
    border: '2px solid var(--primary-color)',
    borderRadius: '30px',
    cursor: 'pointer',
    color: 'var(--text-dark)',
    transition: 'all 0.3s ease',
  },
  activeTab: {
    backgroundColor: 'var(--primary-color)',
    color: 'white',
    boxShadow: '0 4px 15px rgba(232, 106, 51, 0.3)',
  },
  menuWrapper: {
    backgroundColor: 'white',
    padding: '3rem',
    borderRadius: '20px',
    boxShadow: 'var(--glass-shadow)',
  },
  pricingContainer: {
    display: 'flex',
    justifyContent: 'center',
    gap: '2rem',
    marginBottom: '2rem',
    flexWrap: 'wrap',
  },
  priceCard: {
    padding: '1.5rem 3rem',
    textAlign: 'center',
    borderTop: '4px solid var(--primary-dark)',
  },
  priceDishes: {
    fontSize: '1.2rem',
    color: '#666',
    marginBottom: '0.5rem',
  },
  priceAmount: {
    fontSize: '2rem',
    fontWeight: 'bold',
    color: 'var(--primary-dark)',
    fontFamily: "'Playfair Display', serif",
  },
  setMenuNote: {
    textAlign: 'center',
    color: '#888',
    marginBottom: '2rem',
    fontStyle: 'italic',
  },
  gridContainer: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    gap: '1.5rem 3rem',
  },
  menuItem: {
    display: 'flex',
    gap: '1rem',
    alignItems: 'flex-start',
    paddingBottom: '1rem',
    borderBottom: '1px dashed #eee',
  },
  itemNumber: {
    fontFamily: "'Playfair Display', serif",
    fontSize: '1.2rem',
    fontWeight: 'bold',
    color: 'var(--primary-color)',
    minWidth: '25px',
  },
  itemDetails: {
    flex: 1,
  },
  itemHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  primaryText: {
    fontSize: '1.1rem',
    fontWeight: 600,
    color: 'var(--text-dark)',
    marginBottom: '2px',
  },
  secondaryText: {
    fontSize: '0.9rem',
    color: '#888',
  },
  housePrice: {
    fontWeight: 'bold',
    color: 'var(--primary-dark)',
    fontSize: '1.1rem',
  }
};

export default Menu;
