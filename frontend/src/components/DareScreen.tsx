import { useState } from 'react';
import { useGameState } from '../hooks/useGameState';
import { RefreshCw, CheckCircle, Plus, X } from 'lucide-react';
import { IntensityLevel } from '../backend';
import CustomDareForm from './CustomDareForm';

export default function DareScreen() {
  const { state, rerollDare, completeDare } = useGameState();
  const [showCustomForm, setShowCustomForm] = useState(false);
  const [completing, setCompleting] = useState(false);

  const { currentDare, guessResult, settings, isPlayer1Turn } = state;
  const answeringPlayer = isPlayer1Turn ? settings.player1Name : settings.player2Name;
  const guessingPlayer = isPlayer1Turn ? settings.player2Name : settings.player1Name;
  const darePayer = guessResult ? answeringPlayer : guessingPlayer;

  const intensityColors = {
    [IntensityLevel.moderate]: 'text-primary border-primary/40 bg-primary/10',
    [IntensityLevel.bold]: 'text-accent border-accent/40 bg-accent/10',
    [IntensityLevel.wild]: 'text-secondary border-secondary/40 bg-secondary/10',
  };

  const intensityLabel = {
    [IntensityLevel.moderate]: '🌶️ Moderate',
    [IntensityLevel.bold]: '🔥 Bold',
    [IntensityLevel.wild]: '⚡ Wild',
  };

  const handleComplete = () => {
    setCompleting(true);
    setTimeout(() => {
      completeDare();
    }, 300);
  };

  if (!currentDare) return null;

  return (
    <div className="min-h-screen bg-gradient-dark flex flex-col items-center justify-center px-5 py-8">
      {showCustomForm && (
        <CustomDareForm onClose={() => setShowCustomForm(false)} />
      )}

      <div className="w-full max-w-md flex flex-col gap-6 animate-slide-up">
        {/* Header */}
        <div className="text-center">
          <p className="text-muted-foreground text-xs uppercase tracking-widest mb-2">Dare for</p>
          <h2 className="font-display text-3xl font-bold text-primary text-glow-gold">{darePayer}</h2>
        </div>

        {/* Intensity badge */}
        <div className="flex justify-center">
          <span className={`text-xs uppercase tracking-widest px-3 py-1 rounded-full border ${
            currentDare.intensity ? intensityColors[currentDare.intensity] : intensityColors[IntensityLevel.moderate]
          }`}>
            {currentDare.intensity ? intensityLabel[currentDare.intensity] : intensityLabel[IntensityLevel.moderate]}
          </span>
        </div>

        {/* Dare card */}
        <div className={`bg-gradient-card rounded-2xl p-8 border-2 shadow-card-dark text-center animate-suspense ${
          completing ? 'opacity-0 scale-95 transition-all duration-300' : ''
        }`}
          style={{ borderColor: 'oklch(0.38 0.15 15 / 0.4)' }}
        >
          <p className="font-display text-2xl text-foreground leading-relaxed">
            {currentDare.text}
          </p>
        </div>

        {/* Action buttons */}
        <div className="flex flex-col gap-3">
          <button
            onClick={handleComplete}
            className="w-full py-4 rounded-2xl bg-gradient-wine text-foreground font-display text-lg font-semibold tracking-wide glow-wine hover:opacity-90 active:scale-95 transition-all duration-200 flex items-center justify-center gap-2"
          >
            <CheckCircle className="w-5 h-5" />
            Dare Completed!
          </button>

          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={rerollDare}
              className="flex items-center justify-center gap-2 py-3 rounded-xl border border-border bg-muted/20 text-muted-foreground hover:text-foreground hover:border-border/80 transition-all duration-200 text-sm"
            >
              <RefreshCw className="w-4 h-4" />
              Re-roll
            </button>
            <button
              onClick={() => setShowCustomForm(true)}
              className="flex items-center justify-center gap-2 py-3 rounded-xl border border-primary/30 bg-primary/10 text-primary hover:bg-primary/20 transition-all duration-200 text-sm"
            >
              <Plus className="w-4 h-4" />
              Custom Dare
            </button>
          </div>
        </div>

        {/* Round info */}
        <div className="text-center">
          <p className="text-muted-foreground text-xs">
            Round {state.rounds.length + 1} of {settings.sessionType === 'quick' ? 5 : 20}
          </p>
        </div>
      </div>
    </div>
  );
}
