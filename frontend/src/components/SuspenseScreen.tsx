import { useEffect, useState } from 'react';
import { useGameState } from '../hooks/useGameState';

export default function SuspenseScreen() {
  const { revealAnswer } = useGameState();
  const [count, setCount] = useState(3);
  const [phase, setPhase] = useState<'counting' | 'revealing'>('counting');

  useEffect(() => {
    if (count > 0) {
      const timer = setTimeout(() => setCount(c => c - 1), 1000);
      return () => clearTimeout(timer);
    } else {
      setPhase('revealing');
      const timer = setTimeout(() => {
        revealAnswer();
      }, 800);
      return () => clearTimeout(timer);
    }
  }, [count, revealAnswer]);

  return (
    <div className="min-h-screen bg-gradient-dark flex flex-col items-center justify-center overflow-hidden">
      {/* Animated background rings */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-96 h-96 rounded-full border border-accent/10 animate-ping" style={{ animationDuration: '2s' }} />
        <div className="absolute w-72 h-72 rounded-full border border-accent/15 animate-ping" style={{ animationDuration: '1.5s', animationDelay: '0.3s' }} />
        <div className="absolute w-48 h-48 rounded-full border border-accent/20 animate-ping" style={{ animationDuration: '1s', animationDelay: '0.6s' }} />
      </div>

      <div className="relative z-10 flex flex-col items-center gap-8">
        {phase === 'counting' ? (
          <>
            <p className="text-muted-foreground text-sm uppercase tracking-widest animate-fade-in">
              Revealing in...
            </p>
            <div
              key={count}
              className="w-32 h-32 rounded-full bg-gradient-wine flex items-center justify-center animate-suspense"
            >
              <span className="font-display text-6xl font-bold text-foreground text-glow-wine">
                {count}
              </span>
            </div>
            <p className="text-muted-foreground text-sm animate-fade-in">
              The moment of truth approaches...
            </p>
          </>
        ) : (
          <div className="flex flex-col items-center gap-4 animate-reveal">
            <div className="w-32 h-32 rounded-full bg-gradient-wine flex items-center justify-center glow-wine">
              <span className="font-display text-5xl">✦</span>
            </div>
            <p className="font-display text-2xl text-primary text-glow-gold">Revealing...</p>
          </div>
        )}
      </div>
    </div>
  );
}
