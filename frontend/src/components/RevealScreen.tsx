import { useGameState } from '../hooks/useGameState';
import { CheckCircle2, XCircle } from 'lucide-react';

export default function RevealScreen() {
  const { state, proceedToDare } = useGameState();
  const { player1Answer, player2Guess, currentQuestion, guessResult, settings, isPlayer1Turn } = state;

  if (!currentQuestion || !player1Answer || !player2Guess) return null;

  const answeringPlayer = isPlayer1Turn ? settings.player1Name : settings.player2Name;
  const guessingPlayer = isPlayer1Turn ? settings.player2Name : settings.player1Name;
  const darePayer = guessResult ? answeringPlayer : guessingPlayer;

  return (
    <div className="min-h-screen bg-gradient-dark flex flex-col items-center justify-center px-5 py-8">
      <div className="w-full max-w-md flex flex-col gap-6 animate-reveal">
        {/* Result banner */}
        <div className={`flex flex-col items-center gap-3 p-6 rounded-2xl border-2 ${
          guessResult
            ? 'border-secondary/60 bg-secondary/10 glow-purple'
            : 'border-accent/60 bg-accent/10 glow-wine'
        }`}>
          {guessResult ? (
            <>
              <CheckCircle2 className="w-14 h-14 text-secondary" />
              <h2 className="font-display text-3xl font-bold text-secondary">Correct!</h2>
              <p className="text-muted-foreground text-center text-sm">
                <span className="text-foreground font-medium">{guessingPlayer}</span> guessed right!
              </p>
            </>
          ) : (
            <>
              <XCircle className="w-14 h-14 text-accent" />
              <h2 className="font-display text-3xl font-bold text-accent">Wrong!</h2>
              <p className="text-muted-foreground text-center text-sm">
                <span className="text-foreground font-medium">{guessingPlayer}</span> missed it!
              </p>
            </>
          )}
        </div>

        {/* Question recap */}
        <div className="bg-gradient-card rounded-2xl p-5 border border-border shadow-card-dark">
          <p className="text-xs text-muted-foreground uppercase tracking-widest mb-2 text-center">The Question</p>
          <p className="font-display text-base text-foreground text-center leading-relaxed">
            {currentQuestion.question}
          </p>
        </div>

        {/* Answers comparison */}
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-gradient-card rounded-xl p-4 border border-accent/30">
            <p className="text-xs text-accent uppercase tracking-wider mb-2">{answeringPlayer} answered</p>
            <p className="font-display text-sm text-foreground font-medium">{player1Answer}</p>
          </div>
          <div className={`bg-gradient-card rounded-xl p-4 border ${
            guessResult ? 'border-secondary/30' : 'border-muted/30'
          }`}>
            <p className={`text-xs uppercase tracking-wider mb-2 ${guessResult ? 'text-secondary' : 'text-muted-foreground'}`}>
              {guessingPlayer} guessed
            </p>
            <p className="font-display text-sm text-foreground font-medium">{player2Guess}</p>
          </div>
        </div>

        {/* Dare announcement */}
        <div className="bg-gradient-card rounded-2xl p-5 border border-primary/30 glow-gold text-center">
          <p className="text-xs text-primary uppercase tracking-widest mb-2">Dare Time!</p>
          <p className="text-foreground text-sm">
            <span className="font-display text-lg font-bold text-primary">{darePayer}</span>
            {' '}must complete a dare!
          </p>
          <p className="text-muted-foreground text-xs mt-1">
            {guessResult
              ? `${answeringPlayer} pays because ${guessingPlayer} guessed correctly`
              : `${guessingPlayer} pays for the wrong guess`}
          </p>
        </div>

        <button
          onClick={proceedToDare}
          className="w-full py-4 rounded-2xl bg-gradient-wine text-foreground font-display text-xl font-semibold tracking-wide glow-wine hover:opacity-90 active:scale-95 transition-all duration-200"
        >
          See the Dare →
        </button>
      </div>
    </div>
  );
}
