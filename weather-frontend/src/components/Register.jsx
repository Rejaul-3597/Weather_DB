import React, { useState } from 'react';
import axios from 'axios';
import './Auth.css';

function Register() {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleRegister = async (e) => {
  e.preventDefault();
  console.log("Register button clicked");
  try {
    const response = await axios.post('http://localhost:5001/register', {
      username,
      email,
      password,
    });

    console.log('Register success:', response.data);
    alert('Registration successful ✅');
  } catch (error) {
    console.error('Register error:', error.response?.data || error.message);
    alert('Registration failed ❌');
  }
};


  return (
    <div className="auth-container">
      <h2>Register</h2>
      <form onSubmit={handleRegister}>
        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
        />
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button type="submit">Register</button>
      </form>
      <p>Already have an account? <a href="/login">Login here</a></p>
    </div>
  );
}

export default Register;
