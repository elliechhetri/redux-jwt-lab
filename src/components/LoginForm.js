import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { loginSuccess } from '../features/authSlice';

function LoginForm() {
  const dispatch = useDispatch();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!username || !password) {
      setError('Please enter both username and password.');
      return;
    }

    const payload = {
      sub: username,
      iat: Date.now(),
    };

    const base64Payload = btoa(JSON.stringify(payload));
    const fakeToken = `fakeHeader.${base64Payload}.fakeSignature`;

    const user = { username };

    dispatch(loginSuccess({ user, token: fakeToken }));
    setError('');
  };

  return (
    <form onSubmit={handleSubmit}>
      <div style={{ marginBottom: 8 }}>
        <label>
          Username
          <input
            style={{ display: 'block', width: '100%', marginTop: 4 }}
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="Enter any username"
          />
        </label>
      </div>

      <div style={{ marginBottom: 8 }}>
        <label>
          Password
          <input
            style={{ display: 'block', width: '100%', marginTop: 4 }}
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter any password"
          />
        </label>
      </div>

      {error && (
        <p style={{ color: 'red', marginBottom: 8 }}>
          {error}
        </p>
      )}

      <button type="submit">Login</button>
    </form>
  );
}

export default LoginForm;
