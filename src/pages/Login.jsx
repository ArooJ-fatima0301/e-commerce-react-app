import React, { useState } from "react";
import { Container, Row, Col, Form, Button } from "react-bootstrap";
import { useNavigate, Link } from "react-router-dom";
import signUpImage from "../assets/signUpImage.png";
function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    if (!email || !password) {
      alert("Please enter email & password");
      return;
    }

    console.log("Login:", email, password);

    // Redirect to home after login
    navigate("/");
  };

  return (
    <Container className="mt-5">
      <Row className="justify-content-center">
         <Col md={6} className="text-center">
          <img
            src={signUpImage}
            alt="Signup"
            className="img-fluid"
          />
        </Col>
        <Col md={5}>
          <h3 className="mb-4">Login</h3>

          <Form onSubmit={handleLogin}>
            <Form.Control
              className="mb-3"
              placeholder="Email"
              type="email"
              onChange={(e) => setEmail(e.target.value)}
            />

            <Form.Control
              className="mb-3"
              placeholder="Password"
              type="password"
              onChange={(e) => setPassword(e.target.value)}
            />

            <Button
              type="submit"
              style={{ backgroundColor: "#db4444", border: "none" }}
              className="w-100"
            >
              Login
            </Button>
          </Form>

          <p className="mt-3 text-center">
            <Link to="/forgot-password">Forgot Password?</Link>
          </p>
        </Col>
      </Row>
    </Container>
  );
}

export default Login;