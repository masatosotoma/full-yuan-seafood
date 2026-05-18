import React, { useState, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const { language, setLanguage } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleLanguage = () => {
    setLanguage(language === 'en' ? 'zh' : 'en');
  };

  return (
    <nav style={{
      ...styles.nav,
      padding: scrolled ? '1rem 0' : '1.5rem 0',
      background: scrolled ? 'var(--glass-bg)' : 'transparent',
      backdropFilter: scrolled ? 'blur(12px)' : 'none',
      borderBottom: scrolled ? '1px solid var(--glass-border)' : 'none',
      boxShadow: scrolled ? 'var(--glass-shadow)' : 'none'
    }}>
      <div className="container" style={styles.container}>
        <div style={styles.logo}>
          {language === 'en' ? 'Full Yuan ' : '福苑'}
          <span style={{ color: 'var(--primary-dark)' }}>
            {language === 'en' ? 'Seafood' : '海鮮小炒'}
          </span>
        </div>
        <ul style={styles.navLinks}>
          <li><a href="#home" style={styles.link}>{language === 'en' ? 'Home' : '主頁'}</a></li>
          <li><a href="#menu" style={styles.link}>{language === 'en' ? 'Menu' : '菜單'}</a></li>
          <li>
            <button 
              onClick={toggleLanguage} 
              style={styles.langBtn}
              className="btn"
            >
              {language === 'en' ? '中文' : 'English'}
            </button>
          </li>
        </ul>
      </div>
    </nav>
  );
};

const styles = {
  nav: {
    position: 'fixed',
    top: 0,
    width: '100%',
    zIndex: 1000,
    transition: 'all 0.3s ease',
  },
  container: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  logo: {
    fontFamily: "'Playfair Display', serif",
    fontSize: '2rem',
    fontWeight: 700,
    color: 'var(--text-dark)',
  },
  navLinks: {
    display: 'flex',
    listStyle: 'none',
    alignItems: 'center',
    gap: '2.5rem',
    margin: 0,
    padding: 0
  },
  link: {
    color: 'var(--text-dark)',
    fontWeight: 500,
    fontSize: '1.1rem',
    transition: 'color 0.3s',
  },
  langBtn: {
    padding: '0.4rem 1.2rem',
    border: '2px solid var(--primary-color)',
    backgroundColor: 'transparent',
    color: 'var(--text-dark)',
    fontWeight: 600,
  }
};

export default Navbar;
