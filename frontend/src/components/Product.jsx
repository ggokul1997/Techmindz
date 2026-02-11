
import { Card, Button, Badge } from "react-bootstrap";

const Product = ({ product }) => {
  const { title, price, description, category, image } = product;

  return (
    <Card className="h-100 shadow-sm">
      <Card.Img
        variant="top"
        src={image}
        alt={title}
        style={{ height: "200px", objectFit: "contain", padding: "10px" }}
      />

      <Card.Body className="d-flex flex-column">
        <Badge bg="secondary" className="mb-2 align-self-start">
          {category}
        </Badge>

        <Card.Title className="fs-6 fw-bold">
          {title.length > 50 ? title.slice(0, 50) + "..." : title}
        </Card.Title>

        <Card.Text className="text-muted small flex-grow-1">
          {description.length > 80
            ? description.slice(0, 80) + "..."
            : description}
        </Card.Text>

        <div className="d-flex justify-content-between align-items-center mt-3">
          <h5 className="mb-0">${price}</h5>
          <Button variant="primary" size="sm">
            Add to Cart
          </Button>
        </div>
      </Card.Body>
    </Card>
  );
};

export default Product;
