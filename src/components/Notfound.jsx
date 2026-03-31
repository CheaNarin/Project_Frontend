import React from 'react';
import { Link } from 'react-router-dom';

const Notfound = () => {
  return (
    <div style={styles.container}>
      <h1 style={styles.errorCode}>404</h1>
      <h2 style={styles.message}>Oops! Page Not Found</h2>
      <p style={styles.description}>
        The page you are looking for might have been removed, 
        had its name changed, or is temporarily unavailable.
      </p>
      <Link to="/" style={styles.button}>
        Back to Home
      </Link>
    </div>
  );
};

const styles = {
  container: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    height: '100vh',
    textAlign: 'center',
    fontFamily: 'Arial, sans-serif',
    backgroundColor: '#f8f9fa'
  },
  errorCode: {
    fontSize: '6rem',
    margin: 0,
    color: '#ff4757'
  },
  message: {
    fontSize: '1.5rem',
    color: '#2f3542'
  },
  description: {
    maxWidth: '400px',
    color: '#747d8c',
    margin: '10px 0 20px 0'
  },
  button: {
    padding: '10px 20px',
    backgroundColor: '#2f3542',
    color: 'white',
    textDecoration: 'none',
    borderRadius: '5px'
  }
};

export default Notfound;
