import * as React from "react";
import { Link } from "gatsby";
import { Col, Container, Row } from "react-bootstrap";

import { container } from "./layout.module.css";
import Footer from "../components/footer";
import Player from "./player";

const Layout = ({ children, location, title }) => {
  let displayBack = true,
    displayPlayer = true;
  if (location)
    switch (location.pathname) {
      case "/":
        displayPlayer = false;
      case "/home/":
        displayBack = false;
        break;
    }

  return (
      <div className={`${container} d-flex flex-column`}>
        {displayPlayer ? (
          <div>
            <Container>
              <Row>
                <Col xs={12} md={5}>
                  <Player />
                </Col>
                <Col xs={12} md={2} style={{ zIndex: -1 }} />
                <Col xs={12} md={5}>
                  {/* <span style={{ float: "right", zIndex: 1 }}>
                    <iframe
                      className="embed-responsive-item"
                      src="https://www.youtube.com/embed/9KFC6uyBqzM"
                      title="YouTube video player"
                      frameborder="0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowfullscreen
                    />
                  </span> */}
                </Col>
              </Row>
            </Container>
          </div>
        ) : null}
        {displayBack ? (
          <div>
            <Link to="/home/" className="nav-a">
              BACK
            </Link>
          </div>
        ) : null}
        <main role="main" className="my-auto">
          <Container>
            <h1>{title}</h1>
            {children}
          </Container>
        </main>
        {displayBack ? (
          <div>
            <Link to="/home/" className="nav-a">
              BACK
            </Link>
          </div>
        ) : null}
        <Footer />
      </div>
  );
};

export default Layout;
