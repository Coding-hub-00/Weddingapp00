import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Tracker from './pages/Tracker';
import SymptomChecker from './pages/SymptomChecker';
import News from './pages/News';
import Nutrition from './pages/Nutrition';
import DentistFinder from './pages/DentistFinder';
import KidsGuide from './pages/KidsGuide';
import Login from './pages/Login';
import Register from './pages/Register';

function App() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem('token');
    const userData = localStorage.getItem('user');
    if (token && userData) {
      setUser(JSON.parse(userData));
    }
  }, []);

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
  };

  return (
    <Router>
      <div className="App">
        <Navbar user={user} logout={logout} />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/tracker" element={<Tracker user={user} />} />
          <Route path="/symptom-checker" element={<SymptomChecker />} />
          <Route path="/news" element={<News />} />
          <Route path="/nutrition" element={<Nutrition />} />
          <Route path="/dentist-finder" element={<DentistFinder />} />
          <Route path="/kids-guide" element={<KidsGuide />} />
          <Route path="/login" element={<Login setUser={setUser} />} />
          <Route path="/register" element={<Register setUser={setUser} />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;