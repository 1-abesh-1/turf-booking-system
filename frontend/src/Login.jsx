import { useState } from 'react';
import axios from 'axios';
import './App.css';

export default function Login({ onLoginSuccess, goToSignup }) {
  const [form, setForm] = useState({ Email: '', Password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await axios.post('http://localhost:5000/api/auth/login', form);
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('customer', JSON.stringify(res.data.customer));
      onLoginSuccess();
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

 return (
  <div className="auth-container">
    <form onSubmit={handleSubmit} className="auth-form">
      <h2>Login</h2>

      <input name="Email" type="email" placeholder="Email" value={form.Email} onChange={handleChange} required />
      <input name="Password" type="password" placeholder="Password" value={form.Password} onChange={handleChange} required />

      {error && <p className="auth-error">{error}</p>}

      <button type="submit" disabled={loading}>
        {loading ? 'Logging in...' : 'Login'}
      </button>

      <p className="auth-switch">
        Don't have an account?{' '}
        <span className="auth-link" onClick={goToSignup}>Sign up</span>
      </p>
    </form>
  </div>
);
}

