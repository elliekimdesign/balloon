import React, { useState } from 'react';
import Balloon from './components/Balloon';
import WebcamView from './components/WebcamView';
import ScoreDisplay from './components/ScoreDisplay';
import StartButton from './components/StartButton';
import useFaceMesh from './hooks/useFaceMesh';

function App() {
  const { 
    isCameraOn, 
    startCamera, 
    stopCamera, 
    puckerScore, 
    bestScore, 
    isPopped, 
    handlePop, 
    faceDetected,
    error 
  } = useFaceMesh();

  return (
    <div className="App">
      {/* Beautiful bright sky background with continuous clouds */}
      <div className="cloud cloud1"></div>
      <div className="cloud cloud2"></div>
      <div className="cloud cloud3"></div>
      <div className="cloud cloud4"></div>
      <div className="cloud cloud5"></div>
      <div className="cloud cloud6"></div>
      <div className="cloud cloud7"></div>
      <div className="cloud cloud8"></div>
      <div className="cloud cloud9"></div>
      <div className="cloud cloud10"></div>
      <div className="cloud cloud11"></div>
      <div className="cloud cloud12"></div>
      <div className="cloud cloud13"></div>
      <div className="cloud cloud14"></div>
      <div className="cloud cloud15"></div>
      <div className="cloud cloud16"></div>
      <div className="cloud cloud17"></div>
      <div className="cloud cloud18"></div>
      <div className="cloud cloud19"></div>
      <div className="cloud cloud20"></div>
      
      {/* Main components */}
      <Balloon 
        score={puckerScore} 
        isPopped={isPopped} 
        onPop={handlePop}
        faceDetected={faceDetected}
      />
      
      <WebcamView isCameraOn={isCameraOn} />
      
      <ScoreDisplay 
        liveScore={puckerScore} 
        bestScore={bestScore} 
      />
      
      <StartButton 
        isCameraOn={isCameraOn} 
        onToggle={isCameraOn ? stopCamera : startCamera} 
      />
      
      {/* Error display */}
      {error && (
        <div style={{
          position: 'fixed',
          top: '20px',
          left: '50%',
          transform: 'translateX(-50%)',
          background: 'rgba(255, 255, 255, 0.9)',
          color: '#e74c3c',
          padding: '12px 24px',
          borderRadius: '8px',
          fontSize: '14px',
          fontWeight: '500',
          zIndex: 1000,
          boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
          backdropFilter: 'blur(10px)'
        }}>
          {error}
        </div>
      )}
    </div>
  );
}

export default App;
