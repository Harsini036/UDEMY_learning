const topics = [
  "Drawing",
  "Music",
  "Dance",
  "Communication",
  "Leadership",
  "Business Management",
  "Instruments",
  "Team work",
];
function PopularNonTechTopics() {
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

export default PopularNonTechTopics;
