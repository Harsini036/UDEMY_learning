import "./courses.css";
function Filter({ rating, setRating, duration, setDuration }) {
  return (
    <div className="filter">
      <div
        className="rating1"
        value={rating}
        onChange={(e) => setRating(e.target.value)}
      >
        <p>Ratings</p>
        <input type="radio" value="all" name="ratings" /> All Courses (1,53,467){" "}
        <br></br>
        <input type="radio" value="above 4.5" name="ratings" /> 4.5⭐ & above
        (53,467) <br></br>
        <input type="radio" value="above 4" name="ratings" /> 4⭐ & above
        (23,1234) <br></br>
        <input type="radio" value="above 3.5" name="ratings" /> 3.5⭐ &
        above(12,345)
      </div>

      <div
        className="rating1"
        value={duration}
        onChange={(e) => setDuration(e.target.value)}
      >
        <p>Video Duration</p>
        <input type="radio" value="all" name="duration" /> All Courses
        <br></br>
        <input type="radio" value="1-3" name="duration" /> 1 - 3 Hrs (12,3456)
        <br></br>
        <input type="radio" value="1-10" name="duration" /> 1- 10 Hrs
        (13,44,567)
        <br></br>
        <input type="radio" value="above 10" name="duration" /> Abover 10 hrs
        (12,678)
      </div>
    </div>
  );
}

export default Filter;
