import React from 'react';
import { useAuthStore } from '../stores/authStore';
import { useNavigate } from 'react-router-dom';

const Home: React.FC = () => {
  const user = useAuthStore(state => state.user);
  const logout = useAuthStore(state => state.logout);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div style={{ padding: '20px' }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h1>Home Page</h1>
        {user && (
          <div>
            <span>Welcome, {user.username}!</span>
            <button 
              onClick={handleLogout} 
              style={{ marginLeft: '10px', padding: '5px 10px', backgroundColor: '#dc3545', color: 'white', border: 'none', borderRadius: '3px' }}
            >
              Logout
            </button>
          </div>
        )}
      </header>
      
      <main>
        <h2>This is the main content area</h2>
        <p>You are successfully logged in and can see this protected content.</p>
      </main>
    </div>
  );
};

export default Home;