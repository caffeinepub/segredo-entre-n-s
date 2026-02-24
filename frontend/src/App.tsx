import { GameStateProvider, useGameState } from './hooks/useGameState';
import HomeScreen from './components/HomeScreen';
import Player1AnswerScreen from './components/Player1AnswerScreen';
import Player2GuessScreen from './components/Player2GuessScreen';
import SuspenseScreen from './components/SuspenseScreen';
import RevealScreen from './components/RevealScreen';
import DareScreen from './components/DareScreen';
import ScoreboardScreen from './components/ScoreboardScreen';
import SessionSummaryScreen from './components/SessionSummaryScreen';

function GameRouter() {
  const { state } = useGameState();

  switch (state.screen) {
    case 'home':
      return <HomeScreen />;
    case 'player1-answer':
      return <Player1AnswerScreen />;
    case 'player2-guess':
      return <Player2GuessScreen />;
    case 'suspense':
      return <SuspenseScreen />;
    case 'reveal':
      return <RevealScreen />;
    case 'dare':
      return <DareScreen />;
    case 'scoreboard':
      return <ScoreboardScreen />;
    case 'summary':
      return <SessionSummaryScreen />;
    default:
      return <HomeScreen />;
  }
}

export default function App() {
  return (
    <GameStateProvider>
      <GameRouter />
    </GameStateProvider>
  );
}
