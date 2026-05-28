import React, { useEffect, useRef, useContext } from 'react';
import { ThemeContext } from '../../themes/ThemeContext.jsx';
import WorldEngine from '../../simulation/WorldEngine.js';

export default function SimulatorCanvas({ professionId, highlightedObjectId, onObjectClick, className = '' }) {
  const canvasRef = useRef(null);
  const engineRef = useRef(null);
  const { theme } = useContext(ThemeContext);

  useEffect(() => {
    if (!canvasRef.current || !professionId) return;

    const canvas = canvasRef.current;
    const W = canvas.offsetWidth || 600;
    const H = canvas.offsetHeight || 400;
    canvas.width = W;
    canvas.height = H;

    const engine = new WorldEngine(canvas, professionId, theme, onObjectClick);
    engine.loadProfession(professionId);
    engine.startRenderLoop();
    engineRef.current = engine;

    const handleResize = () => {
      const nW = canvas.offsetWidth;
      const nH = canvas.offsetHeight;
      canvas.width = nW;
      canvas.height = nH;
      engine.generateLayout();
    };

    window.addEventListener('resize', handleResize);
    return () => {
      engine.destroy();
      window.removeEventListener('resize', handleResize);
    };
  }, [professionId]);

  useEffect(() => {
    if (engineRef.current) {
      engineRef.current.setTheme(theme);
    }
  }, [theme]);

  useEffect(() => {
    if (engineRef.current) {
      engineRef.current.setHighlight(highlightedObjectId);
    }
  }, [highlightedObjectId]);

  return (
    <canvas
      ref={canvasRef}
      className={`w-full h-full ${className}`}
      style={{ display: 'block' }}
    />
  );
}
