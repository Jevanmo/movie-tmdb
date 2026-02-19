import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import HomeScreen from './pages/HomeScreen';
import LoginScreen from './pages/LoginScreen';

function App() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    // Check local storage on mount
    const loggedInUser = localStorage.getItem('userEmail');
    if (loggedInUser) {
      setUser({ email: loggedInUser });
    }
  }, []);

  const login = (email) => {
    localStorage.setItem('userEmail', email);
    setUser({ email });
  };

  const logout = () => {
    localStorage.removeItem('userEmail');
    setUser(null);
  };

  return (
    <div className="app bg-black min-h-screen">
      <Router>
        {!user ? (
          <LoginScreen onLogin={login} />
        ) : (
          <Routes>
            <Route path="/" element={<HomeScreen />} />
          </Routes>
        )}
      </Router>
    </div>
  );
}

export default App;
