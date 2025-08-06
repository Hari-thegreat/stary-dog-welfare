import React from 'react';
import { Link } from 'react-router-dom';


const Navbar = () => {
  return (
    <nav style={{
      backgroundColor: '#ff9800',
      padding: '1rem',
      display: 'flex',
      justifyContent: 'space-around',
      fontWeight: 'bold'
    }}>
      <Link to="/" style={{ color: 'white', textDecoration: 'none' }}>Home</Link>
      <Link to="/report" style={{ color: 'white', textDecoration: 'none' }}>Report</Link>
      <Link to="/adopt" style={{ color: 'white', textDecoration: 'none' }}>Adopt</Link>
      <Link to="/donate" style={{ color: 'white', textDecoration: 'none' }}>Donate</Link>
    </nav>
  );
};

export default Navbar;
