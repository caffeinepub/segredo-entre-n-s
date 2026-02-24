import Map "mo:core/Map";
import Array "mo:core/Array";
import List "mo:core/List";
import Int "mo:core/Int";
import Nat "mo:core/Nat";
import Text "mo:core/Text";
import Runtime "mo:core/Runtime";

actor {
  public type GameMode = { #spicy; #wild };
  public type IntensityLevel = { #moderate; #bold; #wild };
  public type Player = { #player1; #player2 };

  public type Question = {
    question : Text;
    options : [Text];
  };

  public type Dare = {
    text : Text;
    intensity : IntensityLevel;
  };

  public type Round = {
    question : Question;
    player1Answer : Text;
    player2Guess : Text;
    outcome : Bool;
  };

  public type GameState = {
    currentPlayer : Player;
    player1Score : Nat;
    player2Score : Nat;
    rounds : List.List<Round>;
  };

  public type GameStateView = {
    currentPlayer : Player;
    player1Score : Nat;
    player2Score : Nat;
    rounds : [Round];
  };

  let questionsSpicy = [
    { question = "What's your ultimate desire?"; options = ["Morning cuddles", "Late night talks", "Spicy surprises"] },
    { question = "Preference when feeling intimate?"; options = ["Silence", "Words", "Physical touch"] },
  ];

  let questionsWild = [
    { question = "Your wildest fantasy?"; options = ["Travel adventure", "Mystery dinner", "Unplanned getaway"] },
    { question = "What's most stimulating?"; options = ["Challenge", "Novelty", "Routine"] },
  ];

  let dareBank = Map.empty<Int, Dare>();
  var nextDareId = 0;
  var currentState : ?GameState = ?{
    currentPlayer = #player1;
    player1Score = 0;
    player2Score = 0;
    rounds = List.empty<Round>();
  };

  dareBank.add(nextDareId, { text = "Try something new together!"; intensity = #bold });

  public query ({ caller }) func getQuestions(mode : GameMode) : async [Question] {
    switch (mode) {
      case (#spicy) { questionsSpicy };
      case (#wild) { questionsWild };
    };
  };

  public shared ({ caller }) func addCustomDare(text : Text, intensity : IntensityLevel) : async () {
    dareBank.add(nextDareId, { text; intensity });
    nextDareId += 1;
  };

  public query ({ caller }) func getCustomDares() : async [Dare] {
    let customDares = dareBank.filter(func(_id, dare) { switch (dare.intensity) { case (_) { true } } });
    customDares.values().toArray();
  };

  public shared ({ caller }) func submitAnswer(question : Question, answer : Text) : async () {
    switch (currentState) {
      case (null) { Runtime.trap("Game session not initialized") };
      case (?state) {
        let newRound : Round = {
          question;
          player1Answer = answer;
          player2Guess = "";
          outcome = false;
        };
        let newRounds = state.rounds.clone();
        newRounds.add(newRound);
        currentState := ?{
          currentPlayer = #player2;
          player1Score = state.player1Score;
          player2Score = state.player2Score;
          rounds = newRounds;
        };
      };
    };
  };

  public shared ({ caller }) func submitGuess(guess : Text) : async () {
    switch (currentState) {
      case (null) { Runtime.trap("Game session not initialized") };
      case (?state) {
        let newRounds = state.rounds.map<Round, Round>(func(r) { if (r.player2Guess == "") { { r with player2Guess = guess } } else { r } });
        currentState := ?{
          currentPlayer = #player1;
          player1Score = state.player1Score;
          player2Score = state.player2Score;
          rounds = newRounds;
        };
      };
    };
  };

  public shared ({ caller }) func recordOutcome(success : Bool) : async () {
    switch (currentState) {
      case (null) { Runtime.trap("Game session not initialized") };
      case (?state) {
        let updatedRounds = state.rounds.reverse().toArray();
        if (updatedRounds.size() > 0) {
          let latestRound = updatedRounds[0];
          let updatedRound = { latestRound with outcome = success };
          let finalRounds = Array.tabulate(
            updatedRounds.size(),
            func(i) { if (i == 0) { updatedRound } else { updatedRounds[i] } },
          );

          currentState := ?{
            currentPlayer = state.currentPlayer;
            player1Score = state.player1Score;
            player2Score = state.player2Score;
            rounds = List.fromArray<Round>(finalRounds).reverse();
          };
        };
      };
    };
  };

  public shared ({ caller }) func resetSession() : async () {
    currentState := ?{
      currentPlayer = #player1;
      player1Score = 0;
      player2Score = 0;
      rounds = List.empty<Round>();
    };
  };

  public query ({ caller }) func getCurrentState() : async ?GameStateView {
    switch (currentState) {
      case (null) { null };
      case (?state) {
        ?{
          currentPlayer = state.currentPlayer;
          player1Score = state.player1Score;
          player2Score = state.player2Score;
          rounds = state.rounds.toArray();
        };
      };
    };
  };
};
