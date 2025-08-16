import React from 'react';

const ScoreDisplay = ({ puckerScore, bestScore, isCameraOn }) => {
  return (
    <div
      style={{
        position: 'absolute',
        top: '20px',
        right: '20px',
        display: 'flex',
        flexDirection: 'column',
        gap: '15px',
        zIndex: 20
      }}
    >
      {/* Live Score */}
      <div
        style={{
          backgroundColor: 'rgba(255, 255, 255, 0.05)',
          borderRadius: '20px',
          padding: '25px',
          boxShadow: '0 8px 32px rgba(0, 0, 0, 0.2)',
          backdropFilter: 'blur(20px)',
          border: '1px solid rgba(255, 255, 255, 0.1)',
          textAlign: 'center',
          minWidth: '140px',
          transition: 'all 0.3s ease'
        }}
      >
        <div
          style={{
            fontSize: '12px',
            color: 'rgba(255, 255, 255, 0.6)',
            marginBottom: '10px',
            fontWeight: '400',
            letterSpacing: '1px',
            textTransform: 'uppercase'
          }}
        >
          Live Score
        </div>
        <div
          style={{
            fontSize: '36px',
            fontWeight: '300',
            color: isCameraOn ? 'rgba(255, 255, 255, 0.9)' : 'rgba(255, 255, 255, 0.4)',
            transition: 'color 0.3s ease',
            fontFamily: 'Inter, sans-serif'
          }}
        >
          {puckerScore}
        </div>
        <div
          style={{
            fontSize: '10px',
            color: 'rgba(255, 255, 255, 0.4)',
            marginTop: '6px',
            letterSpacing: '0.5px'
          }}
        >
          {isCameraOn ? 'Active' : 'Inactive'}
        </div>
      </div>

      {/* Best Score */}
      <div
        style={{
          background: 'linear-gradient(135deg, rgba(255, 215, 0, 0.1) 0%, rgba(255, 215, 0, 0.05) 100%)',
          borderRadius: '20px',
          padding: '25px',
          boxShadow: '0 8px 32px rgba(255, 215, 0, 0.1)',
          backdropFilter: 'blur(20px)',
          border: '1px solid rgba(255, 215, 0, 0.2)',
          textAlign: 'center',
          minWidth: '140px',
          transition: 'all 0.3s ease'
        }}
      >
        <div
          style={{
            fontSize: '12px',
            color: 'rgba(255, 215, 0, 0.7)',
            marginBottom: '10px',
            fontWeight: '400',
            letterSpacing: '1px',
            textTransform: 'uppercase'
          }}
        >
          Best Score
        </div>
        <div
          style={{
            fontSize: '36px',
            fontWeight: '300',
            color: 'rgba(255, 215, 0, 0.9)',
            fontFamily: 'Inter, sans-serif'
          }}
        >
          {bestScore}
        </div>
        <div
          style={{
            fontSize: '10px',
            color: 'rgba(255, 215, 0, 0.5)',
            marginTop: '6px',
            letterSpacing: '0.5px'
          }}
        >
          Session Record
        </div>
      </div>
    </div>
  );
};

export default ScoreDisplay;
