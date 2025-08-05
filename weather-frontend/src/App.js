// src/App.js
import React, { useState } from 'react';
import Register from './components/Register';
import Login from './components/Login';
import './App.css';

function App() {
  const [showLogin, setShowLogin] = useState(false);

  const toggleForm = () => {
    setShowLogin(!showLogin);
  };

  return (
    <div className="App">
      {showLogin ? <Login /> : <Register />}
      <p style={{ marginTop: '1rem' }}>
        {showLogin ? "Don't have an account?" : "Already have an account?"}{' '}
        <button onClick={toggleForm}>
          {showLogin ? 'Register here' : 'Login here'}
        </button>
      </p>
    </div>
  );
}

export default App;

