import React from 'react';
import dog1 from '../assets/dog1.jpg';
import dog2 from '../assets/dog2.jpg';

const dogs = [
  { name: 'dogs', breed: 'street dogs', img: dog1 },
  { name: 'puppy', breed: 'street dog', img: dog2 },
];

const AdoptDog = () => {
  return (
    <div style={{ padding: '2rem' }}>
      <h2 style={{ textAlign: 'center', color: '#4caf50' }}>Meet Dogs Available for Adoption</h2>
      <div style={{ display: 'flex', gap: '2rem', justifyContent: 'center', flexWrap: 'wrap' }}>
        {dogs.map((dog, index) => (
          <div key={index} style={{
            width: '250px',
            boxShadow: '0 4px 8px rgba(0,0,0,0.2)',
            borderRadius: '10px',
            overflow: 'hidden',
            textAlign: 'center'
          }}>
            <img src={dog.img} alt={dog.name} style={{ width: '100%', height: '200px', objectFit: 'cover' }} />
            <h3>{dog.name}</h3>
            <p>{dog.breed}</p>
            <button style={{
              backgroundColor: '#4caf50',
              color: 'white',
              border: 'none',
              padding: '0.5rem 1rem',
              cursor: 'pointer',
              borderRadius: '5px'
            }}>Adopt</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdoptDog;
