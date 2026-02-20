import products from "../data/products";
import { Card, Button, Row, Col, Container } from "react-bootstrap";

function Products({ cartItems, setCartItems }) {

  const addToCart = (product) => {
    setCartItems([...cartItems, product]);
  };

  return (
    <Container className="mt-4">
      <Row>
        {products.map((product) => (
          <Col md={4} key={product.id}>
            <Card className="mb-3">
              <Card.Img variant="top" src={product.image} />
              <Card.Body>
                <Card.Title>{product.title}</Card.Title>
                <Card.Text>Rs {product.price}</Card.Text>

                <Button 
                  variant="dark"
                  onClick={() => addToCart(product)}
                >
                  Add to Cart
                </Button>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
}

export default Products;
