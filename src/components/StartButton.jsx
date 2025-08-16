import React from 'react';

const StartButton = ({ isCameraOn, onStartCamera, onStopCamera }) => {
  return (
    <div
      style={{
        position: 'absolute',
        bottom: '35%',
        left: '50%',
        transform: 'translate(-50%, 50%)',
        zIndex: 30
      }}
    >
      <button
        onClick={isCameraOn ? onStopCamera : onStartCamera}
        style={{
          padding: '22px 45px',
          fontSize: '22px',
          fontWeight: '300',
          backgroundColor: isCameraOn 
            ? 'rgba(244, 67, 54, 0.1)' 
            : 'rgba(76, 175, 80, 0.1)',
          color: 'rgba(255, 255, 255, 0.9)',
          border: `1px solid ${isCameraOn 
            ? 'rgba(244, 67, 54, 0.3)' 
            : 'rgba(76, 175, 80, 0.3)'}`,
          borderRadius: '50px',
          cursor: 'pointer',
          boxShadow: '0 8px 32px rgba(0, 0, 0, 0.3)',
          transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
          backdropFilter: 'blur(25px)',
          minWidth: '220px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '12px',
          fontFamily: 'Inter, sans-serif',
          letterSpacing: '0.5px'
        }}
        onMouseEnter={(e) => {
          e.target.style.transform = 'translate(-50%, 50%) scale(1.05)';
          e.target.style.boxShadow = '0 12px 40px rgba(0, 0, 0, 0.4)';
          e.target.style.backgroundColor = isCameraOn 
            ? 'rgba(244, 67, 54, 0.15)' 
            : 'rgba(76, 175, 80, 0.15)';
        }}
        onMouseLeave={(e) => {
          e.target.style.transform = 'translate(-50%, 50%) scale(1)';
          e.target.style.boxShadow = '0 8px 32px rgba(0, 0, 0, 0.3)';
          e.target.style.backgroundColor = isCameraOn 
            ? 'rgba(244, 67, 54, 0.1)' 
            : 'rgba(76, 175, 80, 0.1)';
        }}
      >
        {isCameraOn ? (
          <>
            <span style={{ fontSize: '18px', opacity: 0.8 }}>⏹️</span>
            Stop Camera
          </>
        ) : (
          <>
            <span style={{ fontSize: '18px', opacity: 0.8 }}>📷</span>
            Start Camera
          </>
        )}
      </button>
      
      {/* Instructions */}
      {!isCameraOn && (
        <div
          style={{
            marginTop: '25px',
            textAlign: 'center',
            color: 'rgba(255, 255, 255, 0.5)',
            fontSize: '14px',
            textShadow: 'none',
            maxWidth: '320px',
            fontFamily: 'Inter, sans-serif',
            fontWeight: '300',
            letterSpacing: '0.3px',
            lineHeight: '1.6'
          }}
        >
          Click to start tracking your pucker! 
          <br />
          Pucker your lips to grow the balloon!
        </div>
      )}
    </div>
  );
};

export default StartButton;
