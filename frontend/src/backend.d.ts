import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Dare {
    text: string;
    intensity: IntensityLevel;
}
export interface Round {
    question: Question;
    player1Answer: string;
    outcome: boolean;
    player2Guess: string;
}
export interface GameStateView {
    currentPlayer: Player;
    player1Score: bigint;
    rounds: Array<Round>;
    player2Score: bigint;
}
export interface Question {
    question: string;
    options: Array<string>;
}
export enum GameMode {
    wild = "wild",
    spicy = "spicy"
}
export enum IntensityLevel {
    bold = "bold",
    wild = "wild",
    moderate = "moderate"
}
export enum Player {
    player1 = "player1",
    player2 = "player2"
}
export interface backendInterface {
    addCustomDare(text: string, intensity: IntensityLevel): Promise<void>;
    getCurrentState(): Promise<GameStateView | null>;
    getCustomDares(): Promise<Array<Dare>>;
    getQuestions(mode: GameMode): Promise<Array<Question>>;
    recordOutcome(success: boolean): Promise<void>;
    resetSession(): Promise<void>;
    submitAnswer(question: Question, answer: string): Promise<void>;
    submitGuess(guess: string): Promise<void>;
}
