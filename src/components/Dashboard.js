import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../features/authSlice';

function Dashboard() {
  const dispatch = useDispatch();
  const user = useSelector((state) => state.auth.user);
  const token = useSelector((state) => state.auth.token);

  const handleLogout = () => {
    dispatch(logout());
  };

  return (
    <div>
      <p>
        Welcome, <strong>{user?.username}</strong>!
      </p>

      <p>Your JWT token (fake, for demo):</p>
      <code style={{ wordBreak: 'break-all', display: 'block', marginBottom: 12 }}>
        {token}
      </code>

      <button onClick={handleLogout}>Logout</button>
    </div>
  );
}

export default Dashboard;
