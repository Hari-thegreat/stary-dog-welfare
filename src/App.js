

import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import ReportDog from './pages/ReportDog';
import AdoptDog from './pages/AdoptDog';
import Donate from './pages/Donate'; // ✅ Add this line
import ViewReports from './pages/ViewReports';


function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/report" element={<ReportDog />} />
        <Route path="/adopt" element={<AdoptDog />} />
        <Route path="/donate" element={<Donate />} /> {/* ✅ Add this */}
        <Route path="/reports" element={<ViewReports />} />
      </Routes>
    </Router>
  );
}

export default App;

