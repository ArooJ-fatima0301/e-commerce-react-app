import React from "react";
import { Container, Row, Col, Table, Button, Form, Card } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

function Cart({ cartItems = [], setCartItems }) {

  const navigate = useNavigate();
const [localCart, setLocalCart] = React.useState(cartItems);
  // Quantity Change Handler
const handleQuantityChange = (index, value) => {
  const updatedCart = [...localCart];
  updatedCart[index].quantity = Number(value) || 1;
  setLocalCart(updatedCart);
};

  // Subtotal Calculation
 const subtotal = localCart.reduce((total, item) => {
  const price = Number(item.price) || 0;
  const qty = Number(item.quantity) || 0;
  return total + price * qty;
}, 0);

  return (
    <Container className="mt-4 mb-5">

      <p style={{ fontSize: "14px", color: "#777" }}>
        Home / Cart
      </p>

      <Table bordered hover className="align-middle text-center">
        <thead style={{ backgroundColor: "#f8f8f8" }}>
          <tr>
            <th className="text-start">Product</th>
            <th>Price</th>
            <th>Quantity</th>
            <th>Subtotal</th>
          </tr>
        </thead>

        <tbody>
          {cartItems.length === 0 ? (
            <tr>
              <td colSpan="4">No products in cart</td>
            </tr>
          ) : (
            cartItems.map((item, index) => (
              <tr key={index}>
                <td className="text-start">{item.name}</td>

                <td>${item.price}</td>

                <td>
                 <Form.Control
  type="number"
  min={1}
  value={item.quantity || 1}
  onChange={(e) =>
    handleQuantityChange(index, e.target.value)
  }
  style={{ width: "70px", margin: "auto" }}
/>
                </td>

                <td>${item.price * item.quantity}</td>
              </tr>
            ))
          )}
        </tbody>
      </Table>

      <div className="d-flex justify-content-between mb-4">
        <Button variant="outline-dark" onClick={() => navigate("/")}>
          Return To Shop
        </Button>
{/* 
       <Button
  variant="outline-dark"
  onClick={() => setCartItems(localCart)}
>
  Update Cart
</Button> */}
      </div>

      <Row className="mt-4">
        <Col md={6}></Col>

        <Col md={6}>
          <Card className="p-4">
            <h6 className="mb-3">Cart Total</h6>

            <div className="d-flex justify-content-between border-bottom pb-2 mb-2">
              <span>Subtotal:</span>
              <span>${subtotal}</span>
            </div>

            <div className="d-flex justify-content-between border-bottom pb-2 mb-2">
              <span>Shipping:</span>
              <span>Free</span>
            </div>

            <div className="d-flex justify-content-between fw-bold mb-3">
              <span>Total:</span>
              <span>${subtotal}</span>
            </div>
<Button
  style={{
    backgroundColor: "#db4444",
    border: "none",
    width: "100%",
  }}
  onClick={() => navigate("/checkout")}
>
  Process to checkout
</Button>
            
          </Card>
        </Col>
      </Row>

    </Container>
  );
}

export default Cart;