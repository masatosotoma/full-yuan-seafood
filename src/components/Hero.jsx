import React from 'react';

const Hero = () => {
  return (
    <section id="home" style={styles.hero} className="animate-fade-in">
      <div style={styles.overlay}></div>
      <div className="container" style={styles.content}>
        <h1 style={styles.title}>Experience Authentic <br/><span style={styles.highlight}>Chinese Seafood</span></h1>
        <p style={styles.subtitle}>
          Discover our exquisite set meals carefully crafted for your family and friends. 
          Taste the freshness of the ocean with every bite.
        </p>
        <div style={styles.buttons}>
          <a href="#menu" className="btn btn-primary" style={styles.btnMain}>Explore Menu</a>
          <a href="#contact" className="btn glass-panel" style={styles.btnSecondary}>Reservations</a>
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
  },
  btnSecondary: {
    padding: '1rem 2.5rem',
    fontSize: '1.1rem',
    color: 'var(--text-dark)',
    background: 'rgba(255, 255, 255, 0.3)',
    border: '1px solid rgba(255, 255, 255, 0.6)',
  }
};

export default Hero;
