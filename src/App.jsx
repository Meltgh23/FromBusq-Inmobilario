import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Login from './componentes/Login';
import PanelAgentes from './componentes/PanelAgentes';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/panel" element={<PanelAgentes />} />
        <Route path="/" element={<Login />} />
      </Routes>
    </Router>
  );
}

export default App;