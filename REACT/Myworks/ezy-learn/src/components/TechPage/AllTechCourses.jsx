import EachCourse from "../AllCourses/EachCourse";

const top_courses = [
  {
    name: "Web Bootcamp 2023",
    Author: "Angela Yu",
    Rating: "4.9 ⭐⭐⭐⭐⭐",
    Price: 499,
    actual_price: "2000",
    review: 10000,
    src: "1.jpg",
  },
  {
    name: "React Crash Course",
    Author: "Mart Lavis",
    Rating: "4.8 ⭐⭐⭐⭐⭐",
    Price: 999,
    actual_price: "3000",
    review: 12999,
    src: "3.jpg",
  },
  {
    name: "Gen AI Beginners",
    Author: "David Travis",
    Rating: "4.8 ⭐⭐⭐⭐⭐",
    Price: 399,
    actual_price: "2500",
    review: 180000,
    src: "2.jpg",
  },
  {
    name: "Ios Course",
    Author: "Jeo Natoli",
    Rating: "4.7 ⭐⭐⭐⭐⭐",
    Price: 499,
    actual_price: "2000",
    review: 78900,
    src: "4.jpg",
  },
  {
    name: "Poweb BI",
    Author: "Kane Richars",
    Rating: "4.5",
    Price: 299,
    actual_price: "2000",
    review: 8020,
    src: "6.jpg",
  },
];
function AllTechCourses({ searchQuery }) {
  const filtered_course =
    searchQuery.length > 0
      ? top_courses.filter((course) =>
          `${course.name}`.toLowerCase().includes(searchQuery.toLowerCase())
        )
      : top_courses;
  if (filtered_course.length === 0) {
    //console.log(filtered_course.length);
    return (
      <div className="all-courses">
        <h2>Our borad varieties of Tech courses</h2>

        <div className="inner">
          <p>
            No courses available based on provided search{" "}
            <span>{searchQuery}</span>! Try using other keywords.{" "}
          </p>
          ;
        </div>
      </div>
    );
  }
  //console.log(filtered_course);
  return (
    <div className="all-courses">
      <h2>Our borad varieties of Tech courses</h2>
      <p>Most popular ones based on the students reviews</p>
      <div className="inner">
        {filtered_course.map((course) => (
          <EachCourse course={course} key={course.name} />
        ))}
      </div>
    </div>
  );
}

export default AllTechCourses;
