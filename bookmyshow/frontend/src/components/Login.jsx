import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [focusedField, setFocusedField] = useState(null);
  const { login } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await login(email, password);
    } catch (err) {
      alert('Login failed ');
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        background: 'rgba(26, 26, 46, 0.6)',
        backdropFilter: 'blur(20px)',
        width: '100%',
        padding: '40px',
        borderRadius: '24px',
        border: '1px solid rgba(99,102,241,0.2)',
        boxShadow: '0 20px 60px rgba(0, 0, 0, 0.5)',
      }}
    >
      <h2
        style={{
          marginBottom: '32px',
          color: '#e2e8f0',
          fontSize: '28px',
          fontWeight: '700',
          textAlign: 'center',
        }}
      >
        Welcome Back
      </h2>

      <div style={{ marginBottom: '20px' }}>
        <label style={{
          display: 'block',
          color: '#94a3b8',
          fontSize: '13px',
          fontWeight: '600',
          marginBottom: '8px',
          textTransform: 'uppercase',
          letterSpacing: '0.5px',
        }}>
          Email Address
        </label>
        <input
          type="email"
          placeholder="you@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          onFocus={() => setFocusedField('email')}
          onBlur={() => setFocusedField(null)}
          autoComplete="email"
          required
          style={{
            width: '100%',
            padding: '14px 16px',
            fontSize: '15px',
            borderRadius: '12px',
            border: focusedField === 'email' 
              ? '2px solid #6366f1' 
              : '2px solid rgba(99,102,241,0.2)',
            background: 'rgba(15, 15, 35, 0.5)',
            color: '#e2e8f0',
            outline: 'none',
            transition: 'all 0.3s ease',
          }}
        />
      </div>

      <div style={{ marginBottom: '28px' }}>
        <label style={{
          display: 'block',
          color: '#94a3b8',
          fontSize: '13px',
          fontWeight: '600',
          marginBottom: '8px',
          textTransform: 'uppercase',
          letterSpacing: '0.5px',
        }}>
          Password
        </label>
        <input
          type="password"
          placeholder="••••••••"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          onFocus={() => setFocusedField('password')}
          onBlur={() => setFocusedField(null)}
          autoComplete="current-password"
          required
          style={{
            width: '100%',
            padding: '14px 16px',
            fontSize: '15px',
            borderRadius: '12px',
            border: focusedField === 'password' 
              ? '2px solid #6366f1' 
              : '2px solid rgba(99,102,241,0.2)',
            background: 'rgba(15, 15, 35, 0.5)',
            color: '#e2e8f0',
            outline: 'none',
            transition: 'all 0.3s ease',
          }}
        />
      </div>

      <button
        type="submit"
        style={{
          width: '100%',
          padding: '16px',
          background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
          color: '#ffffff',
          fontSize: '16px',
          fontWeight: '700',
          border: 'none',
          borderRadius: '12px',
          cursor: 'pointer',
          boxShadow: '0 10px 30px rgba(99,102,241,0.4)',
          transition: 'all 0.3s ease',
          textTransform: 'uppercase',
          letterSpacing: '1px',
        }}
        onMouseOver={(e) => {
          e.target.style.transform = 'translateY(-2px)';
          e.target.style.boxShadow = '0 15px 40px rgba(99,102,241,0.5)';
        }}
        onMouseOut={(e) => {
          e.target.style.transform = 'translateY(0)';
          e.target.style.boxShadow = '0 10px 30px rgba(99,102,241,0.4)';
        }}
      >
        Sign In
      </button>
    </form>
  );
};

export default Login;
