import { useGameState } from '../hooks/useGameState';
import { ArrowLeft, Trophy, CheckCircle2, XCircle } from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';

export default function ScoreboardScreen() {
  const { state, goBackToGame } = useGameState();
  const { player1Score, player2Score, rounds, settings } = state;

  const totalRounds = rounds.length;
  const p1Wins = rounds.filter(r => !r.correct).length; // player2 wrong = player1 wins
  const p2Wins = rounds.filter(r => r.correct).length;  // player2 correct = player2 wins

  return (
    <div className="min-h-screen bg-gradient-dark flex flex-col">
      <header className="flex items-center gap-4 px-5 pt-6 pb-4">
        <button
          onClick={goBackToGame}
          className="text-muted-foreground hover:text-foreground transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <h1 className="font-display text-2xl text-foreground">Scoreboard</h1>
      </header>

      <main className="flex-1 flex flex-col px-5 gap-6 pb-8 animate-slide-up">
        {/* Score cards */}
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-gradient-card rounded-2xl p-5 border border-accent/30 text-center">
            <p className="text-xs text-accent uppercase tracking-wider mb-2">{settings.player1Name}</p>
            <p className="font-display text-5xl font-bold text-accent">{player1Score}</p>
            <p className="text-xs text-muted-foreground mt-2">{p1Wins} rounds won</p>
          </div>
          <div className="bg-gradient-card rounded-2xl p-5 border border-secondary/30 text-center">
            <p className="text-xs text-secondary uppercase tracking-wider mb-2">{settings.player2Name}</p>
            <p className="font-display text-5xl font-bold text-secondary">{player2Score}</p>
            <p className="text-xs text-muted-foreground mt-2">{p2Wins} rounds won</p>
          </div>
        </div>

        {/* Leader */}
        {totalRounds > 0 && (
          <div className="flex items-center justify-center gap-2 bg-primary/10 border border-primary/30 rounded-xl p-3">
            <Trophy className="w-4 h-4 text-primary" />
            <span className="text-primary text-sm font-medium">
              {player1Score === player2Score
                ? "It's a tie!"
                : `${player1Score > player2Score ? settings.player1Name : settings.player2Name} is leading!`}
            </span>
          </div>
        )}

        {/* Round history */}
        <div>
          <h2 className="font-display text-lg text-foreground mb-3">Round History</h2>
          {rounds.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground text-sm">
              No rounds played yet
            </div>
          ) : (
            <ScrollArea className="h-80">
              <div className="flex flex-col gap-3 pr-2">
                {rounds.map((round, idx) => (
                  <div
                    key={idx}
                    className="bg-gradient-card rounded-xl p-4 border border-border shadow-card-dark"
                  >
                    <div className="flex items-start justify-between gap-2 mb-3">
                      <p className="text-xs text-muted-foreground">Round {idx + 1}</p>
                      {round.correct ? (
                        <div className="flex items-center gap-1 text-secondary text-xs">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>Correct guess</span>
                        </div>
                      ) : (
                        <div className="flex items-center gap-1 text-accent text-xs">
                          <XCircle className="w-3.5 h-3.5" />
                          <span>Wrong guess</span>
                        </div>
                      )}
                    </div>
                    <p className="text-sm text-foreground font-medium mb-2 leading-snug">
                      {round.question.question}
                    </p>
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <div>
                        <span className="text-accent">Answer: </span>
                        <span className="text-muted-foreground">{round.player1Answer}</span>
                      </div>
                      <div>
                        <span className="text-secondary">Guess: </span>
                        <span className="text-muted-foreground">{round.player2Guess}</span>
                      </div>
                    </div>
                    {round.dare && (
                      <div className="mt-2 pt-2 border-t border-border">
                        <span className="text-xs text-primary">Dare: </span>
                        <span className="text-xs text-muted-foreground">{round.dare}</span>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </ScrollArea>
          )}
        </div>
      </main>
    </div>
  );
}
