import React from 'react';

const WebcamView = ({ videoRef, isCameraOn }) => {
  return (
    <div
      style={{
        position: 'absolute',
        bottom: '20px',
        left: '20px',
        width: '220px',
        height: '165px',
        backgroundColor: 'rgba(255, 255, 255, 0.03)',
        borderRadius: '25px',
        padding: '15px',
        boxShadow: '0 8px 32px rgba(0, 0, 0, 0.3)',
        backdropFilter: 'blur(25px)',
        border: '1px solid rgba(255, 255, 255, 0.08)',
        zIndex: 20,
        transition: 'all 0.3s ease'
      }}
    >
      <div
        style={{
          width: '100%',
          height: '100%',
          borderRadius: '20px',
          overflow: 'hidden',
          backgroundColor: 'rgba(0, 0, 0, 0.2)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          position: 'relative',
          border: '1px solid rgba(255, 255, 255, 0.05)'
        }}
      >
        {/* Always render video element, but hide when camera is off */}
        <video
          key="camera-video"
          ref={videoRef}
          autoPlay
          playsInline
          muted
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            borderRadius: '20px'
          }}
        />
        
        {/* Show placeholder when camera is off */}
        {!isCameraOn && (
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'rgba(255, 255, 255, 0.4)',
              fontSize: '13px',
              textAlign: 'center',
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              fontFamily: 'Inter, sans-serif',
              letterSpacing: '0.5px'
            }}
          >
            <div style={{ fontSize: '28px', marginBottom: '10px', opacity: 0.6 }}>📷</div>
            <div style={{ fontWeight: '300' }}>Camera Off</div>
          </div>
        )}
        
        {/* Camera indicator */}
        <div
          style={{
            position: 'absolute',
            top: '12px',
            right: '12px',
            width: '10px',
            height: '10px',
            borderRadius: '50%',
            backgroundColor: isCameraOn ? 'rgba(76, 175, 80, 0.8)' : 'rgba(244, 67, 54, 0.8)',
            border: '2px solid rgba(255, 255, 255, 0.2)',
            boxShadow: '0 2px 8px rgba(0, 0, 0, 0.3)',
            transition: 'all 0.3s ease'
          }}
        />
      </div>
    </div>
  );
};

export default WebcamView;
