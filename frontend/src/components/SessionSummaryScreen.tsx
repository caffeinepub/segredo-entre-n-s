import { useGameState } from '../hooks/useGameState';
import { Trophy, RotateCcw, Home, CheckCircle2, XCircle } from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';

export default function SessionSummaryScreen() {
  const { state, resetSession, goHome } = useGameState();
  const { player1Score, player2Score, rounds, settings } = state;

  const winner =
    player1Score > player2Score
      ? settings.player1Name
      : player2Score > player1Score
      ? settings.player2Name
      : null;

  const totalRounds = rounds.length;
  const correctGuesses = rounds.filter(r => r.correct).length;
  const accuracy = totalRounds > 0 ? Math.round((correctGuesses / totalRounds) * 100) : 0;

  return (
    <div className="min-h-screen bg-gradient-dark flex flex-col items-center justify-start overflow-y-auto">
      <div className="w-full max-w-md mx-auto px-5 py-8 flex flex-col gap-6 animate-slide-up">
        {/* Trophy header */}
        <div className="flex flex-col items-center gap-4 pt-4">
          <div className="w-20 h-20 rounded-full bg-gradient-wine flex items-center justify-center glow-wine animate-float">
            <Trophy className="w-10 h-10 text-primary" />
          </div>
          <div className="text-center">
            <h1 className="font-display text-3xl font-bold text-primary text-glow-gold">
              Game Over!
            </h1>
            {winner ? (
              <p className="text-foreground mt-2">
                <span className="font-display text-xl text-primary">{winner}</span>
                <span className="text-muted-foreground"> wins this round!</span>
              </p>
            ) : (
              <p className="font-display text-xl text-muted-foreground mt-2">It's a tie!</p>
            )}
          </div>
        </div>

        {/* Final scores */}
        <div className="grid grid-cols-2 gap-4">
          <div className={`bg-gradient-card rounded-2xl p-5 border-2 text-center ${
            player1Score >= player2Score ? 'border-accent/50 glow-wine' : 'border-border'
          }`}>
            <p className="text-xs text-accent uppercase tracking-wider mb-2">{settings.player1Name}</p>
            <p className="font-display text-5xl font-bold text-accent">{player1Score}</p>
            <p className="text-xs text-muted-foreground mt-1">points</p>
          </div>
          <div className={`bg-gradient-card rounded-2xl p-5 border-2 text-center ${
            player2Score >= player1Score ? 'border-secondary/50 glow-purple' : 'border-border'
          }`}>
            <p className="text-xs text-secondary uppercase tracking-wider mb-2">{settings.player2Name}</p>
            <p className="font-display text-5xl font-bold text-secondary">{player2Score}</p>
            <p className="text-xs text-muted-foreground mt-1">points</p>
          </div>
        </div>

        {/* Stats */}
        <div className="bg-gradient-card rounded-2xl p-5 border border-border shadow-card-dark">
          <h3 className="font-display text-base text-foreground mb-4 text-center">Session Stats</h3>
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <p className="font-display text-2xl font-bold text-primary">{totalRounds}</p>
              <p className="text-xs text-muted-foreground mt-1">Rounds</p>
            </div>
            <div>
              <p className="font-display text-2xl font-bold text-secondary">{correctGuesses}</p>
              <p className="text-xs text-muted-foreground mt-1">Correct</p>
            </div>
            <div>
              <p className="font-display text-2xl font-bold text-accent">{accuracy}%</p>
              <p className="text-xs text-muted-foreground mt-1">Accuracy</p>
            </div>
          </div>
        </div>

        {/* Round highlights */}
        {rounds.length > 0 && (
          <div>
            <h3 className="font-display text-base text-foreground mb-3">Round Highlights</h3>
            <ScrollArea className="h-48">
              <div className="flex flex-col gap-2 pr-2">
                {rounds.map((round, idx) => (
                  <div
                    key={idx}
                    className="bg-gradient-card rounded-xl p-3 border border-border flex items-center gap-3"
                  >
                    <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 ${
                      round.correct ? 'bg-secondary/20 text-secondary' : 'bg-accent/20 text-accent'
                    }`}>
                      {idx + 1}
                    </div>
                    <p className="text-xs text-muted-foreground line-clamp-2 flex-1">
                      {round.question.question}
                    </p>
                    {round.correct ? (
                      <CheckCircle2 className="w-4 h-4 text-secondary flex-shrink-0" />
                    ) : (
                      <XCircle className="w-4 h-4 text-accent flex-shrink-0" />
                    )}
                  </div>
                ))}
              </div>
            </ScrollArea>
          </div>
        )}

        {/* Action buttons */}
        <div className="flex flex-col gap-3">
          <button
            onClick={() => resetSession(true)}
            className="w-full py-4 rounded-2xl bg-gradient-wine text-foreground font-display text-lg font-semibold tracking-wide glow-wine hover:opacity-90 active:scale-95 transition-all duration-200 flex items-center justify-center gap-2"
          >
            <RotateCcw className="w-5 h-5" />
            Play Again
          </button>
          <button
            onClick={goHome}
            className="w-full py-4 rounded-2xl border border-border bg-muted/20 text-muted-foreground hover:text-foreground hover:border-border/80 font-display text-lg font-semibold tracking-wide transition-all duration-200 flex items-center justify-center gap-2"
          >
            <Home className="w-5 h-5" />
            Change Mode
          </button>
        </div>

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
