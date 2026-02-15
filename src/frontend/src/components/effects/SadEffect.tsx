import { useEffect, useState } from 'react';

export default function SadEffect() {
  const [drops, setDrops] = useState<number[]>([]);

  useEffect(() => {
    // Generate 20 raindrops
    setDrops(Array.from({ length: 20 }, (_, i) => i));

    // Clean up after animation
    const timer = setTimeout(() => {
      setDrops([]);
    }, 5000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
      {drops.map((id) => (
        <div
          key={id}
          className="raindrop absolute"
          style={{
            left: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 2}s`,
            animationDuration: `${2 + Math.random() * 1}s`,
          }}
        >
          💧
        </div>
      ))}
    </div>
  );
}
