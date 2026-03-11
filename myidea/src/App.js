import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import AutoHubLogin from './component/startpage';
import VehicleTypeSelection from './component/VehicleTypeSelection';
import VehicleCompanySelection from './component/VehicleCompanySelection';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<AutoHubLogin />} />
        <Route path="/vehicle-type" element={<VehicleTypeSelection />} />
        <Route path="/vehicle-company" element={<VehicleCompanySelection />} />
      </Routes>
    </Router>
  );
}

export default App;