import { Link } from "react-router-dom";
import { Container, Nav, Navbar, Form, FormControl } from "react-bootstrap";

function MyNavbar({ cartItems = [] }) {
  return (
    <Navbar bg="white" expand="lg" className="border-bottom py-3">
      <Container>

        {/* Logo */}
        <Navbar.Brand as={Link} to="/" className="fw-bold">
          E-Commerce
        </Navbar.Brand>

        <Navbar.Toggle />

        <Navbar.Collapse>

          {/* Center Links */}
          <Nav className="mx-auto gap-4">
            <Nav.Link as={Link} to="/">Home</Nav.Link>
            <Nav.Link as={Link} to="/product/1">Products</Nav.Link>
            <Nav.Link as={Link} to="/admin">Admin</Nav.Link>
            <Nav.Link as={Link} to="/signup">Signup</Nav.Link>
          </Nav>

          {/* Right Side */}
          <div className="d-flex align-items-center gap-3">

            {/* Search */}
            <Form className="d-flex">
              <FormControl
                type="search"
                placeholder="What are you looking for?"
                className="me-2"
              />
            </Form>

            {/* Auth */}
            <Link to="/login" className="text-dark text-decoration-none">
              Login
            </Link>

            {/* Cart */}
            <Link to="/cart" className="text-dark text-decoration-none position-relative">
             Cart ({cartItems.length})
              🛒
              <span
                className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger"
              >
                {cartItems?.length}

              </span>
            </Link>

          </div>

        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default MyNavbar;
