import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Card1 from "./Card1";

function Container1() {
  return (
    <Container className="container1">
      <h2>Wide Varities of Courses</h2>
      <p>
        At Ezy Learn, our platform is designed to cater to diverse learning
        needs, offering a plethora of courses spanning from technology and
        business to creative arts. Our user-friendly interface and comprehensive
        resources ensure an immersive and effective learning experience,
        empowering individuals to acquire new skills and knowledge at their own
        pace. Join Ezy Learn today and embark on a journey of continuous
        learning and personal growth.
      </p>
      <h3>Technical Courses</h3>
      <Row className="row1">
        <Col md={6} lg={3}>
          <Card1
            src="images/courses/bg-small.jpg"
            title="Web Development"
            content="Enroll in a comprehensive web development course to master HTML, CSS, JavaScript, and more."
            id="web-dev"
          />
        </Col>
        <Col md={6} lg={3}>
          <Card1
            src="images/courses/app.jpg"
            title="App Development"
            content="Join an app development course to learn how to create mobile applications for iOS and Android platforms."
            id="app-dev"
          />
        </Col>
        <Col md={6} lg={3}>
          <Card1
            src="images/courses/cyber.jpg"
            title="Cyber security"
            content="Enroll in a cybersecurity course to gain expertise in protecting digital assets, identifying vulnerabilities, and securing networks and systems."
            id="cyber"
          />
        </Col>
        <Col md={6} lg={3}>
          <Card1
            src="images/courses/Data.png"
            title="Data Analytics"
            content="Take a data analytics course to learn how to extract insights from data, perform statistical analysis, and make data-driven decisions."
            id="data"
          />
        </Col>
      </Row>

      <h3>Non-Technical Courses</h3>
      <Row className="row1">
        <Col sm={12} md={6} lg={3}>
          <Card1
            src="images/courses/1.jpg"
            title="Business and Management"
            content="Begin with Business Essentials, covering fundamental concepts of marketing and communication. "
          />
        </Col>
        <Col sm={12} md={6} lg={3}>
          <Card1
            src="images/courses/2.jpg"
            title="Arts and Creativity"
            content="Progress to Art History Unleashed, unraveling the evolution of art and its cultural impact. Conclude with Film & Storytelling Essentials, mastering the art of visual narrative."
          />
        </Col>
        <Col sm={12} md={6} lg={3}>
          <Card1
            src="images/courses/3.jpg"
            title="Leadership and Management"
            content="Advance to Strategic Management, honing skills in decision-making and team building. Conclude with Emotional Intelligence in Leadership, mastering self-awareness.
            "
          />
        </Col>
        <Col sm={12} md={6} lg={3}>
          <Card1
            src="images/courses/4.jpg"
            title="Communication Skills"
            content="Progress to Business Communication Mastery, refining skills vital for professional success. "
          />
        </Col>
      </Row>
    </Container>
  );
}

export default Container1;
