import React, { useState, useEffect } from 'react';
import { Check } from 'lucide-react';

const LoadingScreen = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [activeStep, setActiveStep] = useState(-1);
  const [isFadingOut, setIsFadingOut] = useState(false);

  const steps = [
    'Initializing portfolio',
    'Loading projects',
    'Connecting GitHub',
    'Loading ML models',
    'Building AI workspace',
    'Ready'
  ];

  useEffect(() => {
    // Total duration 2800ms
    const totalDuration = 2800;
    const fadeOutDuration = 400;
    
    // Progress bar animation (60fps)
    const startTime = Date.now();
    const progressInterval = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const currentProgress = Math.min((elapsed / totalDuration) * 100, 100);
      setProgress(currentProgress);
      if (elapsed >= totalDuration) {
        clearInterval(progressInterval);
      }
    }, 16);

    // Steps timing: 150ms delay between each step
    const initialDelay = 300;
    const stepDelay = 150; 
    
    const stepIntervals = steps.map((_, i) => {
      return setTimeout(() => {
        setActiveStep(i);
      }, initialDelay + i * stepDelay);
    });

    // End of loading sequence
    const endTimeout = setTimeout(() => {
      setIsFadingOut(true);
      setTimeout(() => {
        onComplete();
      }, fadeOutDuration);
    }, totalDuration);

    return () => {
      clearInterval(progressInterval);
      stepIntervals.forEach(clearTimeout);
      clearTimeout(endTimeout);
    };
  }, [onComplete]);

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      backgroundColor: '#FAF9F6',
      zIndex: 9999,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      opacity: isFadingOut ? 0 : 1,
      transition: 'opacity 400ms ease-in-out',
      pointerEvents: isFadingOut ? 'none' : 'all',
    }}>
      {/* Background Grid */}
      <div style={{
        position: 'absolute',
        inset: 0,
        backgroundImage: `
          linear-gradient(to right, rgba(236, 233, 227, 0.8) 1px, transparent 1px),
          linear-gradient(to bottom, rgba(236, 233, 227, 0.8) 1px, transparent 1px)
        `,
        backgroundSize: '64px 64px',
        opacity: 0,
        animation: 'fadeGrid 2s ease-out forwards',
      }} />

      {/* Top Left Status */}
      <div style={{
        position: 'absolute',
        top: 32,
        left: 32,
        display: 'flex',
        alignItems: 'flex-start',
        gap: 12,
        zIndex: 2,
      }}>
        <div style={{
          width: 8,
          height: 8,
          borderRadius: '50%',
          backgroundColor: '#166D4B',
          marginTop: 4,
        }} />
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 2,
        }}>
          <span style={{
            fontFamily: 'var(--font-heading)',
            fontSize: 11,
            fontWeight: 700,
            textTransform: 'uppercase',
            letterSpacing: '0.06em',
            color: '#6B7280',
          }}>System Status</span>
          <span style={{
            fontFamily: 'var(--font-mono)',
            fontSize: 12,
            color: '#6B7280',
          }}>Operational</span>
        </div>
      </div>

      {/* Center Content */}
      <div style={{
        position: 'relative',
        zIndex: 2,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        width: '100%',
        maxWidth: 420,
        padding: '0 24px',
      }}>
        <div style={{ textAlign: 'center', marginBottom: 48 }}>
          <h1 style={{
            fontFamily: 'var(--font-heading)',
            fontSize: 28,
            fontWeight: 800,
            color: '#1A1A1A',
            marginBottom: 12,
            letterSpacing: '-0.02em',
          }}>ML SYSTEM v1.0.0</h1>
          <p style={{
            fontFamily: 'var(--font-mono)',
            fontSize: 14,
            color: '#6B7280',
          }}>
            keerthi_n :: portfolio.init()
            <span style={{
              display: 'inline-block',
              marginLeft: 2,
              color: '#166D4B',
              animation: 'blink 600ms step-end infinite',
            }}>|</span>
          </p>
        </div>

        {/* Boot Process Logs */}
        <div style={{
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          gap: 16,
          marginBottom: 48,
        }}>
          {steps.map((step, i) => {
            const isActive = i <= activeStep;
            return (
              <div 
                key={i} 
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                  fontFamily: 'var(--font-body)',
                  fontSize: 15,
                  transition: 'opacity 0.3s ease, transform 0.3s ease',
                  opacity: isActive ? 1 : 0,
                  transform: isActive ? 'translateY(0)' : 'translateY(8px)'
                }}
              >
                <span style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: 13,
                  color: '#9CA3AF',
                  width: 44,
                }}>[{i + 1}/{steps.length}]</span>
                <span style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: isActive ? '#166D4B' : '#9CA3AF'
                }}>
                  <Check size={16} strokeWidth={3} />
                </span>
                <span style={{
                  fontWeight: 500,
                  color: isActive ? '#1A1A1A' : '#9CA3AF'
                }}>
                  {step}
                </span>
              </div>
            );
          })}
        </div>

        {/* Progress Bar */}
        <div style={{ width: '100%' }}>
          <div style={{
            width: '100%',
            height: 3,
            backgroundColor: '#E5E7EB',
            borderRadius: 2,
            overflow: 'hidden',
            marginBottom: 12,
          }}>
            <div 
              style={{
                height: '100%',
                backgroundColor: '#166D4B',
                borderRadius: 2,
                transition: 'width 0.1s linear',
                width: `${progress}%`
              }} 
            />
          </div>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            fontFamily: 'var(--font-mono)',
            fontSize: 13,
            color: '#6B7280',
          }}>
            <span>portfolio.init()</span>
            <span>{Math.floor(progress)}%</span>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
        @keyframes fadeGrid {
          from { opacity: 0; }
          to { opacity: 1; }
        }
      `}</style>
    </div>
  );
};

export default LoadingScreen;
