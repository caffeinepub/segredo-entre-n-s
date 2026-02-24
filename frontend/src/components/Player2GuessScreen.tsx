import { useState } from 'react';
import { useGameState } from '../hooks/useGameState';
import { Trophy } from 'lucide-react';

export default function Player2GuessScreen() {
  const { state, setPlayer2Guess, setScreen, goToScoreboard } = useGameState();
  const [selected, setSelected] = useState<string | null>(null);
  const [confirmed, setConfirmed] = useState(false);

  const { currentQuestion, currentQuestionIndex, settings, isPlayer1Turn } = state;
  const totalQuestions = settings.sessionType === 'quick' ? 5 : 20;
  const guessingPlayer = isPlayer1Turn ? settings.player2Name : settings.player1Name;
  const answeringPlayer = isPlayer1Turn ? settings.player1Name : settings.player2Name;

  if (!currentQuestion) return null;

  const handleSelect = (option: string) => {
    if (confirmed) return;
    setSelected(option);
  };

  const handleConfirm = () => {
    if (!selected) return;
    setPlayer2Guess(selected);
    setConfirmed(true);
  };

  const handleReveal = () => {
    if (!confirmed) return;
    setScreen('suspense');
  };

  return (
    <div className="min-h-screen bg-gradient-dark flex flex-col">
      {/* Header */}
      <header className="flex items-center justify-between px-5 pt-6 pb-3">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-gradient-purple flex items-center justify-center text-xs font-bold text-foreground">
            {currentQuestionIndex + 1}
          </div>
          <span className="text-muted-foreground text-sm">of {totalQuestions}</span>
        </div>
        <div className="flex-1 mx-4">
          <div className="h-1.5 bg-muted rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-purple rounded-full transition-all duration-500"
              style={{ width: `${((currentQuestionIndex + 1) / totalQuestions) * 100}%` }}
            />
          </div>
        </div>
        <button
          onClick={goToScoreboard}
          className="flex items-center gap-1.5 text-muted-foreground hover:text-primary transition-colors"
        >
          <Trophy className="w-4 h-4" />
          <span className="text-xs">{state.player1Score} · {state.player2Score}</span>
        </button>
      </header>

      <main className="flex-1 flex flex-col px-5 py-4 gap-6 animate-slide-up">
        {/* Player indicator */}
        <div className="flex items-center justify-center">
          <div className="flex items-center gap-2 bg-secondary/15 border border-secondary/30 rounded-full px-4 py-2">
            <div className="w-2 h-2 rounded-full bg-secondary animate-pulse" />
            <span className="text-secondary text-sm font-medium">{guessingPlayer}'s turn to guess</span>
          </div>
        </div>

        {/* Instruction */}
        <div className="text-center">
          <p className="text-muted-foreground text-sm">
            What do you think <span className="text-foreground font-medium">{answeringPlayer}</span> answered?
          </p>
        </div>

        {/* Question card */}
        <div className="bg-gradient-card rounded-2xl p-6 border border-border shadow-card-dark">
          <p className="text-xs text-muted-foreground uppercase tracking-widest mb-3 text-center">Question</p>
          <h2 className="font-display text-xl text-foreground text-center leading-relaxed">
            {currentQuestion.question}
          </h2>
        </div>

        {/* Answer options */}
        <div className="flex flex-col gap-3">
          {currentQuestion.options.map((option, idx) => {
            const isSelected = selected === option;

            return (
              <button
                key={idx}
                onClick={() => handleSelect(option)}
                disabled={confirmed}
                className={`w-full text-left p-4 rounded-xl border-2 transition-all duration-300 ${
                  isSelected
                    ? 'border-secondary bg-secondary/15 glow-purple'
                    : 'border-border bg-muted/20 hover:border-secondary/40 hover:bg-muted/30'
                } ${confirmed ? 'cursor-default' : 'cursor-pointer active:scale-98'}`}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-7 h-7 rounded-full border-2 flex items-center justify-center text-xs font-bold flex-shrink-0 transition-all ${
                    isSelected
                      ? 'border-secondary bg-secondary text-foreground'
                      : 'border-border text-muted-foreground'
                  }`}>
                    {String.fromCharCode(65 + idx)}
                  </div>
                  <span className="text-sm font-medium text-foreground">{option}</span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Action buttons */}
        <div className="flex flex-col gap-3 mt-auto pb-6">
          {!confirmed ? (
            <button
              onClick={handleConfirm}
              disabled={!selected}
              className={`w-full py-4 rounded-2xl font-display text-lg font-semibold tracking-wide transition-all duration-200 ${
                selected
                  ? 'bg-gradient-purple text-foreground glow-purple hover:opacity-90 active:scale-95'
                  : 'bg-muted/30 text-muted-foreground cursor-not-allowed'
              }`}
            >
              Lock My Guess
            </button>
          ) : (
            <button
              onClick={handleReveal}
              className="w-full py-4 rounded-2xl bg-gradient-wine text-foreground font-display text-xl font-bold tracking-wide glow-wine hover:opacity-90 active:scale-95 transition-all duration-200 animate-pulse-glow"
            >
              ✦ Reveal Answer ✦
            </button>
          )}
        </div>
      </main>
    </div>
  );
}
