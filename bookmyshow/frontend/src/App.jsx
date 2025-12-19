import React, { useState } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import Login from './components/Login.jsx';
import Register from './components/Register.jsx';
import ShowList from './components/ShowList.jsx';
import Booking from './components/Booking.jsx';
import Payment from './components/Payment.jsx';

function AppContent() {
  const { user, logout } = useAuth();
  const [authMode, setAuthMode] = useState('login');
  const [currentView, setCurrentView] = useState('shows');
  const [selectedShow, setSelectedShow] = useState(null);

  if (!user) {
    return (
      <div
        style={{
          minHeight: '100vh',
          background: 'linear-gradient(135deg, #0f0f23 0%, #1a1a2e 50%, #16213e 100%)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '20px',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div style={{
          position: 'absolute',
          top: '10%',
          left: '10%',
          width: '300px',
          height: '300px',
          background: 'radial-gradient(circle, rgba(99,102,241,0.15) 0%, transparent 70%)',
          borderRadius: '50%',
          filter: 'blur(60px)',
        }}></div>
        <div style={{
          position: 'absolute',
          bottom: '10%',
          right: '10%',
          width: '400px',
          height: '400px',
          background: 'radial-gradient(circle, rgba(139,92,246,0.15) 0%, transparent 70%)',
          borderRadius: '50%',
          filter: 'blur(80px)',
        }}></div>
        
        <div style={{ 
          textAlign: 'center', 
          marginBottom: '40px',
          zIndex: 1,
        }}>
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '12px',
            background: 'rgba(99,102,241,0.1)',
            padding: '12px 24px',
            borderRadius: '50px',
            border: '1px solid rgba(99,102,241,0.2)',
            marginBottom: '16px',
          }}>
            <span style={{ fontSize: '32px' }}>🎭</span>
            <h1 style={{ 
              color: '#e2e8f0', 
              fontSize: '36px',
              fontWeight: '700',
              margin: 0,
              background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}>CineVerse</h1>
          </div>
          <p style={{
            color: '#94a3b8',
            fontSize: '16px',
            margin: 0,
          }}>Your Gateway to Entertainment</p>
        </div>

        <div style={{ zIndex: 1, width: '100%', maxWidth: '440px' }}>
          {authMode === 'login' ? <Login /> : <Register />}
          
          <div style={{ 
            textAlign: 'center', 
            marginTop: '24px',
          }}>
            <p style={{ 
              color: '#94a3b8',
              fontSize: '14px',
              marginBottom: '8px',
            }}>
              {authMode === 'login' ? "Don't have an account?" : "Already have an account?"}
            </p>
            <button 
              onClick={() => setAuthMode(authMode === 'login' ? 'register' : 'login')} 
              style={{ 
                background: 'transparent',
                border: 'none',
                color: '#6366f1',
                fontSize: '15px',
                fontWeight: '600',
                cursor: 'pointer',
                textDecoration: 'underline',
                padding: '8px 16px',
              }}
            >
              {authMode === 'login' ? 'Create Account' : 'Sign In'}
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      style={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #0f0f23 0%, #1a1a2e 100%)',
      }}
    >
      <nav
        style={{
          background: 'rgba(26, 26, 46, 0.8)',
          backdropFilter: 'blur(10px)',
          borderBottom: '1px solid rgba(99,102,241,0.1)',
          padding: '16px 0',
          position: 'sticky',
          top: 0,
          zIndex: 100,
        }}
      >
        <div style={{
          maxWidth: '1400px',
          margin: '0 auto',
          padding: '0 24px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
          }}>
            <span style={{ fontSize: '28px' }}>🎭</span>
            <h2
              style={{
                margin: 0,
                fontSize: '24px',
                fontWeight: '700',
                background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              CineVerse
            </h2>
          </div>

          <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
            <button
              onClick={() => { setCurrentView('shows'); setSelectedShow(null); }}
              style={{
                padding: '10px 20px',
                background: currentView === 'shows' 
                  ? 'linear-gradient(135deg, #6366f1, #8b5cf6)' 
                  : 'transparent',
                color: currentView === 'shows' ? '#fff' : '#94a3b8',
                border: currentView === 'shows' ? 'none' : '1px solid rgba(99,102,241,0.3)',
                borderRadius: '8px',
                fontWeight: '600',
                fontSize: '14px',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
              }}
            >
              🎬 Shows
            </button>
            <button
              onClick={() => setCurrentView('payment')}
              style={{
                padding: '10px 20px',
                background: currentView === 'payment' 
                  ? 'linear-gradient(135deg, #6366f1, #8b5cf6)' 
                  : 'transparent',
                color: currentView === 'payment' ? '#fff' : '#94a3b8',
                border: currentView === 'payment' ? 'none' : '1px solid rgba(99,102,241,0.3)',
                borderRadius: '8px',
                fontWeight: '600',
                fontSize: '14px',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
              }}
            >
              🎫 My Bookings
            </button>
            <button
              onClick={logout}
              style={{
                padding: '10px 20px',
                background: 'rgba(239,68,68,0.1)',
                color: '#ef4444',
                border: '1px solid rgba(239,68,68,0.3)',
                borderRadius: '8px',
                fontWeight: '600',
                fontSize: '14px',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
              }}
            >
              Logout
            </button>
          </div>
        </div>
      </nav>

      <main>
        {currentView === 'shows' && (
          <ShowList onSelectShow={(show) => { setSelectedShow(show); setCurrentView('booking'); }} />
        )}
        {currentView === 'booking' && selectedShow && (
          <Booking show={selectedShow} onBook={() => setCurrentView('payment')} />
        )}
        {currentView === 'payment' && <Payment />}
      </main>
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;
