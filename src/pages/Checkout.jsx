import React from "react";
import { Container, Row, Col, Form, Button, Card } from "react-bootstrap";

function Checkout() {
  return (
    <Container className="mt-5 mb-5">
      <h3 className="mb-4">Checkout</h3>

      <Row>
        {/* Billing Details */}
        <Col md={7}>
          <Card className="p-4 mb-4">
            <h5 className="mb-3">Billing Details</h5>

            <Form>
              <Form.Control className="mb-3" placeholder="Full Name" />
              <Form.Control className="mb-3" placeholder="Email Address" />
              <Form.Control className="mb-3" placeholder="Phone Number" />
              <Form.Control className="mb-3" placeholder="Address" />
              <Form.Control className="mb-3" placeholder="City" />
              <Form.Control className="mb-3" placeholder="Postal Code" />
            </Form>
          </Card>
        </Col>

        {/* Order Summary */}
        <Col md={5}>
          <Card className="p-4">
            <h5 className="mb-3">Order Summary</h5>

            <div className="d-flex justify-content-between mb-2">
              <span>Subtotal</span>
              <span>$---</span>
            </div>

            <div className="d-flex justify-content-between mb-2">
              <span>Shipping</span>
              <span>Free</span>
            </div>

            <hr />

            <div className="d-flex justify-content-between fw-bold mb-3">
              <span>Total</span>
              <span>$---</span>
            </div>

            <Button
              style={{
                backgroundColor: "#db4444",
                border: "none",
                width: "100%",
              }}
            >
              Place Order
            </Button>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}

export default Checkout;