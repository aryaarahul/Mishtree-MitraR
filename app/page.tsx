"use client";

import React, { useState, useEffect } from 'react';

/**
 * mishTee Delivery Mitra - Mobile Dashboard
 * Next.js App Router (Client Component)
 * Mobile-first, Inline-styles only, Single-file deployment.
 */

export default function DeliveryDashboard() {
  const [isPulsing, setIsPulsing] = useState(true);

  // Animation logic for the status indicator pulse
  useEffect(() => {
    const interval = setInterval(() => {
      setIsPulsing((prev) => !prev);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  // --- Design System / Inline Styles ---
  const styles = {
    wrapper: {
      maxWidth: '500px',
      margin: '0 auto',
      minHeight: '100vh',
      backgroundColor: '#F7F9FC',
      fontFamily: '-apple-system, system-ui, sans-serif',
      display: 'flex',
      flexDirection: 'column',
      padding: '24px',
      boxSizing: 'border-box',
    },
    header: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      marginTop: '20px',
      marginBottom: '40px',
    },
    logo: {
      width: '80px',
      height: '80px',
      borderRadius: '20px',
      marginBottom: '16px',
      objectFit: 'cover',
      boxShadow: '0 4px 10px rgba(0,0,0,0.1)',
    },
    title: {
      color: '#FF6B00',
      fontSize: '26px',
      fontWeight: '800',
      margin: '0',
      textAlign: 'center',
    },
    statusBadge: {
      display: 'flex',
      alignItems: 'center',
      backgroundColor: '#E7F6E8',
      padding: '8px 16px',
      borderRadius: '30px',
      marginTop: '16px',
    },
    pulseDot: {
      width: '10px',
      height: '10px',
      backgroundColor: '#22C55E',
      borderRadius: '50%',
      marginRight: '10px',
      transition: 'all 0.5s ease-in-out',
      opacity: isPulsing ? 1 : 0.4,
      boxShadow: isPulsing ? '0 0 10px #22C55E' : 'none',
    },
    statusText: {
      color: '#166534',
      fontSize: '14px',
      fontWeight: '600',
    },
    taskCard: {
      backgroundColor: '#FFFFFF',
      borderRadius: '24px',
      padding: '24px',
      boxShadow: '0 10px 25px rgba(0,0,0,0.05)',
      width: '100%',
      boxSizing: 'border-box',
      border: '1px solid #EDEDED',
      marginBottom: '30px',
    },
    cardHeader: {
      color: '#94A3B8',
      fontSize: '12px',
      fontWeight: '700',
      textTransform: 'uppercase',
      letterSpacing: '1px',
      marginBottom: '12px',
    },
    customerName: {
      color: '#1E293B',
      fontSize: '20px',
      fontWeight: '700',
      margin: '0',
    },
    address: {
      color: '#64748B',
      fontSize: '15px',
      marginTop: '8px',
      lineHeight: '1.4',
    },
    navButton: {
      width: '100%',
      backgroundColor: '#FF6B00',
      color: '#FFFFFF',
      border: 'none',
      borderRadius: '18px',
      padding: '20px',
      fontSize: '18px',
      fontWeight: '700',
      cursor: 'pointer',
      marginTop: 'auto',
      boxShadow: '0 8px 20px rgba(255, 107, 0, 0.25)',
      transition: 'transform 0.1s ease',
    },
    footer: {
      textAlign: 'center',
      color: '#CBD5E1',
      fontSize: '12px',
      marginTop: '24px',
    }
  };

  return (
    <div style={styles.wrapper}>
      {/* Brand Header */}
      <header style={styles.header}>
        <img 
          src="https://github.com/aryaarahul/MishTee-AITP-RAR/blob/main/Gemini_Generated_Image_rnuh7yrnuh7yrnuh.png?raw=true" 
          alt="mishTee Logo" 
          style={styles.logo}
        />
        <h1 style={styles.title}>mishTee Delivery Mitra</h1>
        
        <div style={styles.statusBadge}>
          <div style={styles.pulseDot}></div>
          <span style={styles.statusText}>Agent Online</span>
        </div>
      </header>

      {/* Task Card Section */}
      <div style={styles.taskCard}>
        <div style={styles.cardHeader}>Active Delivery</div>
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '15px' }}>
          <div style={{ fontSize: '24px' }}>📦</div>
          <div>
            <h2 style={styles.customerName}>Arjun Mehta</h2>
            <p style={styles.address}>
              B-104, Rosewood Heights, Sector 45<br />
              Gurgaon, Haryana 122003
            </p>
          </div>
        </div>
      </div>

      {/* Primary Action */}
      <button 
        style={styles.navButton}
        onMouseDown={(e) => (e.currentTarget.style.transform = 'scale(0.97)')}
        onMouseUp={(e) => (e.currentTarget.style.transform = 'scale(1)')}
        onClick={() => window.open('https://www.google.com/maps', '_blank')}
      >
        Start Navigation
      </button>

      <footer style={styles.footer}>
        © 2026 mishTee Delivery • Mitra App v2.4
      </footer>
    </div>
  );
}
