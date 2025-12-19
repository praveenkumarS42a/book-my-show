import React, { useState, useEffect } from 'react';
import axios from 'axios';

const ShowList = ({ onSelectShow }) => {
  const [shows, setShows] = useState([]);

  useEffect(() => {
    const fetchShows = async () => {
      const res = await axios.get('http://localhost:5000/api/shows');
      setShows(res.data);
    };
    fetchShows();
  }, []);

  return (
    <div
      style={{
        minHeight: 'calc(100vh - 80px)',
        padding: '48px 24px',
      }}
    >
      <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
        <div style={{ marginBottom: '48px', textAlign: 'center' }}>
          <h2
            style={{
              color: '#e2e8f0',
              fontSize: '36px',
              fontWeight: '800',
              marginBottom: '12px',
              background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            Now Showing
          </h2>
          <p style={{
            color: '#94a3b8',
            fontSize: '16px',
          }}>
            Discover amazing entertainment experiences
          </p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))',
            gap: '28px',
          }}
        >
          {shows.map((show) => (
            <div
              key={show._id}
              style={{
                background: 'rgba(26, 26, 46, 0.6)',
                backdropFilter: 'blur(10px)',
                borderRadius: '20px',
                border: '1px solid rgba(99,102,241,0.2)',
                overflow: 'hidden',
                transition: 'all 0.3s ease',
                cursor: 'pointer',
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.transform = 'translateY(-8px)';
                e.currentTarget.style.boxShadow = '0 20px 60px rgba(99,102,241,0.3)';
                e.currentTarget.style.borderColor = 'rgba(99,102,241,0.4)';
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = 'none';
                e.currentTarget.style.borderColor = 'rgba(99,102,241,0.2)';
              }}
            >
              <div style={{
                background: 'linear-gradient(135deg, rgba(99,102,241,0.3), rgba(139,92,246,0.3))',
                padding: '24px',
                borderBottom: '1px solid rgba(99,102,241,0.2)',
              }}>
                <h3
                  style={{
                    fontSize: '24px',
                    fontWeight: '700',
                    color: '#e2e8f0',
                    marginBottom: '8px',
                  }}
                >
                  {show.title}
                </h3>
                <p
                  style={{
                    fontSize: '14px',
                    color: '#94a3b8',
                    lineHeight: '1.6',
                  }}
                >
                  {show.description}
                </p>
              </div>

              <div style={{ padding: '24px' }}>
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: '16px',
                  marginBottom: '20px',
                }}>
                  <div style={{
                    background: 'rgba(99,102,241,0.1)',
                    padding: '12px',
                    borderRadius: '12px',
                    border: '1px solid rgba(99,102,241,0.2)',
                  }}>
                    <div style={{ fontSize: '11px', color: '#94a3b8', marginBottom: '4px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>📅 Date</div>
                    <div style={{ fontSize: '14px', color: '#e2e8f0', fontWeight: '600' }}>{show.date}</div>
                  </div>
                  <div style={{
                    background: 'rgba(99,102,241,0.1)',
                    padding: '12px',
                    borderRadius: '12px',
                    border: '1px solid rgba(99,102,241,0.2)',
                  }}>
                    <div style={{ fontSize: '11px', color: '#94a3b8', marginBottom: '4px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>🕐 Time</div>
                    <div style={{ fontSize: '14px', color: '#e2e8f0', fontWeight: '600' }}>{show.time}</div>
                  </div>
                  <div style={{
                    background: 'rgba(99,102,241,0.1)',
                    padding: '12px',
                    borderRadius: '12px',
                    border: '1px solid rgba(99,102,241,0.2)',
                  }}>
                    <div style={{ fontSize: '11px', color: '#94a3b8', marginBottom: '4px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>📍 Venue</div>
                    <div style={{ fontSize: '14px', color: '#e2e8f0', fontWeight: '600' }}>{show.venue}</div>
                  </div>
                  <div style={{
                    background: 'rgba(99,102,241,0.1)',
                    padding: '12px',
                    borderRadius: '12px',
                    border: '1px solid rgba(99,102,241,0.2)',
                  }}>
                    <div style={{ fontSize: '11px', color: '#94a3b8', marginBottom: '4px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>💰 Price</div>
                    <div style={{ fontSize: '14px', color: '#e2e8f0', fontWeight: '600' }}>${show.price}</div>
                  </div>
                </div>

                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginBottom: '20px',
                  padding: '12px 16px',
                  background: show.availableSeats > 0 
                    ? 'rgba(16,185,129,0.1)' 
                    : 'rgba(239,68,68,0.1)',
                  borderRadius: '12px',
                  border: show.availableSeats > 0 
                    ? '1px solid rgba(16,185,129,0.2)' 
                    : '1px solid rgba(239,68,68,0.2)',
                }}>
                  <span style={{
                    fontSize: '13px',
                    color: '#94a3b8',
                    textTransform: 'uppercase',
                    letterSpacing: '0.5px',
                  }}>
                    Available Seats
                  </span>
                  <span style={{
                    fontSize: '18px',
                    fontWeight: '700',
                    color: show.availableSeats > 0 ? '#10b981' : '#ef4444',
                  }}>
                    {show.availableSeats}
                  </span>
                </div>

                <button
                  disabled={show.availableSeats === 0}
                  onClick={() => onSelectShow(show)}
                  style={{
                    width: '100%',
                    padding: '14px',
                    background: show.availableSeats === 0
                      ? 'rgba(148,163,184,0.2)'
                      : 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                    color: show.availableSeats === 0 ? '#64748b' : '#ffffff',
                    border: 'none',
                    borderRadius: '12px',
                    fontSize: '15px',
                    fontWeight: '700',
                    cursor: show.availableSeats === 0 ? 'not-allowed' : 'pointer',
                    boxShadow: show.availableSeats === 0
                      ? 'none'
                      : '0 10px 30px rgba(99,102,241,0.4)',
                    transition: 'all 0.3s ease',
                    textTransform: 'uppercase',
                    letterSpacing: '1px',
                  }}
                  onMouseOver={(e) => {
                    if (show.availableSeats > 0) {
                      e.target.style.transform = 'translateY(-2px)';
                      e.target.style.boxShadow = '0 15px 40px rgba(99,102,241,0.5)';
                    }
                  }}
                  onMouseOut={(e) => {
                    if (show.availableSeats > 0) {
                      e.target.style.transform = 'translateY(0)';
                      e.target.style.boxShadow = '0 10px 30px rgba(99,102,241,0.4)';
                    }
                  }}
                >
                  {show.availableSeats === 0 ? 'Sold Out' : 'Book Now'}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ShowList;
