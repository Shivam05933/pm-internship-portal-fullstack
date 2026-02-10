import { useState } from 'react'
import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import AuthPage from './AuthPage';
import CompanyPortal from './components/company/CompanyPortal';



function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Login/Signup Page */}
        <Route path="/" element={<AuthPage />} />

        {/* Dashboards (Inka path wahi rakhna jo navigate mein dala hai) */}
        <Route path="/student-home" element={<div>Student Home Page (Create this component)</div>} />
        <Route path="/company-dashboard" element={<CompanyPortal />} />
        <Route path="/admin-panel" element={<div>Admin Panel (Create this component)</div>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
