import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
const BASE_URL = "http://localhost:8000";

function Course() {
  const [courseName, setCourseName] = useState("");
  const [courseDescription, setCourseDescription] = useState("");
  const [techs, setTechs] = useState("");
  const { name } = useParams();
  //console.log(name);
  //console.log(currentCity);
  useEffect(() => {
    fetch(`${BASE_URL}/courses/${name}`)
      .then((response) => response.json())
      // 4. Setting *dogImage* to the image url that we received from the response above
      .then((data) => {
        setCourseName(data.courseName);
        setCourseDescription(data.description);
        setTechs(data.technologies);
      });
  }, [name]);

  //const { cityName, emoji, date, notes } = currentCourse;

  return (
    <div>
      <div className="courseContainer">
        <h2 className="courseTitle">{courseName}</h2>
        <h5 className="courseDescription">{courseDescription}</h5>
        <h4>Technologies :</h4>
        <h5 className="techs">{techs}</h5>
        <button className="btn">Proceed to Course</button>
      </div>
    </div>
  );
}

export default Course;
