import React from 'react';
import './Home.css'; // Optional CSS file for styling
import heroImage from '../assets/straydog-hero.jpg';
import { FaPaw } from 'react-icons/fa';



const Home = () => {
  return (
    <div className="home-container">
      <div className="hero" style={{
        backgroundImage: `url(${heroImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        height: '400px',
        color: 'white',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: '2rem',
        fontWeight: 'bold',
        textShadow: '2px 2px 5px #000',
      }}>
        Save a Life. Love a Stray. 🐶
      </div>

      <div className="content" style={{ padding: '2rem', textAlign: 'center' }}>
        <h2 style={{ color: '#ff5722' }}>What is StrayCare?</h2>
        <p>
          StrayCare is a platform where citizens can report stray dogs in need,
          adopt rescued animals, and support shelters through donations or volunteering.
        </p>
      </div>
    </div>
    
  );
  <button onClick={() => {
  fetch('/api/reports')
    .then(res => res.json())
    .then(data => console.log('✅ API Response:', data))
    .catch(err => console.error('❌ API Error:', err));
}}>
  Test API
</button>

};

export default Home;
