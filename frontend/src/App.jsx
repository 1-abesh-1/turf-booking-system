import { useState } from 'react';
import Signup from './Signup';
import Login from './Login';
import './App.css';

export default function App() {
  const [loggedIn, setLoggedIn] = useState(!!localStorage.getItem('token'));
  const [page, setPage] = useState('signup'); // not logged in => Signup by default

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('customer');
    setLoggedIn(false);
    setPage('signup');
  };

  // Logged in: show the app
  if (loggedIn) {
    const customer = JSON.parse(localStorage.getItem('customer') || '{}');
    return (
      <div className="welcome">
        <h2>Welcome, {customer.Fname}!</h2>
        <button onClick={handleLogout}>Logout</button>
      </div>
    );
  }

  // Not logged in: always Signup (or Login if the user switched)
  if (page === 'login') {
    return (
      <Login
        onLoginSuccess={() => setLoggedIn(true)}
        goToSignup={() => setPage('signup')}
      />
    );
  }

  return (
    <Signup
      onSignupSuccess={() => setPage('login')}
      goToLogin={() => setPage('login')}
    />
  );
}