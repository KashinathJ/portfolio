import { createContext, useContext, useRef, useState, useEffect } from 'react';

const MouseGlowContext = createContext({ x: 0, y: 0, scrollY: 0 });

export function MouseGlowProvider({ children }) {
  const [pos, setPos] = useState({ x: 0, y: 0, scrollY: 0 });
  const raf = useRef(0);

  useEffect(() => {
    const handleMove = (e) => {
      if (raf.current) cancelAnimationFrame(raf.current);
      raf.current = requestAnimationFrame(() => {
        setPos((p) => ({ ...p, x: e.clientX, y: e.clientY }));
        raf.current = 0;
      });
    };
    const handleScroll = () => {
      setPos((p) => ({ ...p, scrollY: window.scrollY }));
    };
    window.addEventListener('mousemove', handleMove, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('mousemove', handleMove);
      window.removeEventListener('scroll', handleScroll);
      if (raf.current) cancelAnimationFrame(raf.current);
    };
  }, []);

  return (
    <MouseGlowContext.Provider value={pos}>
      {children}
    </MouseGlowContext.Provider>
  );
}

export function useMouseGlow() {
  return useContext(MouseGlowContext);
}
