// src/pages/Donate.js

import React from 'react';
import { FaHandHoldingHeart, FaStethoscope, FaBone, FaHome } from 'react-icons/fa';

const Donate = () => {
  return (
    <div className="container mt-5 mb-5">
      <div className="text-center mb-4">
        <h2 className="text-success"><FaHandHoldingHeart /> Support Stray Dogs</h2>
        <p className="text-muted">
          Your donations help provide medical care, food, and shelter to stray animals in need.
        </p>
      </div>

      <div className="row g-4">

        {/* Medical Donation */}
        <div className="col-md-4">
          <div className="card border-0 shadow text-center p-4">
            <FaStethoscope size={40} className="text-danger mb-3" />
            <h5 className="card-title">Medical Aid</h5>
            <p className="card-text">Support treatments, vaccinations, and emergency care for injured dogs.</p>
            <button className="btn btn-outline-danger">Donate ₹500</button>
          </div>
        </div>

        {/* Food Donation */}
        <div className="col-md-4">
          <div className="card border-0 shadow text-center p-4">
            <FaBone size={40} className="text-warning mb-3" />
            <h5 className="card-title">Food Supplies</h5>
            <p className="card-text">Sponsor daily meals and nutrition for strays living on the streets.</p>
            <button className="btn btn-outline-warning">Donate ₹300</button>
          </div>
        </div>

        {/* Shelter Donation */}
        <div className="col-md-4">
          <div className="card border-0 shadow text-center p-4">
            <FaHome size={40} className="text-primary mb-3" />
            <h5 className="card-title">Safe Shelter</h5>
            <p className="card-text">Help build and maintain temporary shelters for rescued animals.</p>
            <button className="btn btn-outline-primary">Donate ₹700</button>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Donate;
