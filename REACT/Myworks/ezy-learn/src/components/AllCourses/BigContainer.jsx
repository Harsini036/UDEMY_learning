import { useState } from "react";
import CoursesMain from "./CoursesMain";
import Filter from "./Filter";
import "./courses.css";
function BigContainer({ searchQuery }) {
  const [rating, setRating] = useState("all");
  const [duration, setDuration] = useState("all");

  return (
    <div className="container2">
      <div className="big-container">
        <Filter
          setRating={setRating}
          rating={rating}
          setDuration={setDuration}
          duration={duration}
        />
        <CoursesMain
          rating={rating}
          duration={duration}
          searchQuery={searchQuery}
        />
      </div>
    </div>
  );
}

export default BigContainer;
