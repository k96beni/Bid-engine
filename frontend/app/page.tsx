'use client';

import { useEffect, useState } from 'react';

export default function Home() {
  const [apiStatus, setApiStatus] = useState<string>('laddar...');

  useEffect(() => {
    fetch('/healthz')
      .then(res => res.json())
      .then(data => {
        if (data.status === 'healthy') {
          setApiStatus('ansluten ✓');
        }
      })
      .catch(() => {
        setApiStatus('ej ansluten');
      });
  }, []);

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: '100vh',
      padding: '20px',
      textAlign: 'center'
    }}>
      <h1 style={{
        fontSize: '3rem',
        fontWeight: 'bold',
        margin: '0 0 1rem 0',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        backgroundClip: 'text'
      }}>
        Elkreditmarknad
      </h1>

      <p style={{
        fontSize: '1.5rem',
        color: '#666',
        margin: '0 0 2rem 0'
      }}>
        laddar...
      </p>

      <div style={{
        padding: '1rem 2rem',
        backgroundColor: 'white',
        borderRadius: '8px',
        boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
        fontSize: '0.9rem',
        color: '#999'
      }}>
        API-status: <strong style={{ color: apiStatus.includes('✓') ? '#10b981' : '#ef4444' }}>
          {apiStatus}
        </strong>
      </div>

      <div style={{
        marginTop: '3rem',
        fontSize: '0.875rem',
        color: '#999'
      }}>
        ChargeNode Elkreditmarknad MVP v0.1.0
      </div>
    </div>
  );
}
