import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";

function Card1({ src, title, content }) {
  return (
    <Card style={{ width: "100%" }}>
      <Card.Img variant="top" src={src} className="card-image" />
      <Card.Body>
        <div className="center">
          <Card.Title>{title}</Card.Title>
          <Card.Text>{content}</Card.Text>
          <Button className="dark">Learn More</Button>
        </div>
      </Card.Body>
    </Card>
  );
}

export default Card1;
