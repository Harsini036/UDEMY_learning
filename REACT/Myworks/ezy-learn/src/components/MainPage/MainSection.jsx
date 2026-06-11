import Carousel from "react-bootstrap/Carousel";

function MainSection() {
  return (
    <div className="main-carousel">
      <div className="inner">
        <Carousel data-bs-theme="dark">
          <Carousel.Item>
            <img
              className="carousel-img"
              src="images/good.jpg"
              alt="First slide"
            />
            <Carousel.Caption>
              <h1>
                Unlock Your Potential with Ezy Learn, Where Learning Knows No
                Boundaries!
              </h1>
              <p>
                Ezy Learn: Your pathway to knowledge and success from the
                comfort of home. Explore our user-friendly platform, engage with
                expertly crafted content, and elevate your learning experience
                <br />
                <br />
              </p>
            </Carousel.Caption>
          </Carousel.Item>
          <Carousel.Item>
            <img
              className="carousel-img"
              src="images/think.jpg"
              alt="Second slide"
            />
            <Carousel.Caption className="carousel-caption">
              <h1>Learn, Connect, Thrive: Our Communitys Path to Success!</h1>
              <p>
                Ezy Learn combines the convenience of online education with the
                engagement of community learning, providing a supportive network
                of learners who share and grow together
                <br />
                <br />
              </p>
            </Carousel.Caption>
          </Carousel.Item>
          <Carousel.Item>
            <img
              className="carousel-img"
              src="images/writing.jpg"
              alt="Third slide"
            />
            <Carousel.Caption>
              <h1>Ezy Learn: Where Variety Meets Versatility in Learning!</h1>
              <p>
                At Ezy Learn, our diverse range of courses offers something for
                everyone, ensuring that you can embark on a learning journey
                tailored to your interests and goals. With Ezy Learn, you will
                discover a world of possibilities within reach
                <br />
                <br />
              </p>
            </Carousel.Caption>
          </Carousel.Item>
        </Carousel>
      </div>
    </div>
  );
}

export default MainSection;
