import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Payment = () => {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    const fetchBookings = async () => {
      const res = await axios.get('http://localhost:5000/api/bookings');
      setBookings(res.data);
    };
    fetchBookings();
  }, []);

  const handlePay = async (id) => {
    try {
      await axios.put(`http://localhost:5000/api/bookings/${id}/pay`);
      alert('Payment successful');
      const res = await axios.get('http://localhost:5000/api/bookings');
      setBookings(res.data);
    } catch (err) {
      alert('Payment failed');
    }
  };

  const handleCancel = async (id) => {
    try {
      await axios.put(`http://localhost:5000/api/bookings/${id}/cancel`);
      alert('Booking cancelled & refunded ');
      const res = await axios.get('http://localhost:5000/api/bookings');
      setBookings(res.data);
    } catch (err) {
      alert('Cancellation failed ');
    }
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'paid': return { bg: 'rgba(16,185,129,0.1)', border: 'rgba(16,185,129,0.3)', text: '#10b981' };
      case 'pending': return { bg: 'rgba(245,158,11,0.1)', border: 'rgba(245,158,11,0.3)', text: '#f59e0b' };
      case 'cancelled': return { bg: 'rgba(239,68,68,0.1)', border: 'rgba(239,68,68,0.3)', text: '#ef4444' };
      default: return { bg: 'rgba(148,163,184,0.1)', border: 'rgba(148,163,184,0.3)', text: '#94a3b8' };
    }
  };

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
            My Bookings
          </h2>
          <p style={{
            color: '#94a3b8',
            fontSize: '16px',
          }}>
            Manage your tickets and reservations
          </p>
        </div>

        {bookings.length === 0 ? (
          <div style={{
            textAlign: 'center',
            padding: '80px 20px',
          }}>
            <div style={{
              fontSize: '64px',
              marginBottom: '24px',
            }}>🎫</div>
            <h3 style={{
              color: '#e2e8f0',
              fontSize: '24px',
              fontWeight: '600',
              marginBottom: '12px',
            }}>
              No Bookings Yet
            </h3>
            <p style={{
              color: '#94a3b8',
              fontSize: '16px',
            }}>
              Start exploring shows and book your first ticket!
            </p>
          </div>
        ) : (
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(380px, 1fr))',
              gap: '24px',
            }}
          >
            {bookings.map((booking) => {
              const statusColors = getStatusColor(booking.paymentStatus);
              if (!booking.show) return null;
              return (
                <div
                  key={booking._id}
                  style={{
                    background: 'rgba(26, 26, 46, 0.6)',
                    backdropFilter: 'blur(10px)',
                    borderRadius: '20px',
                    border: '1px solid rgba(99,102,241,0.2)',
                    overflow: 'hidden',
                    transition: 'all 0.3s ease',
                  }}
                  onMouseOver={(e) => {
                    e.currentTarget.style.transform = 'translateY(-4px)';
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
                    padding: '20px 24px',
                    borderBottom: '1px solid rgba(99,102,241,0.2)',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                  }}>
                    <h3
                      style={{
                        fontSize: '20px',
                        fontWeight: '700',
                        color: '#e2e8f0',
                        margin: 0,
                      }}
                    >
                      {booking.show.title}
                    </h3>
                    <div style={{
                      background: statusColors.bg,
                      border: `1px solid ${statusColors.border}`,
                      color: statusColors.text,
                      padding: '6px 12px',
                      borderRadius: '20px',
                      fontSize: '12px',
                      fontWeight: '700',
                      textTransform: 'uppercase',
                      letterSpacing: '0.5px',
                    }}>
                      {booking.paymentStatus}
                    </div>
                  </div>

                  <div style={{ padding: '24px' }}>
                    <div style={{
                      background: 'rgba(99,102,241,0.1)',
                      padding: '16px',
                      borderRadius: '12px',
                      border: '1px solid rgba(99,102,241,0.2)',
                      marginBottom: '20px',
                    }}>
                      <div style={{
                        fontSize: '12px',
                        color: '#94a3b8',
                        marginBottom: '8px',
                        textTransform: 'uppercase',
                        letterSpacing: '0.5px',
                      }}>
                        🎟️ Your Seats
                      </div>
                      <div style={{
                        display: 'flex',
                        flexWrap: 'wrap',
                        gap: '8px',
                      }}>
                        {booking.seats.map((seat, idx) => (
                          <span key={idx} style={{
                            background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                            color: '#fff',
                            padding: '6px 12px',
                            borderRadius: '8px',
                            fontSize: '14px',
                            fontWeight: '600',
                          }}>
                            {seat}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div style={{
                      display: 'grid',
                      gridTemplateColumns: '1fr 1fr',
                      gap: '12px',
                      marginBottom: '20px',
                    }}>
                      <div style={{
                        background: 'rgba(15, 15, 35, 0.5)',
                        padding: '12px',
                        borderRadius: '10px',
                      }}>
                        <div style={{ fontSize: '11px', color: '#94a3b8', marginBottom: '4px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>📅 Date</div>
                        <div style={{ fontSize: '13px', color: '#e2e8f0', fontWeight: '600' }}>{booking.show.date}</div>
                      </div>
                      <div style={{
                        background: 'rgba(15, 15, 35, 0.5)',
                        padding: '12px',
                        borderRadius: '10px',
                      }}>
                        <div style={{ fontSize: '11px', color: '#94a3b8', marginBottom: '4px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>🕐 Time</div>
                        <div style={{ fontSize: '13px', color: '#e2e8f0', fontWeight: '600' }}>{booking.show.time}</div>
                      </div>
                    </div>

                    {booking.paymentStatus === 'pending' && (
                      <button
                        onClick={() => handlePay(booking._id)}
                        style={{
                          width: '100%',
                          padding: '14px',
                          background: 'linear-gradient(135deg, #10b981, #059669)',
                          color: '#ffffff',
                          border: 'none',
                          borderRadius: '12px',
                          fontSize: '15px',
                          fontWeight: '700',
                          cursor: 'pointer',
                          boxShadow: '0 10px 30px rgba(16,185,129,0.4)',
                          transition: 'all 0.3s ease',
                          textTransform: 'uppercase',
                          letterSpacing: '1px',
                        }}
                        onMouseOver={(e) => {
                          e.target.style.transform = 'translateY(-2px)';
                          e.target.style.boxShadow = '0 15px 40px rgba(16,185,129,0.5)';
                        }}
                        onMouseOut={(e) => {
                          e.target.style.transform = 'translateY(0)';
                          e.target.style.boxShadow = '0 10px 30px rgba(16,185,129,0.4)';
                        }}
                      >
                        💳 Pay Now
                      </button>
                    )}

                    {booking.paymentStatus === 'paid' && (
                      <button
                        onClick={() => handleCancel(booking._id)}
                        style={{
                          width: '100%',
                          padding: '14px',
                          background: 'rgba(239,68,68,0.1)',
                          color: '#ef4444',
                          border: '1px solid rgba(239,68,68,0.3)',
                          borderRadius: '12px',
                          fontSize: '15px',
                          fontWeight: '700',
                          cursor: 'pointer',
                          transition: 'all 0.3s ease',
                          textTransform: 'uppercase',
                          letterSpacing: '1px',
                        }}
                        onMouseOver={(e) => {
                          e.target.style.background = 'rgba(239,68,68,0.2)';
                          e.target.style.borderColor = 'rgba(239,68,68,0.5)';
                        }}
                        onMouseOut={(e) => {
                          e.target.style.background = 'rgba(239,68,68,0.1)';
                          e.target.style.borderColor = 'rgba(239,68,68,0.3)';
                        }}
                      >
                        ❌ Cancel & Refund
                      </button>
                    )}

                    {booking.paymentStatus === 'cancelled' && (
                      <div style={{
                        width: '100%',
                        padding: '14px',
                        background: 'rgba(148,163,184,0.1)',
                        color: '#94a3b8',
                        border: '1px solid rgba(148,163,184,0.2)',
                        borderRadius: '12px',
                        fontSize: '15px',
                        fontWeight: '700',
                        textAlign: 'center',
                        textTransform: 'uppercase',
                        letterSpacing: '1px',
                      }}>
                        Booking Cancelled
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default Payment;
