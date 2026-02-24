import { useState, useCallback, createContext, useContext, ReactNode, createElement } from 'react';
import { GameMode, IntensityLevel } from '../backend';
import type { Question, Round } from '../backend';
import { getRandomQuestions, getRandomDare, BUILT_IN_DARES } from '../lib/gameData';
import type { Dare } from '../backend';

export type Screen =
  | 'home'
  | 'player1-answer'
  | 'player2-guess'
  | 'suspense'
  | 'reveal'
  | 'dare'
  | 'scoreboard'
  | 'summary';

export type SessionType = 'quick' | 'special';

export interface GameSettings {
  mode: GameMode;
  sessionType: SessionType;
  intensity: IntensityLevel;
  player1Name: string;
  player2Name: string;
}

export interface LocalRound {
  question: Question;
  player1Answer: string;
  player2Guess: string;
  correct: boolean;
  darePaidBy: 'player1' | 'player2';
  dare: string;
}

export interface GameStateData {
  screen: Screen;
  settings: GameSettings;
  questions: Question[];
  currentQuestionIndex: number;
  currentQuestion: Question | null;
  player1Answer: string | null;
  player2Guess: string | null;
  player1Score: number;
  player2Score: number;
  rounds: LocalRound[];
  currentDare: Dare | null;
  usedDares: string[];
  customDares: Dare[];
  isPlayer1Turn: boolean;
  guessResult: boolean | null;
}

interface GameStateContextType {
  state: GameStateData;
  startGame: (settings: GameSettings) => void;
  setPlayer1Answer: (answer: string) => void;
  setPlayer2Guess: (guess: string) => void;
  revealAnswer: () => void;
  proceedToDare: () => void;
  rerollDare: () => void;
  completeDare: () => void;
  addCustomDare: (text: string, intensity: IntensityLevel) => void;
  goToScoreboard: () => void;
  goBackToGame: () => void;
  resetSession: (keepSettings?: boolean) => void;
  goHome: () => void;
  setScreen: (screen: Screen) => void;
}

const defaultSettings: GameSettings = {
  mode: GameMode.spicy,
  sessionType: 'quick',
  intensity: IntensityLevel.moderate,
  player1Name: 'Player 1',
  player2Name: 'Player 2',
};

const defaultState: GameStateData = {
  screen: 'home',
  settings: defaultSettings,
  questions: [],
  currentQuestionIndex: 0,
  currentQuestion: null,
  player1Answer: null,
  player2Guess: null,
  player1Score: 0,
  player2Score: 0,
  rounds: [],
  currentDare: null,
  usedDares: [],
  customDares: [],
  isPlayer1Turn: true,
  guessResult: null,
};

const GameStateContext = createContext<GameStateContextType | undefined>(undefined);

export function GameStateProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<GameStateData>(defaultState);

  const startGame = useCallback((settings: GameSettings) => {
    const count = settings.sessionType === 'quick' ? 5 : 20;
    const questions = getRandomQuestions(settings.mode, count);
    setState({
      ...defaultState,
      screen: 'player1-answer',
      settings,
      questions,
      currentQuestion: questions[0] || null,
      currentQuestionIndex: 0,
      isPlayer1Turn: true,
    });
  }, []);

  const setPlayer1Answer = useCallback((answer: string) => {
    setState(prev => ({ ...prev, player1Answer: answer }));
  }, []);

  const setPlayer2Guess = useCallback((guess: string) => {
    setState(prev => ({ ...prev, player2Guess: guess }));
  }, []);

  const revealAnswer = useCallback(() => {
    setState(prev => {
      if (!prev.player1Answer || !prev.player2Guess) return prev;
      const correct = prev.player1Answer === prev.player2Guess;
      return { ...prev, screen: 'reveal', guessResult: correct };
    });
  }, []);

  const proceedToDare = useCallback(() => {
    setState(prev => {
      const allDares = [...BUILT_IN_DARES, ...prev.customDares];
      const filtered = allDares.filter(
        d => d.intensity === prev.settings.intensity && !prev.usedDares.includes(d.text)
      );
      const pool = filtered.length > 0 ? filtered : allDares.filter(d => d.intensity === prev.settings.intensity);
      const dare = pool.length > 0 ? pool[Math.floor(Math.random() * pool.length)] : BUILT_IN_DARES[0];
      return {
        ...prev,
        screen: 'dare',
        currentDare: dare,
        usedDares: [...prev.usedDares, dare.text],
      };
    });
  }, []);

  const rerollDare = useCallback(() => {
    setState(prev => {
      const allDares = [...BUILT_IN_DARES, ...prev.customDares];
      const filtered = allDares.filter(
        d => d.intensity === prev.settings.intensity && !prev.usedDares.includes(d.text)
      );
      const pool = filtered.length > 0 ? filtered : allDares.filter(d => d.intensity === prev.settings.intensity);
      const dare = pool.length > 0 ? pool[Math.floor(Math.random() * pool.length)] : BUILT_IN_DARES[0];
      return {
        ...prev,
        currentDare: dare,
        usedDares: [...prev.usedDares, dare.text],
      };
    });
  }, []);

  const completeDare = useCallback(() => {
    setState(prev => {
      if (!prev.currentQuestion || !prev.player1Answer || !prev.player2Guess) return prev;
      const correct = prev.guessResult ?? false;
      // If correct: player1 pays dare; if wrong: player2 pays dare
      const darePaidBy: 'player1' | 'player2' = correct ? 'player1' : 'player2';
      const newRound: LocalRound = {
        question: prev.currentQuestion,
        player1Answer: prev.player1Answer,
        player2Guess: prev.player2Guess,
        correct,
        darePaidBy,
        dare: prev.currentDare?.text || '',
      };
      const newRounds = [...prev.rounds, newRound];
      // Score: player who guessed correctly gets a point
      const newP1Score = prev.player1Score + (correct ? 0 : 1); // player2 guessed wrong = player1 wins
      const newP2Score = prev.player2Score + (correct ? 1 : 0); // player2 guessed right = player2 wins
      const nextIndex = prev.currentQuestionIndex + 1;
      const totalQuestions = prev.settings.sessionType === 'quick' ? 5 : 20;

      if (nextIndex >= totalQuestions || nextIndex >= prev.questions.length) {
        return {
          ...prev,
          screen: 'summary',
          rounds: newRounds,
          player1Score: newP1Score,
          player2Score: newP2Score,
          currentDare: null,
          player1Answer: null,
          player2Guess: null,
          guessResult: null,
          isPlayer1Turn: !prev.isPlayer1Turn,
        };
      }

      return {
        ...prev,
        screen: 'player1-answer',
        rounds: newRounds,
        player1Score: newP1Score,
        player2Score: newP2Score,
        currentQuestionIndex: nextIndex,
        currentQuestion: prev.questions[nextIndex],
        player1Answer: null,
        player2Guess: null,
        currentDare: null,
        guessResult: null,
        isPlayer1Turn: !prev.isPlayer1Turn,
      };
    });
  }, []);

  const addCustomDare = useCallback((text: string, intensity: IntensityLevel) => {
    setState(prev => ({
      ...prev,
      customDares: [...prev.customDares, { text, intensity }],
    }));
  }, []);

  const goToScoreboard = useCallback(() => {
    setState(prev => ({ ...prev, screen: 'scoreboard' }));
  }, []);

  const goBackToGame = useCallback(() => {
    setState(prev => {
      if (prev.rounds.length === 0 && !prev.player1Answer) {
        return { ...prev, screen: 'player1-answer' };
      }
      if (prev.player1Answer && !prev.player2Guess) {
        return { ...prev, screen: 'player2-guess' };
      }
      if (prev.guessResult !== null && !prev.currentDare) {
        return { ...prev, screen: 'reveal' };
      }
      if (prev.currentDare) {
        return { ...prev, screen: 'dare' };
      }
      return { ...prev, screen: 'player1-answer' };
    });
  }, []);

  const resetSession = useCallback((keepSettings = false) => {
    setState(prev => {
      const count = prev.settings.sessionType === 'quick' ? 5 : 20;
      const questions = getRandomQuestions(prev.settings.mode, count);
      return {
        ...defaultState,
        screen: 'player1-answer',
        settings: keepSettings ? prev.settings : defaultSettings,
        questions,
        currentQuestion: questions[0] || null,
        customDares: prev.customDares,
      };
    });
  }, []);

  const goHome = useCallback(() => {
    setState(prev => ({ ...defaultState, customDares: prev.customDares }));
  }, []);

  const setScreen = useCallback((screen: Screen) => {
    setState(prev => ({ ...prev, screen }));
  }, []);

  const value: GameStateContextType = {
    state,
    startGame,
    setPlayer1Answer,
    setPlayer2Guess,
    revealAnswer,
    proceedToDare,
    rerollDare,
    completeDare,
    addCustomDare,
    goToScoreboard,
    goBackToGame,
    resetSession,
    goHome,
    setScreen,
  };

  return createElement(GameStateContext.Provider, { value, children });
}

export function useGameState(): GameStateContextType {
  const ctx = useContext(GameStateContext);
  if (!ctx) throw new Error('useGameState must be used within GameStateProvider');
  return ctx;
}
