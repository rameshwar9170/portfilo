import { useState } from 'react';

export default function SpotlightCard({ children, className = '' }) {
  const [coords, setCoords] = useState({ x: -500, y: -500 });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setCoords({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setCoords({ x: -500, y: -500 })}
      style={{
        '--mx': `${coords.x}px`,
        '--my': `${coords.y}px`,
      }}
      className={`group relative overflow-hidden rounded-2xl border border-zinc-200/80 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-[#F97316]/45 dark:border-white/10 dark:bg-[#0E1219] dark:hover:border-[#F97316]/50 ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background:
            'radial-gradient(500px circle at var(--mx) var(--my), rgba(249, 115, 22, 0.12), transparent 45%)',
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
