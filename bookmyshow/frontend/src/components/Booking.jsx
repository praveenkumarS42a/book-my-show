import React, { useState } from 'react';
import axios from 'axios';

const Booking = ({ show, onBook }) => {
  const [seats, setSeats] = useState([]);
  const [focusedField, setFocusedField] = useState(false);

  const handleBook = async () => {
    try {
      const response = await axios.post('http://localhost:5000/api/bookings', {
        showId: show._id,
        seats,
      });
      alert(`✅ Booking successful! Total: ₹${response.data.totalAmount} (including ₹${response.data.convenienceFee} convenience fee)`);
      onBook();
    } catch (err) {
      console.error('Booking error:', err);
      const errorMessage = err.response?.data?.message || err.response?.data?.error || 'Booking failed. Please try again.';
      alert(`❌ ${errorMessage}`);
    }
  };

  return (
    <div
      style={{
        minHeight: 'calc(100vh - 80px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '48px 24px',
      }}
    >
      <div
        style={{
          background: 'rgba(26, 26, 46, 0.6)',
          backdropFilter: 'blur(20px)',
          width: '100%',
          maxWidth: '700px',
          padding: '48px',
          borderRadius: '24px',
          border: '1px solid rgba(99,102,241,0.2)',
          boxShadow: '0 20px 60px rgba(0, 0, 0, 0.5)',
        }}
      >
        <div style={{
          textAlign: 'center',
          marginBottom: '40px',
        }}>
          <h2
            style={{
              color: '#e2e8f0',
              fontSize: '32px',
              fontWeight: '700',
              marginBottom: '12px',
            }}
          >
            Book Your Seats
          </h2>
          <p style={{
            color: '#94a3b8',
            fontSize: '15px',
          }}>
            Complete your booking for an amazing experience
          </p>
        </div>

        <div style={{
          background: 'linear-gradient(135deg, rgba(99,102,241,0.2), rgba(139,92,246,0.2))',
          padding: '24px',
          borderRadius: '16px',
          border: '1px solid rgba(99,102,241,0.2)',
          marginBottom: '32px',
        }}>
          <h3 style={{
            color: '#e2e8f0',
            fontSize: '22px',
            fontWeight: '700',
            marginBottom: '16px',
          }}>
            {show.title}
          </h3>
          
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(2, 1fr)',
            gap: '12px',
          }}>
            <div style={{
              background: 'rgba(15, 15, 35, 0.5)',
              padding: '12px',
              borderRadius: '10px',
            }}>
              <div style={{ fontSize: '11px', color: '#94a3b8', marginBottom: '4px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>📅 Date</div>
              <div style={{ fontSize: '14px', color: '#e2e8f0', fontWeight: '600' }}>{show.date}</div>
            </div>
            <div style={{
              background: 'rgba(15, 15, 35, 0.5)',
              padding: '12px',
              borderRadius: '10px',
            }}>
              <div style={{ fontSize: '11px', color: '#94a3b8', marginBottom: '4px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>🕐 Time</div>
              <div style={{ fontSize: '14px', color: '#e2e8f0', fontWeight: '600' }}>{show.time}</div>
            </div>
            <div style={{
              background: 'rgba(15, 15, 35, 0.5)',
              padding: '12px',
              borderRadius: '10px',
            }}>
              <div style={{ fontSize: '11px', color: '#94a3b8', marginBottom: '4px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>📍 Venue</div>
              <div style={{ fontSize: '14px', color: '#e2e8f0', fontWeight: '600' }}>{show.venue}</div>
            </div>
            <div style={{
              background: 'rgba(15, 15, 35, 0.5)',
              padding: '12px',
              borderRadius: '10px',
            }}>
              <div style={{ fontSize: '11px', color: '#94a3b8', marginBottom: '4px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>💰 Price</div>
              <div style={{ fontSize: '14px', color: '#e2e8f0', fontWeight: '600' }}>${show.price}</div>
            </div>
          </div>
        </div>

        <div style={{ marginBottom: '32px' }}>
          <label style={{
            display: 'block',
            color: '#94a3b8',
            fontSize: '13px',
            fontWeight: '600',
            marginBottom: '12px',
            textTransform: 'uppercase',
            letterSpacing: '0.5px',
          }}>
            Select Your Seats
          </label>
          <input
            type="text"
            placeholder="Enter seat numbers (e.g., A1, A2, B3)"
            value={seats.join(',')}
            onChange={(e) => setSeats(e.target.value.split(',').map(s => s.trim()).filter(s => s))}
            onFocus={() => setFocusedField(true)}
            onBlur={() => setFocusedField(false)}
            style={{
              width: '100%',
              padding: '16px 18px',
              fontSize: '15px',
              borderRadius: '12px',
              border: focusedField 
                ? '2px solid #6366f1' 
                : '2px solid rgba(99,102,241,0.2)',
              background: 'rgba(15, 15, 35, 0.5)',
              color: '#e2e8f0',
              outline: 'none',
              transition: 'all 0.3s ease',
            }}
          />
          <p style={{
            color: '#94a3b8',
            fontSize: '13px',
            marginTop: '8px',
            fontStyle: 'italic',
          }}>
            💡 Separate multiple seats with commas
          </p>
        </div>

        {seats.length > 0 && (
          <div style={{
            background: 'rgba(99,102,241,0.1)',
            padding: '16px',
            borderRadius: '12px',
            border: '1px solid rgba(99,102,241,0.2)',
            marginBottom: '32px',
          }}>
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}>
              <span style={{ color: '#94a3b8', fontSize: '14px' }}>Selected Seats:</span>
              <span style={{ color: '#e2e8f0', fontWeight: '700', fontSize: '16px' }}>{seats.length}</span>
            </div>
            <div style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '8px',
              marginTop: '12px',
            }}>
              {seats.map((seat, idx) => (
                <span key={idx} style={{
                  background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                  color: '#fff',
                  padding: '6px 12px',
                  borderRadius: '8px',
                  fontSize: '13px',
                  fontWeight: '600',
                }}>
                  {seat}
                </span>
              ))}
            </div>
          </div>
        )}

        <button
          onClick={handleBook}
          disabled={seats.length === 0}
          style={{
            width: '100%',
            padding: '18px',
            background: seats.length === 0 
              ? 'rgba(148,163,184,0.2)' 
              : 'linear-gradient(135deg, #6366f1, #8b5cf6)',
            color: seats.length === 0 ? '#64748b' : '#ffffff',
            fontSize: '16px',
            fontWeight: '700',
            border: 'none',
            borderRadius: '12px',
            cursor: seats.length === 0 ? 'not-allowed' : 'pointer',
            boxShadow: seats.length === 0 
              ? 'none' 
              : '0 10px 30px rgba(99,102,241,0.4)',
            transition: 'all 0.3s ease',
            textTransform: 'uppercase',
            letterSpacing: '1px',
          }}
          onMouseOver={(e) => {
            if (seats.length > 0) {
              e.target.style.transform = 'translateY(-2px)';
              e.target.style.boxShadow = '0 15px 40px rgba(99,102,241,0.5)';
            }
          }}
          onMouseOut={(e) => {
            if (seats.length > 0) {
              e.target.style.transform = 'translateY(0)';
              e.target.style.boxShadow = '0 10px 30px rgba(99,102,241,0.4)';
            }
          }}
        >
          Confirm Booking
        </button>
      </div>
    </div>
  );
};

export default Booking;
