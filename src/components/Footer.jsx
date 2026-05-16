import React from 'react';

const Footer = () => {
  return (
    <footer style={styles.footer}>
      <div className="container" style={styles.container}>
        <div style={styles.section}>
          <h3 style={styles.title}>Full Yuan <span style={{ color: 'var(--primary-color)' }}>Seafood</span></h3>
          <p style={styles.text}>
            Serving authentic and luxurious Chinese seafood dishes. 
            Experience the taste of tradition and elegance.
          </p>
        </div>
        
        <div style={styles.section}>
          <h4 style={styles.heading}>Contact Us</h4>
          <p style={styles.text}>123 Seafood Boulevard, Gourmet City, NY 10001</p>
          <p style={styles.text}>Phone: (555) 123-4567</p>
          <p style={styles.text}>Email: reservations@fullyuan.com</p>
        </div>
        
        <div style={styles.section}>
          <h4 style={styles.heading}>Opening Hours</h4>
          <p style={styles.text}>Mon - Fri: 11:00 AM - 10:00 PM</p>
          <p style={styles.text}>Sat - Sun: 10:00 AM - 11:00 PM</p>
        </div>
      </div>
      <div style={styles.bottomBar}>
        <p>&copy; {new Date().getFullYear()} Full Yuan Seafood. All rights reserved.</p>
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
