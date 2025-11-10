'use client';

import { useEffect, useRef, useState } from 'react';

export default function Home() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [skeletonType, setSkeletonType] = useState('full');

  useEffect(() => {
    drawSkeleton();
  }, [skeletonType]);

  const drawSkeleton = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Clear canvas
    ctx.fillStyle = '#000000';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.strokeStyle = '#FFFFFF';
    ctx.fillStyle = '#FFFFFF';
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    const centerX = canvas.width / 2;
    const startY = 50;

    if (skeletonType === 'full') {
      // Skull
      ctx.beginPath();
      ctx.arc(centerX, startY + 30, 30, 0, Math.PI * 2);
      ctx.stroke();

      // Eye sockets
      ctx.beginPath();
      ctx.arc(centerX - 12, startY + 25, 6, 0, Math.PI * 2);
      ctx.arc(centerX + 12, startY + 25, 6, 0, Math.PI * 2);
      ctx.fill();

      // Jaw
      ctx.beginPath();
      ctx.arc(centerX, startY + 45, 15, 0, Math.PI);
      ctx.stroke();

      // Spine
      ctx.beginPath();
      ctx.moveTo(centerX, startY + 60);
      ctx.lineTo(centerX, startY + 200);
      ctx.stroke();

      // Ribs
      for (let i = 0; i < 6; i++) {
        const y = startY + 80 + i * 15;
        ctx.beginPath();
        ctx.arc(centerX, y, 25, Math.PI, 0);
        ctx.stroke();
      }

      // Pelvis
      ctx.beginPath();
      ctx.ellipse(centerX, startY + 210, 35, 20, 0, 0, Math.PI * 2);
      ctx.stroke();

      // Left arm
      ctx.beginPath();
      ctx.moveTo(centerX, startY + 70);
      ctx.lineTo(centerX - 40, startY + 100);
      ctx.lineTo(centerX - 50, startY + 150);
      ctx.stroke();

      // Right arm
      ctx.beginPath();
      ctx.moveTo(centerX, startY + 70);
      ctx.lineTo(centerX + 40, startY + 100);
      ctx.lineTo(centerX + 50, startY + 150);
      ctx.stroke();

      // Left leg
      ctx.beginPath();
      ctx.moveTo(centerX - 20, startY + 220);
      ctx.lineTo(centerX - 25, startY + 290);
      ctx.lineTo(centerX - 20, startY + 350);
      ctx.stroke();

      // Right leg
      ctx.beginPath();
      ctx.moveTo(centerX + 20, startY + 220);
      ctx.lineTo(centerX + 25, startY + 290);
      ctx.lineTo(centerX + 20, startY + 350);
      ctx.stroke();

      // Hands
      ctx.beginPath();
      ctx.arc(centerX - 50, startY + 155, 5, 0, Math.PI * 2);
      ctx.arc(centerX + 50, startY + 155, 5, 0, Math.PI * 2);
      ctx.stroke();

      // Feet
      ctx.beginPath();
      ctx.moveTo(centerX - 20, startY + 350);
      ctx.lineTo(centerX - 30, startY + 350);
      ctx.moveTo(centerX + 20, startY + 350);
      ctx.lineTo(centerX + 30, startY + 350);
      ctx.stroke();
    } else if (skeletonType === 'skull') {
      // Large skull
      const skullY = canvas.height / 2 - 40;
      ctx.beginPath();
      ctx.arc(centerX, skullY, 80, 0, Math.PI * 2);
      ctx.stroke();

      // Eye sockets
      ctx.beginPath();
      ctx.arc(centerX - 30, skullY - 10, 20, 0, Math.PI * 2);
      ctx.arc(centerX + 30, skullY - 10, 20, 0, Math.PI * 2);
      ctx.fill();

      // Nose
      ctx.beginPath();
      ctx.moveTo(centerX - 10, skullY + 15);
      ctx.lineTo(centerX, skullY + 30);
      ctx.lineTo(centerX + 10, skullY + 15);
      ctx.closePath();
      ctx.stroke();

      // Jaw
      ctx.beginPath();
      ctx.arc(centerX, skullY + 60, 50, 0, Math.PI);
      ctx.stroke();

      // Teeth
      for (let i = -4; i <= 4; i++) {
        ctx.beginPath();
        ctx.moveTo(centerX + i * 12, skullY + 55);
        ctx.lineTo(centerX + i * 12, skullY + 70);
        ctx.stroke();
      }
    } else if (skeletonType === 'hand') {
      // Hand bones
      const handY = canvas.height / 2;

      // Palm
      ctx.beginPath();
      ctx.moveTo(centerX - 30, handY + 50);
      ctx.lineTo(centerX + 30, handY + 50);
      ctx.lineTo(centerX + 35, handY);
      ctx.lineTo(centerX - 35, handY);
      ctx.closePath();
      ctx.stroke();

      // Fingers
      const fingers = [-25, -10, 5, 20];
      fingers.forEach((offsetX, i) => {
        const x = centerX + offsetX;
        const length = i === 1 ? 70 : i === 2 ? 75 : 60;

        // Phalanges
        ctx.beginPath();
        ctx.moveTo(x, handY);
        ctx.lineTo(x - 2, handY - length / 3);
        ctx.lineTo(x, handY - 2 * length / 3);
        ctx.lineTo(x + 2, handY - length);
        ctx.stroke();

        // Joints
        ctx.beginPath();
        ctx.arc(x - 2, handY - length / 3, 4, 0, Math.PI * 2);
        ctx.arc(x, handY - 2 * length / 3, 4, 0, Math.PI * 2);
        ctx.stroke();
      });

      // Thumb
      ctx.beginPath();
      ctx.moveTo(centerX - 35, handY + 10);
      ctx.lineTo(centerX - 50, handY - 20);
      ctx.lineTo(centerX - 55, handY - 40);
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(centerX - 50, handY - 20, 4, 0, Math.PI * 2);
      ctx.stroke();
    }
  };

  const downloadImage = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const link = document.createElement('a');
    link.download = `skeleton-${skeletonType}.png`;
    link.href = canvas.toDataURL();
    link.click();
  };

  return (
    <main style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px',
      fontFamily: 'system-ui, -apple-system, sans-serif'
    }}>
      <h1 style={{
        color: '#fff',
        fontSize: '3rem',
        marginBottom: '10px',
        textAlign: 'center',
        textShadow: '2px 2px 4px rgba(0,0,0,0.3)'
      }}>
        💀 Skeleton Image Generator
      </h1>
      <p style={{
        color: '#aaa',
        fontSize: '1.1rem',
        marginBottom: '30px',
        textAlign: 'center'
      }}>
        Generate skeletal structure images
      </p>

      <div style={{
        background: 'rgba(255,255,255,0.1)',
        borderRadius: '15px',
        padding: '30px',
        backdropFilter: 'blur(10px)',
        boxShadow: '0 8px 32px 0 rgba(0,0,0,0.37)'
      }}>
        <div style={{
          marginBottom: '20px',
          display: 'flex',
          gap: '10px',
          flexWrap: 'wrap',
          justifyContent: 'center'
        }}>
          <button
            onClick={() => setSkeletonType('full')}
            style={{
              padding: '12px 24px',
              fontSize: '1rem',
              background: skeletonType === 'full' ? '#e74c3c' : '#2c3e50',
              color: '#fff',
              border: 'none',
              borderRadius: '8px',
              cursor: 'pointer',
              transition: 'all 0.3s',
              fontWeight: 'bold'
            }}
          >
            Full Skeleton
          </button>
          <button
            onClick={() => setSkeletonType('skull')}
            style={{
              padding: '12px 24px',
              fontSize: '1rem',
              background: skeletonType === 'skull' ? '#e74c3c' : '#2c3e50',
              color: '#fff',
              border: 'none',
              borderRadius: '8px',
              cursor: 'pointer',
              transition: 'all 0.3s',
              fontWeight: 'bold'
            }}
          >
            Skull
          </button>
          <button
            onClick={() => setSkeletonType('hand')}
            style={{
              padding: '12px 24px',
              fontSize: '1rem',
              background: skeletonType === 'hand' ? '#e74c3c' : '#2c3e50',
              color: '#fff',
              border: 'none',
              borderRadius: '8px',
              cursor: 'pointer',
              transition: 'all 0.3s',
              fontWeight: 'bold'
            }}
          >
            Hand Bones
          </button>
        </div>

        <canvas
          ref={canvasRef}
          width={400}
          height={500}
          style={{
            border: '3px solid #fff',
            borderRadius: '10px',
            display: 'block',
            marginBottom: '20px',
            boxShadow: '0 4px 6px rgba(0,0,0,0.3)'
          }}
        />

        <button
          onClick={downloadImage}
          style={{
            width: '100%',
            padding: '15px',
            fontSize: '1.1rem',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            color: '#fff',
            border: 'none',
            borderRadius: '8px',
            cursor: 'pointer',
            fontWeight: 'bold',
            transition: 'transform 0.2s',
            boxShadow: '0 4px 15px rgba(102, 126, 234, 0.4)'
          }}
          onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
          onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
        >
          ⬇️ Download Image
        </button>
      </div>
    </main>
  );
}
