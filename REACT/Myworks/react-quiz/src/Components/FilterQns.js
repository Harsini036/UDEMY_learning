import { useQuiz } from "../Contexts/QuizContext";

function FilterQns() {
  const { dispatch } = useQuiz();
  return (
    <>
      <div className="filter">
        <h2>Choose difficulty level ✅</h2>
        <h3>
          <select
            name=""
            id=""
            onChange={(e) =>
              dispatch({ type: "difficultySelection", payload: e.target.value })
            }
          >
            <option hidden selected>
              Select Difficulty level...
            </option>
            <option value="all">All</option>
            <option value="easy">Easy</option>
            <option value="moderate">Moderate</option>
            <option value="difficult">Difficult</option>
          </select>
        </h3>
      </div>

      <div className="center">
        <button
          className="btn btn-filter"
          onClick={() => dispatch({ type: "start" })}
        >
          Let's start
        </button>
      </div>
    </>
  );
}

export default FilterQns;
