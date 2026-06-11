import { createContext, useReducer } from "react";
import { useContext, useEffect } from "react";

const QuizContext = createContext();

const SECONDS_PER_QN = 20;
const initialState = {
  questions: [],
  selectedQns: [],
  difficulty: null,

  // loading, error, ready, filter, active, finished -> possible values of state
  status: "loading",
  index: 0,
  answer: null,
  points: 0,
  highscore: 0,

  secondsRemaining: null,
};

function reducer(state, action) {
  switch (action.type) {
    case "dataReceived":
      //console.log("data received ", action.payload);
      return {
        ...state,
        questions: action.payload,
        status: "ready",
      };

    case "dataFailed":
      return {
        ...state,
        status: "error",
      };

    case "filter":
      return {
        ...state,
        status: "filter",
      };

    case "difficultySelection":
      //console.log(action.payload);

      let requiredQuestions = [];
      //console.log(requiredQuestions);
      switch (action.payload) {
        case "all":
          requiredQuestions = state.questions;
          //console.log("required", requiredQuestions);
          break;

        case "easy":
          requiredQuestions = state.questions.filter((qn) => qn.points === 10);
          break;

        case "moderate":
          requiredQuestions = state.questions.filter((qn) => qn.points === 20);
          break;

        case "difficult":
          requiredQuestions = state.questions.filter((qn) => qn.points === 30);
          break;

        default:
      }

      return {
        ...state,
        selectedQns: requiredQuestions,
        difficulty: action.payload,
      };

    case "start":
      return {
        ...state,
        status: "active",
        secondsRemaining: state.selectedQns.length * SECONDS_PER_QN,
      };

    case "newAnswer":
      const question = state.selectedQns.at(state.index);

      return {
        ...state,
        answer: action.payload,
        points:
          action.payload === question.correctOption
            ? state.points + question.points
            : state.points,
      };

    case "nextQuestion":
      return { ...state, index: state.index + 1, answer: null };

    case "finish":
      return {
        ...state,
        status: "finished",
        highscore:
          state.points > state.highscore ? state.points : state.highscore,
      };

    case "restart":
      return {
        ...initialState,
        questions: state.questions,
        status: "ready",
        highscore:
          state.points > state.highscore ? state.points : state.highscore,
      };

    case "tick":
      return {
        ...state,
        secondsRemaining: state.secondsRemaining - 1,
        status: state.secondsRemaining === 0 ? "finished" : state.status,
      };

    default:
      throw new Error("Action is unknown");
  }
}

function QuizProvider({ children }) {
  const [
    {
      questions,
      selectedQns,
      status,
      index,
      answer,
      points,
      highscore,
      secondsRemaining,
    },
    dispatch,
  ] = useReducer(reducer, initialState);

  const numQuestions = selectedQns.length;
  const maxPossiblePoints = selectedQns.reduce(
    (prev, curr) => prev + curr.points,
    0
  );

  useEffect(function () {
    fetch("http://localhost:8000/questions")
      .then((res) => res.json())
      .then((data) => dispatch({ type: "dataReceived", payload: data }))
      .catch((err) => dispatch({ type: "dataFailed" }));
  }, []);

  return (
    <QuizContext.Provider
      value={{
        questions,
        selectedQns,
        status,
        index,
        answer,
        points,
        highscore,
        numQuestions,
        maxPossiblePoints,
        secondsRemaining,
        dispatch,
      }}
    >
      {children}
    </QuizContext.Provider>
  );
}

function useQuiz() {
  const context = useContext(QuizContext);
  if (context === undefined)
    throw new Error("QuizContext was used outside the CitiesProvider!");
  return context;
}

export { QuizProvider, useQuiz };
