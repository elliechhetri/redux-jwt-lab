import React from 'react';
import { useSelector } from 'react-redux';
import LoginForm from './components/LoginForm';
import Dashboard from './components/Dashboard';

function App() {
  const isAuthenticated = useSelector((state) => state.auth.isAuthenticated);

  return (
    <div style={{ maxWidth: 400, margin: '40px auto', fontFamily: 'sans-serif' }}>
      <h1>Redux + JWT Demo</h1>
      <p style={{ fontSize: 14, color: '#555' }}>
        Simple demo of Redux state + fake JWT token.
      </p>
      {isAuthenticated ? <Dashboard /> : <LoginForm />}
    </div>
  );
}

export default App;
