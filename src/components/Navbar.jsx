import React, { useState, useEffect } from 'react';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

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
          Full Yuan <span style={{ color: 'var(--primary-dark)' }}>Seafood</span>
        </div>
        <ul style={styles.navLinks}>
          <li><a href="#home" style={styles.link}>Home</a></li>
          <li><a href="#menu" style={styles.link}>Set Meals</a></li>
          <li><a href="#contact" className="btn btn-primary" style={styles.contactBtn}>Book a Table</a></li>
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
  contactBtn: {
    padding: '0.6rem 1.8rem',
  }
};

export default Navbar;
