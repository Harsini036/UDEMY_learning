import { useQuiz } from "../Contexts/QuizContext";

function StartScreen() {
  const { dispatch } = useQuiz();
  return (
    <div>
      <div className="start">
        <h2>Welcome to The React Quiz!</h2>
        <p>Let's test your React mastery</p>
        <button
          className="btn btn-ui"
          onClick={() => dispatch({ type: "filter" })}
        >
          Select Difficulty
        </button>
      </div>
    </div>
  );
}

export default StartScreen;
