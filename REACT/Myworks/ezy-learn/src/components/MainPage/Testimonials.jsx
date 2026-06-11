import Testimonial from "./Testimonial";
const testimonials = [
  {
    name: "Ria Roy",
    profile: "R",
    content:
      "This course helped me freshen up on my product manager skills and land a job at Facebook! Thanks guys :)",
  },
  {
    name: "Raj Mohan",
    profile: "Ra",
    content:
      "I highly recommend this course for all budding data scientists. Even people with no prior knowledge of any visualization tools can become a master after completing this course.",
  },
  {
    name: "Neofragon",
    profile: "S",
    content:
      "One of the best courses on management and leadership I have come across so far. The advice is practical, and examples highly relatable. Would help anyone become a better manager.",
  },

  {
    name: "Mona Harika",
    profile: "R",
    content:
      "This course helped me freshen up on my product manager skills and land a job at Facebook! Thanks guys :)",
  },
  {
    name: "Santa chan",
    profile: "Ra",
    content:
      "I highly recommend this course for all budding data scientists. Even people with no prior knowledge of any visualization tools can become a master after completing this course.",
  },
  {
    name: "Neo Raj",
    profile: "S",
    content:
      "One of the best courses on management and leadership I have come across so far. The advice is practical, and examples highly relatable. Would help anyone become a better manager.",
  },
  {
    name: "Raj Kumar",
    profile: "Ra",
    content:
      "I highly recommend this course for all budding data scientists. Even people with no prior knowledge of any visualization tools can become a master after completing this course.",
  },
  {
    name: "Sandy Santro",
    profile: "S",
    content:
      "One of the best courses on management and leadership I have come across so far. The advice is practical, and examples highly relatable. Would help anyone become a better manager.",
  },
];
function Testimonials() {
  return (
    <div className="test-container">
      <h2>Top Reviews from our students...</h2>

      <div className="testimonials">
        {testimonials.map((testimonial) => (
          <Testimonial
            profile={testimonial.profile}
            name={testimonial.name}
            content={testimonial.content}
            key={testimonial.name}
          />
        ))}
      </div>
    </div>
  );
}

export default Testimonials;
