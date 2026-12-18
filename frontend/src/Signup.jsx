import { useState } from 'react';
import axios from 'axios';
import './App.css';
export default function Signup({ onSignupSuccess, goToLogin }) {
  const [form, setForm] = useState({
    Fname: '',
    Lname: '',
    Email: '',
    Password: '',
    Phone: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await axios.post('http://localhost:5000/api/auth/signup', form);
      onSignupSuccess();
    } catch (err) {
      setError(err.response?.data?.message || 'Signup failed');
    } finally {
      setLoading(false);
    }
  };

 return (
  <div className="auth-container">
    <form onSubmit={handleSubmit} className="auth-form">
      <h2>Sign Up</h2>

      <input name="Fname" placeholder="First name" value={form.Fname} onChange={handleChange} required />
      <input name="Lname" placeholder="Last name" value={form.Lname} onChange={handleChange} required />
      <input name="Email" type="email" placeholder="Email" value={form.Email} onChange={handleChange} required />
      <input name="Phone" placeholder="Phone" value={form.Phone} onChange={handleChange} required />
      <input name="Password" type="password" placeholder="Password" value={form.Password} onChange={handleChange} required />

      {error && <p className="auth-error">{error}</p>}

      <button type="submit" disabled={loading}>
        {loading ? 'Signing up...' : 'Sign Up'}
      </button>

      <p className="auth-switch">
        Already have an account?{' '}
        <span className="auth-link" onClick={goToLogin}>Login</span>
      </p>
    </form>
  </div>
);
}

