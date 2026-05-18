import React from 'react';
import { useLanguage } from '../context/LanguageContext';

const Hero = () => {
  const { language } = useLanguage();

  const content = {
    en: {
      titleLine1: "Experience Authentic",
      titleLine2: "Chinese Seafood",
      subtitle: "Discover our exquisite set meals carefully crafted for your family and friends. Taste the freshness of the ocean with every bite.",
      btnMenu: "Explore Menu"
    },
    zh: {
      titleLine1: "品嚐正宗",
      titleLine2: "海鮮小炒",
      subtitle: "探索我們為您精心準備的自選和菜。每一口都能品嚐到海洋的鮮美與傳統風味。",
      btnMenu: "查看菜單"
    }
  };

  const current = content[language];

  return (
    <section id="home" style={styles.hero} className="animate-fade-in">
      <div style={styles.overlay}></div>
      <div className="container" style={styles.content}>
        <h1 style={styles.title}>
          {current.titleLine1} <br/>
          <span style={styles.highlight}>{current.titleLine2}</span>
        </h1>
        <p style={styles.subtitle}>{current.subtitle}</p>
        <div style={styles.buttons}>
          <a href="#menu" className="btn btn-primary" style={styles.btnMain}>{current.btnMenu}</a>
        </div>
      </div>
    </section>
  );
};

const styles = {
  hero: {
    position: 'relative',
    height: '100vh',
    minHeight: '600px',
    display: 'flex',
    alignItems: 'center',
    backgroundImage: "url('/hero.png')",
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    paddingTop: '80px', // offset for navbar
  },
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: 'linear-gradient(to right, rgba(255, 253, 251, 0.95) 0%, rgba(255, 253, 251, 0.7) 50%, rgba(255, 253, 251, 0.2) 100%)',
    zIndex: 1,
  },
  content: {
    position: 'relative',
    zIndex: 2,
    maxWidth: '800px',
    animation: 'fadeIn 1s ease-out 0.2s backwards'
  },
  title: {
    fontSize: '4.5rem',
    lineHeight: 1.1,
    marginBottom: '1.5rem',
    color: 'var(--text-dark)',
  },
  highlight: {
    color: 'var(--primary-dark)',
  },
  subtitle: {
    fontSize: '1.25rem',
    marginBottom: '2.5rem',
    color: '#4A4A4A',
    maxWidth: '600px',
  },
  buttons: {
    display: 'flex',
    gap: '1.5rem',
  },
  btnMain: {
    padding: '1rem 2.5rem',
    fontSize: '1.1rem',
  }
};

export default Hero;
