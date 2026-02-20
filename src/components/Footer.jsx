import { Container, Row, Col } from "react-bootstrap";
import { Link } from "react-router-dom";
import qr from "../assets/footer/qr.png";
import googleplay from "../assets/footer/googleplay.png";
import appstore from "../assets/footer/appstore.png";

function Footer() {
  return (
    <footer className="bg-black text-white pt-5 pb-4">
      <Container>
        <Row className="gy-4">

          <Col md={3}>
            <h5 className="fw-bold mb-3">Exclusive</h5>
            <h6>Subscribe</h6>
            <p className="text-secondary mb-3">
              Get 10% off your first order
            </p>

            <div className="d-flex border rounded overflow-hidden">
              <input
                type="email"
                placeholder="Enter your email"
                className="form-control border-0"
              />
              <button className="btn btn-dark px-3">➤</button>
            </div>
          </Col>

          <Col md={3}>
            <h5 className="fw-bold mb-3">Support</h5>
            <p className="text-secondary">
              111 Bijoy sarani, Dhaka<br />
              DH 1515, Bangladesh
            </p>
            <p className="text-secondary">exclusive@gmail.com</p>
            <p className="text-secondary">+88015-88888-9999</p>
          </Col>

          <Col md={2}>
            <h5 className="fw-bold mb-3">Account</h5>
            <ul className="list-unstyled text-secondary">
              <li className="mb-2"><Link to="/login" className="text-secondary text-decoration-none">Login / Register</Link></li>
              <li className="mb-2"><Link to="/cart" className="text-secondary text-decoration-none">Cart</Link></li>
              <li><Link to="/products" className="text-secondary text-decoration-none">Shop</Link></li>
            </ul>
          </Col>

          <Col md={2}>
            <h5 className="fw-bold mb-3">Quick Link</h5>
            <ul className="list-unstyled text-secondary">
              <li className="mb-2">Privacy Policy</li>
              <li className="mb-2">Terms Of Use</li>
              <li className="mb-2">FAQ</li>
              <li>Contact</li>
            </ul>
          </Col>

          <Col md={2}>
            <h5 className="fw-bold mb-3">Download App</h5>
            <p className="text-secondary mb-3">
              Save $3 with App New User Only
            </p>

            <img src={qr} alt="QR" className="img-fluid mb-3" />

            <div className="d-flex gap-2 mb-3">
              <img src={googleplay} alt="Google Play" />
              <img src={appstore} alt="App Store" />
            </div>

            <div className="d-flex gap-3">
              <span>FB</span>
              <span>TW</span>
              <span>IG</span>
              <span>IN</span>
            </div>
          </Col>

        </Row>

        <hr className="border-secondary mt-4" />

        <p className="text-center text-secondary mb-0">
          © Copyright Rimel 2022. All right reserved
        </p>
      </Container>
    </footer>
  );
}

export default Footer;
