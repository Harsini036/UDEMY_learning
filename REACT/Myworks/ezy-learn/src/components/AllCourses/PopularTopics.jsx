import "./courses.css";
const topics = [
  "Figma",
  "Blender",
  "UX-Design",
  "Canva",
  "Modeling",
  "Drawing",
  "Node Js",
  "Spring Boot",
];
function PopularTopics() {
  return (
    <div className="container2">
      <h3>Popular Topics</h3>{" "}
      <div className="inner">
        {topics.map((topic) => (
          <div className="each-topic" key={topic}>
            {topic}
          </div>
        ))}
      </div>
    </div>
  );
}

export default PopularTopics;
