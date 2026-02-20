import { Container, Row, Col, Form, Button } from "react-bootstrap";
import { Link } from "react-router-dom";
import signUpImage from "../assets/signUpImage.png";
import logoGoogle from "../assets/logoGoogle.png"; // left image

function Signup() {
  return (
    <Container className="my-5">
      <Row className="align-items-center">

        {/* LEFT IMAGE */}
        <Col md={6} className="text-center">
          <img
            src={signUpImage}
            alt="Signup"
            className="img-fluid"
          />
        </Col>

        {/* RIGHT FORM */}
        <Col md={6}>
          <h2 className="fw-bold mb-3">Create an account</h2>
          <p className="text-muted mb-4">
            Enter your details below
          </p>

          <Form>

            <Form.Group className="mb-3">
              <Form.Control
                type="text"
                placeholder="Name"
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Control
                type="email"
                placeholder="Email or Phone Number"
              />
            </Form.Group>

            <Form.Group className="mb-4">
              <Form.Control
                type="password"
                placeholder="Password"
              />
            </Form.Group>

            <Button
              variant="danger"
              className="w-100 mb-3"
            >
              Create Account
            </Button>

            <Button
              variant="outline-dark"
              className="w-100 mb-3 d-flex align-items-center justify-content-center gap-2"
            >
              <img
                src={logoGoogle}
                alt="Google"
                width="18"
              />
              Sign up with Google
            </Button>

            <p className="text-center text-muted">
              Already have an account?{" "}
              <Link to="/login" className="text-decoration-none">
                Log in
              </Link>
            </p>

          </Form>
        </Col>

      </Row>
    </Container>
  );
}

export default Signup;
