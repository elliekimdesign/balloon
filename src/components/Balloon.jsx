import React, { useEffect } from 'react';
import confetti from 'canvas-confetti';

const Balloon = ({ score, isPopped, onPop, faceDetected }) => {
  // 얼굴이 감지되지 않았으면 점수를 0으로 처리
  const effectiveScore = faceDetected ? score : 0;
  
  // Calculate balloon size based on score (0-100)
  const baseSize = 80;
  const maxSize = 280;
  const currentSize = baseSize + (effectiveScore / 100) * (maxSize - baseSize);
  
  // Balloon color - bright and eye-catching
  const getBalloonColor = (score) => {
    if (score < 20) return '#E91E63'; // 세련된 핑크
    if (score < 40) return '#C2185B'; // 깊은 로즈
    if (score < 60) return '#9C27B0'; // 우아한 보라
    if (score < 80) return '#673AB7'; // 세련된 바이올렛
    return '#3F51B5'; // 모던한 인디고
  };

  useEffect(() => {
    if (isPopped) {
      // Trigger confetti animation - bright and colorful
      confetti({
        particleCount: 60,
        spread: 50,
        origin: { y: 0.6 },
        colors: ['#FF6B9D', '#4ECDC4', '#45B7D1', '#96CEB4', '#FFEAA7'],
        shapes: ['circle'],
        gravity: 0.9
      });
      
      // Call onPop callback
      if (onPop) {
        onPop();
      }
    }
  }, [isPopped, onPop]);

  return (
    <div 
      style={{
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        transition: 'all 1s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
        zIndex: 10
      }}
    >
      {/* Main balloon - perfectly circular and bright */}
      <div
        style={{
          width: currentSize,
          height: currentSize,
          background: getBalloonColor(effectiveScore),
          borderRadius: '50%',
          border: '2px solid rgba(255, 255, 255, 0.6)',
          boxShadow: '0 6px 24px rgba(0, 0, 0, 0.15), inset 0 -3px 12px rgba(0, 0, 0, 0.08)',
          opacity: isPopped ? 0.3 : 1,
          transform: isPopped ? 'scale(1.1)' : 'scale(1)',
          transition: 'all 1s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
          position: 'relative',
          overflow: 'hidden'
        }}
      >
        {/* Bright balloon highlight */}
        <div
          style={{
            position: 'absolute',
            top: '20%',
            left: '25%',
            width: '18%',
            height: '18%',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(255, 255, 255, 0.8) 0%, rgba(255, 255, 255, 0.2) 70%)',
            opacity: isPopped ? 0.3 : 1
          }}
        />
      </div>
      
      {/* Balloon string - visible and nice */}
      <div
        style={{
          position: 'absolute',
          top: '100%',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '2px',
          height: currentSize * 0.3,
          background: 'linear-gradient(to bottom, rgba(100, 100, 100, 0.7), rgba(100, 100, 100, 0.3))',
          borderRadius: '1px',
          opacity: isPopped ? 0.3 : 1,
          transition: 'all 1s cubic-bezier(0.25, 0.46, 0.45, 0.94)'
        }}
      />
      
      {/* String end - visible knot */}
      <div
        style={{
          position: 'absolute',
          top: '100%',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '10px',
          height: '8px',
          background: 'rgba(100, 100, 100, 0.6)',
          borderRadius: '4px',
          opacity: isPopped ? 0.3 : 1,
          transition: 'all 1s cubic-bezier(0.25, 0.46, 0.45, 0.94)'
        }}
      />
      
      {/* Score display - clear and visible */}
      {faceDetected && effectiveScore > 0 && !isPopped && (
        <div
          style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            fontSize: Math.max(16, currentSize * 0.16),
            fontWeight: '600',
            color: 'rgba(255, 255, 255, 0.9)',
            textShadow: '0 2px 4px rgba(0, 0, 0, 0.3)',
            pointerEvents: 'none',
            fontFamily: 'Inter, sans-serif',
            letterSpacing: '0.5px'
          }}
        >
          {effectiveScore}
        </div>
      )}
      
      {/* Face detection indicator */}
      {!faceDetected && (
        <div
          style={{
            position: 'absolute',
            top: '120%',
            left: '50%',
            transform: 'translate(-50%, 0)',
            fontSize: '13px',
            color: 'rgba(255, 255, 255, 0.5)',
            textAlign: 'center',
            pointerEvents: 'none',
            width: '120px',
            fontFamily: 'Inter, sans-serif',
            fontWeight: '300',
            letterSpacing: '0.2px'
          }}
        >
          얼굴을 찾는 중...
        </div>
      )}
    </div>
  );
};

export default Balloon;
