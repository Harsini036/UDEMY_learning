import { useEffect, useReducer } from "react";
import Header from "./Header";
import Main from "./Main";
import Loader from "./Loader";
import Error from "./Error";
import StartScreen from "./StartScreen";
import Progress from "./Progress";
import Question from "./Question";
import NextButton from "./NextButton";
import Timer from "./Timer";
import FinishScreen from "./FinishScreen";
import Footer from "./Footer";
import FilterQns from "./FilterQns";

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

      switch (action.payload) {
        case "all":
          state.selectedQns = state.questions;
          break;

        case "easy":
          state.selectedQns = state.questions.filter((qn) => qn.points === 10);
          break;

        case "moderate":
          state.selectedQns = state.questions.filter((qn) => qn.points === 20);
          break;

        case "difficult":
          state.selectedQns = state.questions.filter((qn) => qn.points === 30);
          break;

        default:
      }
      return {
        ...state,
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
export default function App() {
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

  //const numQuestions = questions.length;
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
    <div className="app">
      <Header />

      <Main>
        {status === "loading" && <Loader />}
        {status === "error" && <Error />}
        {status === "ready" && (
          <StartScreen numQuestions={numQuestions} dispatch={dispatch} />
        )}
        {status === "filter" && <FilterQns dispatch={dispatch} />}

        {status === "active" && (
          <>
            <Progress
              index={index}
              numQuestions={numQuestions}
              answer={answer}
              points={points}
              maxPossiblePoints={maxPossiblePoints}
            />
            <Question
              question={selectedQns[index]}
              dispatch={dispatch}
              answer={answer}
            />

            <Footer>
              <Timer dispatch={dispatch} secondsRemaining={secondsRemaining} />
              <NextButton
                dispatch={dispatch}
                answer={answer}
                numQuestions={numQuestions}
                index={index}
              />
            </Footer>
          </>
        )}

        {status === "finished" && (
          <FinishScreen
            points={points}
            maxPossiblePoints={maxPossiblePoints}
            highscore={highscore}
            dispatch={dispatch}
          />
        )}
      </Main>
    </div>
  );
}
