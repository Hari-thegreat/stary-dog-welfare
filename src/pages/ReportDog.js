import React, { useState } from 'react';
import axios from 'axios';

function ReportDog() {
  const [location, setLocation] = useState('');
  const [description, setDescription] = useState('');
  const [imageFile, setImageFile] = useState(null);
  const [message, setMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const formData = new FormData();
      formData.append('location', location);
      formData.append('description', description);
      formData.append('image', imageFile); // name must match backend field

      await axios.post('http://localhost:5000/api/reports', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      setMessage('✅ Report submitted successfully!');
      setLocation('');
      setDescription('');
      setImageFile(null);
    } catch (error) {
      console.error(error);
      setMessage('❌ Failed to submit the report.');
    }
  };

  return (
    <div className="container mt-5">
      <h2>📍 Report a Stray Dog</h2>
      {message && <p>{message}</p>}
      <form onSubmit={handleSubmit} encType="multipart/form-data">
        <input
          className="form-control mb-2"
          type="text"
          placeholder="Location"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          required
        />
        <textarea
          className="form-control mb-2"
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
        />
        <input
          className="form-control mb-2"
          type="file"
          accept="image/*"
          onChange={(e) => setImageFile(e.target.files[0])}
          required
        />
        <button className="btn btn-success" type="submit">Submit Report</button>
      </form>
    </div>
  );
}

export default ReportDog;
