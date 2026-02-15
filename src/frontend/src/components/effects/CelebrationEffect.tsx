import { useEffect, useState } from 'react';

export default function CelebrationEffect() {
  const [petals, setPetals] = useState<number[]>([]);

  useEffect(() => {
    // Generate 30 petals
    setPetals(Array.from({ length: 30 }, (_, i) => i));

    // Clean up after animation
    const timer = setTimeout(() => {
      setPetals([]);
    }, 5000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
      {petals.map((id) => (
        <div
          key={id}
          className="petal absolute"
          style={{
            left: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 2}s`,
            animationDuration: `${3 + Math.random() * 2}s`,
          }}
        >
          🌸
        </div>
      ))}
    </div>
  );
}
