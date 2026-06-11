import BottomCourse from "./BottomCourse";
import "./courses.css";
const top_courses = [
  {
    name: "Web Design Level",
    Author: "Kane Richars",
    Rating: "4.9 ⭐⭐⭐⭐⭐",
    rating: 4.9,
    Price: 499,
    duration: 11,
    actual_price: "2000",
    review: 10000,
    src: "1.jpg",
    level: "Beginner",
    lecture: 20,
    bestseller: true,
  },
  {
    name: "UI/UX Designer-1",
    Author: "Mart Lavis",
    Rating: "4.7 ⭐⭐⭐⭐⭐",
    rating: 4.7,
    duration: 2,
    Price: 999,
    actual_price: "3000",
    review: 12999,
    src: "3.jpg",
    level: "Beginner",
    lecture: 30,
    bestseller: true,
  },
  {
    name: "Mobile App Development-2",
    Author: "David Travis",
    Rating: "4.4 ⭐⭐⭐⭐⭐",
    rating: 4.4,
    duration: 10,
    Price: 399,
    actual_price: "2500",
    review: 180000,
    src: "2.jpg",
    level: "Intermediate",
    lecture: 20,
  },
  {
    name: "Music zone",
    Author: "Jeo Natoli",
    Rating: "4.3 ⭐⭐⭐⭐",
    rating: 4.3,
    duration: 16,
    Price: 499,
    actual_price: "2000",
    review: 78900,
    src: "4.jpg",
    level: "Advanced",
    lecture: 203,
    bestseller: true,
  },
  {
    name: "Web Design Level-3",
    Author: "Kane Richars",
    duration: 41,
    Rating: "3.9 ⭐⭐⭐⭐",
    rating: 3.9,
    Price: 299,
    actual_price: "2000",
    review: 8020,
    src: "6.jpg",
    level: "Beginner",
    lecture: 290,
  },
];
function CoursesMain({ rating, duration, searchQuery }) {
  let filteredList;
  if (rating === "all" || duration === "all") filteredList = top_courses;
  filteredList =
    searchQuery.length > 0
      ? top_courses.filter((course) =>
          `${course.name}`.toLowerCase().includes(searchQuery.toLowerCase())
        )
      : top_courses;

  //filtering using rating
  if (rating === "above 4.5") {
    filteredList = top_courses.slice().filter((course) => course.rating >= 4.5);
  } else if (rating === "above 4") {
    filteredList = top_courses.slice().filter((course) => course.rating >= 4);
  } else if (rating === "above 3.5") {
    filteredList = top_courses.slice().filter((course) => course.rating >= 3.5);
  }

  //filtering using duration
  if (duration === "1-3") {
    filteredList = top_courses
      .slice()
      .filter((course) => course.duration >= 1 && course.duration <= 3);
  } else if (duration === "1-10") {
    filteredList = top_courses
      .slice()
      .filter((course) => course.duration >= 1 && course.duration <= 10);
  } else if (duration === "above 10") {
    filteredList = top_courses
      .slice()
      .filter((course) => course.duration >= 10);
  }

  return (
    <div className="main-course">
      {filteredList.map((course) => (
        <BottomCourse course={course} key={course.name} />
      ))}
    </div>
  );
}

export default CoursesMain;
