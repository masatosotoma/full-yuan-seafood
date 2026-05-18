import React from 'react';
import { useLanguage } from '../context/LanguageContext';

const Footer = () => {
  const { language } = useLanguage();

  const content = {
    en: {
      name: "Full Yuan",
      seafood: " Seafood",
      desc: "Serving authentic and luxurious Chinese seafood dishes. Experience the taste of tradition and elegance.",
      contact: "Contact Us",
      address: "123 Seafood Boulevard, Gourmet City, NY 10001",
      phone: "Phone: (416) 335-3676",
      email: "Email: reservations@fullyuan.com",
      hours: "Opening Hours",
      weekday: "Mon - Fri: 11:00 AM - 10:00 PM",
      weekend: "Sat - Sun: 10:00 AM - 11:00 PM",
      rights: `© ${new Date().getFullYear()} Full Yuan Seafood. All rights reserved.`
    },
    zh: {
      name: "福苑",
      seafood: "海鮮小炒",
      desc: "提供正宗、高品質的中式海鮮小炒。品味傳統與優雅的完美結合。",
      contact: "聯絡我們",
      address: "123 Seafood Boulevard, Gourmet City, NY 10001",
      phone: "電話: (416) 335-3676",
      email: "電郵: reservations@fullyuan.com",
      hours: "營業時間",
      weekday: "週一至週五: 11:00 AM - 10:00 PM",
      weekend: "週六至週日: 10:00 AM - 11:00 PM",
      rights: `© ${new Date().getFullYear()} 福苑海鮮小炒. 版權所有.`
    }
  };

  const current = content[language];

  return (
    <footer style={styles.footer}>
      <div className="container" style={styles.container}>
        <div style={styles.section}>
          <h3 style={styles.title}>{current.name} <span style={{ color: 'var(--primary-color)' }}>{current.seafood}</span></h3>
          <p style={styles.text}>{current.desc}</p>
        </div>
        
        <div style={styles.section}>
          <h4 style={styles.heading}>{current.contact}</h4>
          <p style={styles.text}>{current.address}</p>
          <p style={styles.text}>{current.phone}</p>
          <p style={styles.text}>{current.email}</p>
        </div>
        
        <div style={styles.section}>
          <h4 style={styles.heading}>{current.hours}</h4>
          <p style={styles.text}>{current.weekday}</p>
          <p style={styles.text}>{current.weekend}</p>
        </div>
      </div>
      <div style={styles.bottomBar}>
        <p>{current.rights}</p>
      </div>
    </footer>
  );
};

const styles = {
  footer: {
    backgroundColor: 'var(--text-dark)',
    color: 'var(--text-light)',
    paddingTop: '4rem',
  },
  container: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '3rem',
    justifyContent: 'space-between',
    marginBottom: '3rem',
  },
  section: {
    flex: '1',
    minWidth: '250px',
  },
  title: {
    fontFamily: "'Playfair Display', serif",
    fontSize: '1.8rem',
    color: '#fff',
    marginBottom: '1rem',
  },
  heading: {
    fontFamily: "'Outfit', sans-serif",
    fontSize: '1.2rem',
    color: 'var(--primary-color)',
    marginBottom: '1rem',
    textTransform: 'uppercase',
    letterSpacing: '1px',
  },
  text: {
    color: '#ccc',
    marginBottom: '0.8rem',
  },
  bottomBar: {
    backgroundColor: '#1A2E2E',
    padding: '1.5rem',
    textAlign: 'center',
    color: '#888',
    fontSize: '0.9rem',
  }
};

export default Footer;
