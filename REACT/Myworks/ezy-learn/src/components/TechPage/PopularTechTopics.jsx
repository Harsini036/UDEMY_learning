const topics = [
  "Web Development",
  "Blender",
  "React",
  "Gen AI",
  "LLM",
  "Ios",
  "Node Js",
  "Spring Boot",
];
function PopularTechTopics() {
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

export default PopularTechTopics;
