import { useState } from 'react';
import { useGameState } from '../hooks/useGameState';
import { Lock, Eye, EyeOff, Trophy } from 'lucide-react';

export default function Player1AnswerScreen() {
  const { state, setPlayer1Answer, setScreen, goToScoreboard } = useGameState();
  const [selected, setSelected] = useState<string | null>(null);
  const [confirmed, setConfirmed] = useState(false);
  const [showAnswer, setShowAnswer] = useState(false);

  const { currentQuestion, currentQuestionIndex, settings, isPlayer1Turn } = state;
  const totalQuestions = settings.sessionType === 'quick' ? 5 : 20;
  const currentPlayer = isPlayer1Turn ? settings.player1Name : settings.player2Name;

  if (!currentQuestion) return null;

  const handleSelect = (option: string) => {
    if (confirmed) return;
    setSelected(option);
  };

  const handleConfirm = () => {
    if (!selected) return;
    setPlayer1Answer(selected);
    setConfirmed(true);
    setShowAnswer(false);
  };

  const handlePass = () => {
    if (!confirmed) return;
    setScreen('player2-guess');
  };

  return (
    <div className="min-h-screen bg-gradient-dark flex flex-col">
      {/* Header */}
      <header className="flex items-center justify-between px-5 pt-6 pb-3">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-gradient-wine flex items-center justify-center text-xs font-bold text-foreground">
            {currentQuestionIndex + 1}
          </div>
          <span className="text-muted-foreground text-sm">of {totalQuestions}</span>
        </div>
        <div className="flex-1 mx-4">
          <div className="h-1.5 bg-muted rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-wine rounded-full transition-all duration-500"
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
          <div className="flex items-center gap-2 bg-accent/15 border border-accent/30 rounded-full px-4 py-2">
            <div className="w-2 h-2 rounded-full bg-accent animate-pulse" />
            <span className="text-accent text-sm font-medium">{currentPlayer}'s turn to answer</span>
          </div>
        </div>

        {/* Mode badge */}
        <div className="flex justify-center">
          <span className={`text-xs uppercase tracking-widest px-3 py-1 rounded-full border ${
            settings.mode === 'spicy'
              ? 'border-accent/40 text-accent bg-accent/10'
              : 'border-secondary/40 text-secondary bg-secondary/10'
          }`}>
            {settings.mode === 'spicy' ? '🌶️ Spicy Mode' : '⚡ Wild Mode'}
          </span>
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
            const isConfirmedSelected = confirmed && isSelected;

            return (
              <button
                key={idx}
                onClick={() => handleSelect(option)}
                disabled={confirmed}
                className={`relative w-full text-left p-4 rounded-xl border-2 transition-all duration-300 ${
                  isConfirmedSelected
                    ? 'border-accent bg-accent/15 glow-wine'
                    : isSelected
                    ? 'border-accent/70 bg-accent/10'
                    : 'border-border bg-muted/20 hover:border-border/80 hover:bg-muted/30'
                } ${confirmed ? 'cursor-default' : 'cursor-pointer active:scale-98'}`}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-7 h-7 rounded-full border-2 flex items-center justify-center text-xs font-bold flex-shrink-0 transition-all ${
                    isSelected
                      ? 'border-accent bg-accent text-foreground'
                      : 'border-border text-muted-foreground'
                  }`}>
                    {String.fromCharCode(65 + idx)}
                  </div>
                  <span className={`text-sm font-medium transition-all ${
                    isConfirmedSelected && !showAnswer
                      ? 'blur-sm select-none'
                      : 'text-foreground'
                  }`}>
                    {isConfirmedSelected && !showAnswer ? '••••••••••' : option}
                  </span>
                  {isConfirmedSelected && (
                    <button
                      onClick={(e) => { e.stopPropagation(); setShowAnswer(!showAnswer); }}
                      className="ml-auto text-muted-foreground hover:text-primary transition-colors"
                    >
                      {showAnswer ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  )}
                </div>
                {isConfirmedSelected && (
                  <div className="absolute top-2 right-2">
                    <Lock className="w-3.5 h-3.5 text-accent/60" />
                  </div>
                )}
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
                  ? 'bg-gradient-wine text-foreground glow-wine hover:opacity-90 active:scale-95'
                  : 'bg-muted/30 text-muted-foreground cursor-not-allowed'
              }`}
            >
              Lock My Answer
            </button>
          ) : (
            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-center gap-2 text-muted-foreground text-sm py-2">
                <Lock className="w-4 h-4 text-accent" />
                <span>Answer locked — hand the device to {isPlayer1Turn ? settings.player2Name : settings.player1Name}</span>
              </div>
              <button
                onClick={handlePass}
                className="w-full py-4 rounded-2xl bg-gradient-purple text-foreground font-display text-lg font-semibold tracking-wide glow-purple hover:opacity-90 active:scale-95 transition-all duration-200"
              >
                Pass to {isPlayer1Turn ? settings.player2Name : settings.player1Name} →
              </button>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
