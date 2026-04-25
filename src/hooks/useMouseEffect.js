import { useEffect, useState } from 'react';

export const useMouseEffect = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [cursorVariant, setCursorVariant] = useState('default');

  useEffect(() => {
    const mouseMove = (e) => {
      setMousePosition({
        x: e.clientX,
        y: e.clientY
      });
    };

    window.addEventListener('mousemove', mouseMove);
    console.log('Mouse event listener added', mousePosition);
    return () => {
      window.removeEventListener('mousemove', mouseMove);
    };
  }, []);

  return { mousePosition, cursorVariant, setCursorVariant };
};