import React, { useEffect, useState } from 'react';
import axios from 'axios';

function ViewReports() {
  const [reports, setReports] = useState([]);

  useEffect(() => {
    axios.get('/api/reports')
      .then(res => setReports(res.data))
      .catch(err => console.error('Error fetching reports:', err));
  }, []);

  return (
    <div style={{ padding: '20px' }}>
      <h2 style={{ color: '#2c3e50' }}>Reported Stray Dogs</h2>
      {reports.length === 0 ? (
        <p>No reports available yet.</p>
      ) : (
        reports.map(report => (
          <div key={report._id} style={{ marginBottom: '20px', padding: '10px', border: '1px solid #ccc' }}>
            <h4>{report.location}</h4>
            <p>{report.description}</p>
            {report.imageUrl && (
              <img src={report.imageUrl} alt="Stray dog" width="300" style={{ borderRadius: '10px' }} />
            )}
          </div>
        ))
      )}
    </div>
  );
}

export default ViewReports;
