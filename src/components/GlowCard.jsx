import { useCallback, useRef } from 'react';

export function GlowCard({ children, className = '', as: Component = 'div', ...props }) {
  const cardRef = useRef(null);

  const handleMouseMove = useCallback((event) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--glow-x', `${event.clientX - rect.left}px`);
    el.style.setProperty('--glow-y', `${event.clientY - rect.top}px`);
  }, []);

  return (
    <Component
      ref={cardRef}
      onMouseMove={handleMouseMove}
      className={`glow-card rounded-2xl ${className}`}
      {...props}
    >
      {children}
    </Component>
  );
}

