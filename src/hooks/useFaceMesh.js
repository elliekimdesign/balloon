import { useState, useEffect, useRef, useCallback } from 'react';
import { FaceMesh } from '@mediapipe/face_mesh';
import { Camera } from '@mediapipe/camera_utils';

const useFaceMesh = () => {
  const [isCameraOn, setIsCameraOn] = useState(false);
  const [puckerScore, setPuckerScore] = useState(0);
  const [bestScore, setBestScore] = useState(0);
  const [isPopped, setIsPopped] = useState(false);
  const [error, setError] = useState(null);
  const [isInitialized, setIsInitialized] = useState(false);
  const [faceDetected, setFaceDetected] = useState(false);
  
  const faceMeshRef = useRef(null);
  const cameraRef = useRef(null);
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const animationFrameRef = useRef(null);
  
  // Exponential moving average for smoothing
  const smoothedScoreRef = useRef(0);
  const alpha = 0.15; // Smoothing factor - 더 민감하게
  
  // Frame counter to ignore initial frames
  const frameCountRef = useRef(0);
  const validFramesRef = useRef(0);
  
  // Previous score for gradual changes
  const prevScoreRef = useRef(0);
  const scoreChangeThreshold = 3; // 점수 변화 임계값을 더 낮게 조정
  const consecutivePuckerRef = useRef(0); // 연속 퍼커 카운터
  const lastPuckerTimeRef = useRef(0); // 마지막 퍼커 시간
  const bestScoreRef = useRef(0); // 최고 점수를 useRef로 관리
  const isPoppedRef = useRef(false); // 풍선 터짐 상태를 useRef로 관리

  const onResults = useCallback((results) => {
    frameCountRef.current++;
    
    // Ignore first 30 frames to let camera stabilize
    if (frameCountRef.current < 30) {
      return;
    }
    
    if (results.multiFaceLandmarks && results.multiFaceLandmarks.length > 0) {
      const landmarks = results.multiFaceLandmarks[0];
      
      // Check if we have valid face landmarks
      if (!landmarks || landmarks.length < 300) {
        setFaceDetected(false);
        return;
      }
      
      // 더 정확한 입술 랜드마크 사용
      const upperOuterLip = landmarks[0];   // Upper outer lip
      const lowerOuterLip = landmarks[17];  // Lower outer lip
      const upperInnerLip = landmarks[13];  // Upper inner lip
      const lowerInnerLip = landmarks[14];  // Lower inner lip
      const leftMouth = landmarks[61];      // Left mouth corner
      const rightMouth = landmarks[291];    // Right mouth corner
      
      if (upperOuterLip && lowerOuterLip && upperInnerLip && lowerInnerLip && leftMouth && rightMouth) {
        // Validate landmark coordinates (should be between 0 and 1)
        if (upperOuterLip.x < 0 || upperOuterLip.x > 1 || upperOuterLip.y < 0 || upperOuterLip.y > 1 ||
            lowerOuterLip.x < 0 || lowerOuterLip.x > 1 || lowerOuterLip.y < 0 || lowerOuterLip.y > 1 ||
            upperInnerLip.x < 0 || upperInnerLip.x > 1 || upperInnerLip.y < 0 || upperInnerLip.y > 1 ||
            lowerInnerLip.x < 0 || lowerInnerLip.x > 1 || lowerInnerLip.y < 0 || lowerInnerLip.y > 1 ||
            leftMouth.x < 0 || leftMouth.x > 1 || leftMouth.y < 0 || leftMouth.y > 1 ||
            rightMouth.x < 0 || rightMouth.x > 1 || rightMouth.y < 0 || rightMouth.y > 1) {
          setFaceDetected(false);
          return;
        }
        
        // Calculate multiple distance metrics for better pucker detection
        const innerLipDistance = Math.sqrt(
          Math.pow(upperInnerLip.x - lowerInnerLip.x, 2) +
          Math.pow(upperInnerLip.y - lowerInnerLip.y, 2)
        );
        
        const outerLipDistance = Math.sqrt(
          Math.pow(upperOuterLip.x - lowerOuterLip.x, 2) +
          Math.pow(upperOuterLip.y - lowerOuterLip.y, 2)
        );
        
        const mouthWidth = Math.sqrt(
          Math.pow(leftMouth.x - rightMouth.x, 2) +
          Math.pow(leftMouth.y - rightMouth.y, 2)
        );
        
        // Validate distances (should be reasonable values)
        if (mouthWidth > 0 && mouthWidth < 0.5 && innerLipDistance < 0.3 && outerLipDistance < 0.4) {
          setFaceDetected(true);
          validFramesRef.current++;
          
          // Only calculate score after we have enough valid frames
          if (validFramesRef.current > 10) {
            // Enhanced pucker score calculation
            // Combine inner and outer lip distances for better accuracy
            const innerRatio = innerLipDistance / mouthWidth;
            const outerRatio = outerLipDistance / mouthWidth;
            
            // Weighted combination - inner lips are more important for pucker
            const combinedRatio = (innerRatio * 0.7) + (outerRatio * 0.3);
            
            // Calculate pucker score (inverted so higher pucker = higher score)
            const rawScore = Math.max(0, 1 - combinedRatio);
            
            // Apply exponential moving average smoothing
            smoothedScoreRef.current = alpha * rawScore + (1 - alpha) * smoothedScoreRef.current;
            
            const newScore = Math.round(smoothedScoreRef.current * 100);
            const currentTime = Date.now();
            
            // 연속 퍼커 감지 및 점수 조정
            if (newScore > prevScoreRef.current) {
              // 점수가 올라갈 때 (퍼커할 때)
              const timeSinceLastPucker = currentTime - lastPuckerTimeRef.current;
              
              if (timeSinceLastPucker > 500) { // 0.5초 이상 간격이면 새로운 퍼커로 간주
                consecutivePuckerRef.current = 1;
              } else {
                consecutivePuckerRef.current++;
              }
              
              lastPuckerTimeRef.current = currentTime;
              
              // 연속 퍼커에 따라 점수 증가량 조정
              let scoreIncrease = Math.min(scoreChangeThreshold, newScore - prevScoreRef.current);
              
              // 연속 퍼커일수록 더 민감하게 반응
              if (consecutivePuckerRef.current > 1) {
                scoreIncrease = Math.min(scoreIncrease + 1, 5);
              }
              
              const adjustedScore = Math.min(100, prevScoreRef.current + scoreIncrease);
              setPuckerScore(adjustedScore);
              prevScoreRef.current = adjustedScore;
              
            } else if (newScore < prevScoreRef.current) {
              // 점수가 내려갈 때 (입을 벌릴 때) - 더 빠르게 반응
              const scoreDecrease = Math.min(scoreChangeThreshold, prevScoreRef.current - newScore);
              const adjustedScore = Math.max(0, prevScoreRef.current - scoreDecrease);
              setPuckerScore(adjustedScore);
              prevScoreRef.current = adjustedScore;
              
              // 입을 벌리면 연속 퍼커 카운터 리셋
              if (adjustedScore < prevScoreRef.current * 0.8) {
                consecutivePuckerRef.current = 0;
              }
            }
            
            // Update best score
            if (prevScoreRef.current > bestScoreRef.current) {
              bestScoreRef.current = prevScoreRef.current;
              setBestScore(prevScoreRef.current);
            }
            
            // Check if balloon should pop (threshold at 80)
            if (prevScoreRef.current >= 80 && !isPoppedRef.current) {
              isPoppedRef.current = true;
              setIsPopped(true);
              // Reset score after pop
              setTimeout(() => {
                setPuckerScore(0);
                smoothedScoreRef.current = 0;
                prevScoreRef.current = 0;
                consecutivePuckerRef.current = 0;
                isPoppedRef.current = false;
              }, 1000);
            }
          }
        } else {
          setFaceDetected(false);
        }
      } else {
        setFaceDetected(false);
      }
    } else {
      setFaceDetected(false);
    }
  }, [alpha]);

  const startCamera = useCallback(async () => {
    try {
      setError(null);
      setFaceDetected(false);
      frameCountRef.current = 0;
      validFramesRef.current = 0;
      setPuckerScore(0);
      smoothedScoreRef.current = 0;
      prevScoreRef.current = 0;
      consecutivePuckerRef.current = 0;
      lastPuckerTimeRef.current = 0;
      bestScoreRef.current = 0; // Reset best score on start
      isPoppedRef.current = false; // Reset pop state on start
      
      console.log('Starting camera initialization...');
      console.log('Video ref current:', videoRef.current);
      
      // Check if video element exists
      if (!videoRef.current) {
        throw new Error('Video element not found. Please try refreshing the page.');
      }

      console.log('Video element found, requesting camera permissions...');

      // Request camera permissions first
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { 
          width: { ideal: 640 },
          height: { ideal: 480 },
          facingMode: 'user'
        } 
      });

      console.log('Camera stream obtained:', stream);

      // Set the stream to video element
      videoRef.current.srcObject = stream;
      
      // Wait for video to be ready
      await new Promise((resolve, reject) => {
        const timeout = setTimeout(() => reject(new Error('Video loading timeout')), 5000);
        
        videoRef.current.onloadedmetadata = () => {
          clearTimeout(timeout);
          console.log('Video metadata loaded');
          resolve();
        };
        
        videoRef.current.onerror = () => {
          clearTimeout(timeout);
          reject(new Error('Video loading failed'));
        };
        
        videoRef.current.play().catch(reject);
      });

      console.log('Video is ready, initializing FaceMesh...');

      // Initialize FaceMesh
      if (!faceMeshRef.current) {
        faceMeshRef.current = new FaceMesh({
          locateFile: (file) => {
            return `https://cdn.jsdelivr.net/npm/@mediapipe/face_mesh/${file}`;
          }
        });

        faceMeshRef.current.setOptions({
          maxNumFaces: 1,
          refineLandmarks: true,
          minDetectionConfidence: 0.5,
          minTrackingConfidence: 0.5
        });

        faceMeshRef.current.onResults(onResults);
      }

      console.log('FaceMesh initialized, setting up camera...');

      // Initialize Camera
      if (!cameraRef.current) {
        cameraRef.current = new Camera(videoRef.current, {
          onFrame: async () => {
            if (videoRef.current && faceMeshRef.current && !videoRef.current.paused && !videoRef.current.ended) {
              try {
                await faceMeshRef.current.send({ image: videoRef.current });
              } catch (err) {
                console.warn('Frame processing error:', err);
              }
            }
          },
          width: 640,
          height: 480
        });
      }

      console.log('Starting MediaPipe camera...');
      await cameraRef.current.start();
      setIsCameraOn(true);
      setIsInitialized(true);
      console.log('Camera started successfully!');
      
    } catch (error) {
      console.error('Error starting camera:', error);
      setError(error.message);
      
      // Clean up any partial initialization
      if (videoRef.current && videoRef.current.srcObject) {
        const tracks = videoRef.current.srcObject.getTracks();
        tracks.forEach(track => track.stop());
        videoRef.current.srcObject = null;
      }
    }
  }, [onResults]);

  const stopCamera = useCallback(() => {
    try {
      if (cameraRef.current) {
        cameraRef.current.stop();
      }
      
      if (videoRef.current && videoRef.current.srcObject) {
        const tracks = videoRef.current.srcObject.getTracks();
        tracks.forEach(track => track.stop());
        videoRef.current.srcObject = null;
      }
      
      setIsCameraOn(false);
      setError(null);
      setFaceDetected(false);
      setPuckerScore(0);
      smoothedScoreRef.current = 0;
      prevScoreRef.current = 0;
      consecutivePuckerRef.current = 0;
      lastPuckerTimeRef.current = 0;
      bestScoreRef.current = 0; // Reset best score on stop
      isPoppedRef.current = false; // Reset pop state on stop
      frameCountRef.current = 0;
      validFramesRef.current = 0;
      
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    } catch (error) {
      console.error('Error stopping camera:', error);
    }
  }, []);

  const handlePop = useCallback(() => {
    isPoppedRef.current = true;
    setIsPopped(true);
    // Reset balloon size after pop
    setTimeout(() => {
      isPoppedRef.current = false;
      setIsPopped(false);
      setPuckerScore(0);
      smoothedScoreRef.current = 0;
      prevScoreRef.current = 0;
      consecutivePuckerRef.current = 0;
      lastPuckerTimeRef.current = 0;
      frameCountRef.current = 0;
      validFramesRef.current = 0;
    }, 2000);
  }, []);

  useEffect(() => {
    return () => {
      stopCamera();
    };
  }, [stopCamera]);

  // Sync bestScoreRef with bestScore state
  useEffect(() => {
    bestScoreRef.current = bestScore;
  }, [bestScore]);

  return {
    isCameraOn,
    puckerScore,
    bestScore,
    isPopped,
    error,
    isInitialized,
    faceDetected,
    startCamera,
    stopCamera,
    handlePop,
    videoRef,
    canvasRef
  };
};

export default useFaceMesh;
