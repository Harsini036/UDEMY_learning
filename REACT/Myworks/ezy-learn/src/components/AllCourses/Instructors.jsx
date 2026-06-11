const instructors = [
  {
    name: "Anderson",
    heading: "Team Building",
    Rating: "4.8⭐",
    courses: 34,
    students: 450000,
    src: "1.jpg",
  },
  {
    name: "Meghna",
    heading: "Skill Development",
    Rating: "4.7⭐",
    courses: 24,
    students: 50000,
    src: "2.jpg",
  },
  {
    name: "Mark Joseph",
    heading: "Business Management",
    Rating: "4.3⭐",
    courses: 34,
    students: 450000,
    src: "3.jpg",
  },
  {
    name: "Rita John",
    heading: "Figma, Design",
    Rating: "4.4⭐",
    courses: 38,
    students: 450000,
    src: "1.jpg",
  },
];
function Instructors() {
  return (
    <div className="container2">
      <h3>Popular Instructors</h3>
      <div className="instructors">
        {instructors.map((instructor) => (
          <div className="instructor" key={instructor.name}>
            <img src={`images/instructor/${instructor.src}`} alt="" />
            <div className="content">
              <p className="name">{instructor.name}</p>
              <p className="author">{instructor.heading}</p>

              <p className="rating">{instructor.Rating}</p>

              <p className="courses">
                No. of Courses:{" "}
                <span className="bold">{instructor.courses}</span>
              </p>
              <p className="student">
                <span className="bold">{instructor.students}</span> students
              </p>

              <div className="cart-btn">Explore Courses</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Instructors;
