import { useQuiz } from "../Contexts/QuizContext";

function FinishScreen() {
  const { points, highscore, dispatch, maxPossiblePoints } = useQuiz();
  const percentage = (points / maxPossiblePoints) * 100;

  let emoji;

  if (percentage === 100) emoji = "🥇";
  if (percentage >= 80 && percentage < 100) emoji = "🎉";
  if (percentage >= 50 && percentage < 80) emoji = "✨";
  if (percentage >= 0 && percentage < 50) emoji = "😄";
  if (percentage === 0) emoji = "🤦‍♂️";
  return (
    <div>
      <p className="result">
        <span>{emoji}</span>Your scored <strong>{points}</strong> out of{" "}
        {maxPossiblePoints} ({Math.ceil(percentage)}%)
      </p>
      <p className="highscore">(Highscore : {highscore} points)</p>
      <button
        className="btn btn-ui"
        onClick={() => dispatch({ type: "restart" })}
      >
        Restart Quiz
      </button>
    </div>
  );
}

export default FinishScreen;
