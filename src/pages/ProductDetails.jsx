import React from "react";
import { Container, Row, Col, Button, Form, Card } from "react-bootstrap";
import { Link } from "react-router-dom";
import main from "../assets/product1/main.png";
import thumb1 from "../assets/product1/thumb1.png";
import thumb2 from "../assets/product1/thumb2.png";
import thumb3 from "../assets/product1/thumb3.png";
import thumb4 from "../assets/product1/thumb4.png";
import related1 from "../assets/home/game.png";
import related2 from "../assets/home/keyboard.png";
import related3 from "../assets/home/dragon.png";
import related4 from "../assets/home/speaker.png";

function ProductDetails() {
  return (
    <>
      <Container className="mt-4 mb-5">

        {/* Breadcrumb */}
        <p style={{ fontSize: "14px", color: "#777" }}>
          Account / Gaming / Havic HV G-92 Gamepad
        </p>

        <Row className="mt-4">

          {/* LEFT SIDE IMAGES */}
          <Col md={6}>
            <Row>
              <Col md={3}>
                <div className="d-flex flex-column gap-3">
                  <img src={thumb1} alt="" className="img-fluid border p-2" />
                  <img src={thumb2} alt="" className="img-fluid border p-2" />
                  <img src={thumb3} alt="" className="img-fluid border p-2" />
                  <img src={thumb4} alt="" className="img-fluid border p-2" />
                </div>
              </Col>

              <Col md={9}>
                <div className="border p-4 text-center">
                  <img src={main} alt="" className="img-fluid" />
                </div>
              </Col>
            </Row>
          </Col>

          {/* RIGHT SIDE DETAILS */}
          <Col md={6}>
            <h4>Havic HV G-92 Gamepad</h4>
            <p className="text-warning mb-1">★★★★☆ (150 Reviews)</p>
            <h5 className="mb-3">$192.00</h5>

            <p style={{ fontSize: "14px", color: "#555" }}>
              PlayStation 5 Controller Skin High quality vinyl with air channel
              adhesive for easy bubble free install & mess free removal.
            </p>

            <hr />

            {/* Colors */}
            <div className="mb-3">
              <strong>Colours:</strong>{" "}
              <span className="border rounded-circle d-inline-block"
                style={{ width: "20px", height: "20px", background: "red" }}></span>{" "}
              <span className="border rounded-circle d-inline-block"
                style={{ width: "20px", height: "20px", background: "black" }}></span>
            </div>

            {/* Size */}
            <div className="mb-3">
              <strong>Size:</strong>{" "}
              <Button variant="outline-dark" size="sm">XS</Button>{" "}
              <Button variant="outline-dark" size="sm">S</Button>{" "}
              <Button variant="outline-dark" size="sm">M</Button>{" "}
              <Button variant="outline-dark" size="sm">L</Button>
            </div>

            {/* Quantity */}
            <div className="d-flex align-items-center gap-3 mb-3">
              <Form.Control
                type="number"
                defaultValue={1}
                min={1}
                style={{ width: "80px" }}
              />
             <Link to="/cart">
              <Button style={{ backgroundColor: "#db4444", border: "none" }}>
                Buy Now
              </Button>
             </Link>
            </div>

            {/* Delivery Info */}
            <Card className="p-3 mb-2">
              <strong>Free Delivery</strong>
              <p style={{ fontSize: "13px" }}>
                Enter your postal code for Delivery Availability
              </p>
            </Card>

            <Card className="p-3">
              <strong>Return Delivery</strong>
              <p style={{ fontSize: "13px" }}>
                Free 30 Days Delivery Returns. Details
              </p>
            </Card>

          </Col>
        </Row>

        {/* RELATED ITEMS */}
        <div className="mt-5">
          <h5 className="mb-4">Related Item</h5>
          <Row>
            {[related1, related2, related3, related4].map((img, index) => (
              <Col md={3} key={index}>
                <Card className="shadow-sm">
                  <Card.Img src={img} className="p-3" />
                  <Card.Body>
                    <Card.Title style={{ fontSize: "14px" }}>
                      Product Name
                    </Card.Title>
                    <Card.Text>$120</Card.Text>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </div>

      </Container>
    </>
  );
}

export default ProductDetails;
