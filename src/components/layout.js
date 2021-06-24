import * as React from "react";
import { Link } from "gatsby";
import { Col, Container, Row } from "react-bootstrap";

import { container, content, frame } from "./layout.module.css";
import Marquee from "../components/marquee";
import Socials from "../components/socials";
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
  let containerClassName = content + " text-center";

  return (
    <Container style={{ height: "100vh" }}>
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
          <Container className={containerClassName}>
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
        <footer className="footer text-center mt-3">
          <Socials />
          <p className="small text-muted">© 2021 Reno Navales</p>
        </footer>
      </div>
      <Marquee />
    </Container>
  );
};

export default Layout;
