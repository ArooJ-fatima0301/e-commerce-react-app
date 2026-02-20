import { Container, Row, Col, Card, Button } from "react-bootstrap";
import { Link } from "react-router-dom";
import banner from "../assets/home/banner.png";
import keyboard from "../assets/home/keyboard.png";
import dragon from "../assets/home/dragon.png";
import game from "../assets/home/game.png";
import chair from "../assets/home/chair.png";
import shirt from "../assets/home/shirt.png";
import bag from "../assets/home/bag.png";
import speaker from "../assets/home/speaker.png";
import bookshelf from "../assets/home/bookshelf.png";
import music from "../assets/home/music.png";
import dog from "../assets/home/dog.png";
import camera from "../assets/home/camera.png";
import laptop from "../assets/home/laptop.png";
import makeup from "../assets/home/makeup.png";
import car from "../assets/home/car.png";
import shoes from "../assets/home/shoes.png";
import playstation from "../assets/home/playstation.png";
import women from "../assets/home/women.png";

function Home({ cartItems, setCartItems }) {
  const flashProducts = [
    { id: 1, name: "Wired Keyboard", price: 120, image: keyboard },
    { id: 2, name: "LCD Gaming Monitor", price: 80, image: dragon },
    { id: 3, name: "Gamepad", price: 150, image: game },
    { id: 4, name: "Comfort Chair", price: 99, image: chair },
  ];

  const bestSellingProducts = [
    { id: 1, name: "The North Coat", price: 99, image: shirt },
    { id: 2, name: "Gucci Duffle Bag", price: 850, image: bag },
    { id: 3, name: "Liquid CPU Cooler", price: 500, image: speaker },
    { id: 4, name: "Small Bookshelf", price: 120, image: bookshelf },
  ];

  const exploreProducts = [
    { id: 1, name: "Breed Dry Dog Food", price: 699, image: dog },
    { id: 2, name: "DSLR Camera", price: 450, image: camera },
    { id: 3, name: "Gaming Laptop", price: 120, image: laptop },
    { id: 4, name: "Curology Product Set", price: 200, image: makeup },
    { id: 5, name: "Kids Electric Car", price: 80, image: car },
    { id: 6, name: "Jr. Zoom Soccer Cleats ", price: 60, image: shoes },
  ];

  return (
    <>
      {/* HERO */}
      <Container className="mt-4 mb-5">
        <Row className="align-items-center bg-dark text-white p-5 rounded g-4">
          <Col md={6}>
            <h2 className="mb-3">Up to 10% off Voucher</h2>
            <p className="mb-4">Enjoy amazing deals on electronics</p>
            <Link to="/products">
            <Button variant="light">Shop Now</Button>
            </Link>
          </Col>
          <Col md={6} className="text-center">
            <img src={banner} alt="banner" className="img-fluid" />
          </Col>
        </Row>
      </Container>

      {/* FLASH SALES */}
      <Container className="mb-5">
        <h4 className="mb-4">Flash Sales</h4>
        <Row className="g-4">
          {flashProducts.map((product) => (
            <Col md={3} key={product.id}>
              <Card className="h-100 shadow-sm text-center">
                <Card.Img src={product.image} className="p-3" />
                <Card.Body>
                  <Card.Title>{product.name}</Card.Title>
                  <Card.Text>{product.price}</Card.Text>
                  <Link to="/products">
                    <Button variant="dark" size="sm">View</Button>
                  </Link>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>

      {/* CATEGORY */}
      <Container className="mb-5">
        <h4 className="mb-4">Browse By Category</h4>
        <Row className="g-4">
          {["Phones", "Computers", "Watch", "Camera"].map((cat, index) => (
            <Col md={3} key={index}>
              <Card className="text-center p-4 shadow-sm h-100">
                <Card.Title>{cat}</Card.Title>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>

      {/* BEST SELLING */}
      <Container className="mb-5">
        <h4 className="mb-4">Best Selling Products</h4>
        <Row className="g-4">
          {bestSellingProducts.map((product) => (
            <Col md={3} key={product.id}>
              <Card className="h-100 shadow-sm text-center">
                <Card.Img src={product.image} className="p-3" />
                <Card.Body>
                  <Card.Title>{product.name}</Card.Title>
                  <Card.Text>{product.price}</Card.Text>
               <Button
  variant="dark"
  size="sm"
  onClick={() =>
    setCartItems((prev) => [
      ...prev,
      {
        id: product.id,
        name: product.name,
        price: product.price,   // IMPORTANT
        quantity: 1
      }
    ])
  }
>
  Add to Cart
</Button>

                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>

      {/* BIG BANNER */}
      <Container className="mb-5">
        <Row className="bg-black text-white p-5 rounded align-items-center g-4">
          <Col md={6}>
            <h3 className="mb-3">Enhance Your Music Experience</h3>
            <Button variant="success">Buy Now</Button>
          </Col>
          <Col md={6} className="text-center">
            <img src={music} alt="music" className="img-fluid" />
          </Col>
        </Row>
      </Container>

      {/* EXPLORE */}
      <Container className="mb-5">
        <h4 className="mb-4">Explore Our Products</h4>
        <Row className="g-4">
          {exploreProducts.map((product) => (
            <Col md={2} key={product.id}>
              <Card className="h-100 shadow-sm text-center">
                <Card.Img src={product.image} className="p-3" />
                <Card.Body>
                  <Card.Title style={{ fontSize: "14px" }}>
                    {product.name}
                  </Card.Title>
                  <Card.Text>{product.price}</Card.Text>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>

      {/* NEW ARRIVAL */}
      <Container className="mb-5">
        <h4 className="mb-4">New Arrival</h4>
        <Row className="g-4">
          <Col md={6}>
            <Card className="shadow-sm h-100">
              <Card.Img src={playstation} className="p-3" />
            </Card>
          </Col>
          <Col md={6}>
            <Card className="shadow-sm h-100">
              <Card.Img src={women} className="p-3" />
            </Card>
          </Col>
        </Row>
      </Container>
    </>
  );
}

export default Home;
