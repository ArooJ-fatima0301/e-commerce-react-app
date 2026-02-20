import React from "react";
import { Container, Row, Col, Card } from "react-bootstrap";

function AdminDashboard() {
  return (
    <Container className="mt-5">
      <h3 className="mb-4">Admin Dashboard</h3>

      <Row className="mb-4">
        <Col md={4}>
          <Card className="p-4 text-center shadow-sm">
            <h5>Total Products</h5>
            <h2>120</h2>
          </Card>
        </Col>

        <Col md={4}>
          <Card className="p-4 text-center shadow-sm">
            <h5>Total Orders</h5>
            <h2>45</h2>
          </Card>
        </Col>

        <Col md={4}>
          <Card className="p-4 text-center shadow-sm">
            <h5>Total Users</h5>
            <h2>30</h2>
          </Card>
        </Col>
      </Row>

      <Row>
        <Col md={6}>
          <Card className="p-4 shadow-sm">
            <h5>Recent Orders</h5>
            <ul className="mt-3">
              <li>Order #1012</li>
              <li>Order #1011</li>
              <li>Order #1010</li>
            </ul>
          </Card>
        </Col>

        <Col md={6}>
          <Card className="p-4 shadow-sm">
            <h5>Top Products</h5>
            <ul className="mt-3">
              <li>Smart Watch</li>
              <li>Gaming Mouse</li>
              <li>Headphones</li>
            </ul>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}

export default AdminDashboard;