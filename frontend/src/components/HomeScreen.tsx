import { useState } from 'react';
import { GameMode, IntensityLevel } from '../backend';
import { useGameState } from '../hooks/useGameState';
import type { GameSettings, SessionType } from '../hooks/useGameState';
import { Flame, Zap, Clock, Moon, Thermometer } from 'lucide-react';

export default function HomeScreen() {
  const { startGame } = useGameState();
  const [mode, setMode] = useState<GameMode>(GameMode.spicy);
  const [sessionType, setSessionType] = useState<SessionType>('quick');
  const [intensity, setIntensity] = useState<IntensityLevel>(IntensityLevel.moderate);
  const [player1Name, setPlayer1Name] = useState('Player 1');
  const [player2Name, setPlayer2Name] = useState('Player 2');

  const handleStart = () => {
    const settings: GameSettings = {
      mode,
      sessionType,
      intensity,
      player1Name: player1Name.trim() || 'Player 1',
      player2Name: player2Name.trim() || 'Player 2',
    };
    startGame(settings);
  };

  return (
    <div className="min-h-screen bg-gradient-dark flex flex-col items-center justify-start overflow-y-auto">
      {/* Background texture */}
      <div
        className="fixed inset-0 opacity-10 pointer-events-none"
        style={{
          backgroundImage: 'url(/assets/generated/game-bg.dim_1200x800.png)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />

      <div className="relative z-10 w-full max-w-md mx-auto px-6 py-8 flex flex-col gap-8 animate-fade-in">
        {/* Header */}
        <div className="flex flex-col items-center gap-4 pt-4">
          <div className="animate-float">
            <img
              src="/assets/generated/logo-mark.dim_256x256.png"
              alt="Segredo Entre Nós"
              className="w-20 h-20 rounded-full glow-gold"
            />
          </div>
          <div className="text-center">
            <h1 className="font-display text-4xl font-bold text-primary text-glow-gold tracking-wide">
              Segredo Entre Nós
            </h1>
            <p className="text-muted-foreground text-sm mt-2 font-light tracking-widest uppercase">
              A game for two ✦ +18
            </p>
          </div>
        </div>

        {/* Player Names */}
        <div className="bg-gradient-card rounded-2xl p-5 border border-border shadow-card-dark">
          <h2 className="font-display text-lg text-primary mb-4 text-center">Who's Playing?</h2>
          <div className="flex gap-3">
            <div className="flex-1">
              <label className="text-xs text-muted-foreground uppercase tracking-wider mb-1 block">Player 1</label>
              <input
                type="text"
                value={player1Name}
                onChange={e => setPlayer1Name(e.target.value)}
                placeholder="Player 1"
                maxLength={20}
                className="w-full bg-input border border-border rounded-xl px-3 py-2 text-foreground text-sm focus:outline-none focus:border-glow-wine transition-all"
              />
            </div>
            <div className="flex-1">
              <label className="text-xs text-muted-foreground uppercase tracking-wider mb-1 block">Player 2</label>
              <input
                type="text"
                value={player2Name}
                onChange={e => setPlayer2Name(e.target.value)}
                placeholder="Player 2"
                maxLength={20}
                className="w-full bg-input border border-border rounded-xl px-3 py-2 text-foreground text-sm focus:outline-none focus:border-glow-purple transition-all"
              />
            </div>
          </div>
        </div>

        {/* Game Mode */}
        <div className="bg-gradient-card rounded-2xl p-5 border border-border shadow-card-dark">
          <h2 className="font-display text-lg text-primary mb-4 text-center">Game Mode</h2>
          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={() => setMode(GameMode.spicy)}
              className={`relative flex flex-col items-center gap-3 p-4 rounded-xl border-2 transition-all duration-300 ${
                mode === GameMode.spicy
                  ? 'border-accent bg-accent/10 glow-wine'
                  : 'border-border bg-muted/20 hover:border-accent/40'
              }`}
            >
              <img
                src="/assets/generated/icon-spicy.dim_128x128.png"
                alt="Spicy"
                className="w-12 h-12 object-contain"
              />
              <div className="text-center">
                <div className="font-display text-base font-semibold text-foreground">Spicy</div>
                <div className="text-xs text-muted-foreground mt-0.5">Intimate & Playful</div>
              </div>
              {mode === GameMode.spicy && (
                <div className="absolute top-2 right-2 w-2 h-2 rounded-full bg-accent animate-pulse-glow" />
              )}
            </button>

            <button
              onClick={() => setMode(GameMode.wild)}
              className={`relative flex flex-col items-center gap-3 p-4 rounded-xl border-2 transition-all duration-300 ${
                mode === GameMode.wild
                  ? 'border-secondary bg-secondary/10 glow-purple'
                  : 'border-border bg-muted/20 hover:border-secondary/40'
              }`}
            >
              <img
                src="/assets/generated/icon-wild.dim_128x128.png"
                alt="Wild"
                className="w-12 h-12 object-contain"
              />
              <div className="text-center">
                <div className="font-display text-base font-semibold text-foreground">Wild</div>
                <div className="text-xs text-muted-foreground mt-0.5">Bold & Provocative</div>
              </div>
              {mode === GameMode.wild && (
                <div className="absolute top-2 right-2 w-2 h-2 rounded-full bg-secondary animate-pulse-glow" />
              )}
            </button>
          </div>
        </div>

        {/* Session Type */}
        <div className="bg-gradient-card rounded-2xl p-5 border border-border shadow-card-dark">
          <h2 className="font-display text-lg text-primary mb-4 text-center">Session Length</h2>
          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={() => setSessionType('quick')}
              className={`flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-all duration-300 ${
                sessionType === 'quick'
                  ? 'border-primary bg-primary/10 glow-gold'
                  : 'border-border bg-muted/20 hover:border-primary/40'
              }`}
            >
              <Clock className={`w-7 h-7 ${sessionType === 'quick' ? 'text-primary' : 'text-muted-foreground'}`} />
              <div className="text-center">
                <div className="font-semibold text-sm text-foreground">Quick Mode</div>
                <div className="text-xs text-muted-foreground">5 questions</div>
              </div>
            </button>

            <button
              onClick={() => setSessionType('special')}
              className={`flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-all duration-300 ${
                sessionType === 'special'
                  ? 'border-primary bg-primary/10 glow-gold'
                  : 'border-border bg-muted/20 hover:border-primary/40'
              }`}
            >
              <Moon className={`w-7 h-7 ${sessionType === 'special' ? 'text-primary' : 'text-muted-foreground'}`} />
              <div className="text-center">
                <div className="font-semibold text-sm text-foreground">Special Night</div>
                <div className="text-xs text-muted-foreground">20 questions</div>
              </div>
            </button>
          </div>
        </div>

        {/* Intensity Level */}
        <div className="bg-gradient-card rounded-2xl p-5 border border-border shadow-card-dark">
          <h2 className="font-display text-lg text-primary mb-4 text-center">Dare Intensity</h2>
          <div className="grid grid-cols-3 gap-2">
            {[
              { value: IntensityLevel.moderate, label: 'Moderate', emoji: '🌶️', desc: 'Playful' },
              { value: IntensityLevel.bold, label: 'Bold', emoji: '🔥', desc: 'Daring' },
              { value: IntensityLevel.wild, label: 'Wild', emoji: '⚡', desc: 'Intense' },
            ].map(({ value, label, emoji, desc }) => (
              <button
                key={value}
                onClick={() => setIntensity(value)}
                className={`flex flex-col items-center gap-1.5 p-3 rounded-xl border-2 transition-all duration-300 ${
                  intensity === value
                    ? 'border-primary bg-primary/10 glow-gold'
                    : 'border-border bg-muted/20 hover:border-primary/30'
                }`}
              >
                <span className="text-2xl">{emoji}</span>
                <div className="text-xs font-semibold text-foreground">{label}</div>
                <div className="text-xs text-muted-foreground">{desc}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Start Button */}
        <button
          onClick={handleStart}
          className="w-full py-4 rounded-2xl bg-gradient-wine text-foreground font-display text-xl font-semibold tracking-wide glow-wine hover:opacity-90 active:scale-95 transition-all duration-200 shadow-glow-wine"
        >
          Begin the Game ✦
        </button>

        {/* Footer */}
        <footer className="text-center pb-4">
          <p className="text-muted-foreground text-xs">
            Built with{' '}
            <span className="text-accent">♥</span>{' '}
            using{' '}
            <a
              href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname || 'segredo-entre-nos')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:text-primary/80 transition-colors"
            >
              caffeine.ai
            </a>
            {' '}· © {new Date().getFullYear()}
          </p>
        </footer>
      </div>
    </div>
  );
}
