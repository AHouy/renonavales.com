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
    <>
      <div className={frame} />
      <div className={container}>
        {displayPlayer ? (
          <header>
            <Container>
              <Row>
                <Player />
                {/* <Col md={4} style={{ zIndex: -1 }} />
                <Col>
                  <span style={{ float: "right", zIndex: 1 }}>
                    <iframe
                      className="embed-responsive-item"
                      src="https://www.youtube.com/embed/9KFC6uyBqzM"
                      title="YouTube video player"
                      frameborder="0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowfullscreen
                    />
                  </span>
                </Col> */}
              </Row>
            </Container>
          </header>
        ) : null}
        <main role="main">
          <Container className={containerClassName}>
            {displayBack ? (
              <div>
                <Link to="/home/">BACK</Link>
              </div>
            ) : null}
            <h1>{title}</h1>
            {children}
            {displayBack ? (
              <div>
                <Link to="/home/">BACK</Link>
              </div>
            ) : null}
            <footer className="footer text-center my-5">
              <Socials />
              <p className="small text-muted">© 2021 Reno Navales</p>
            </footer>
          </Container>
        </main>
      </div>
      <Marquee />
    </>
  );
};

export default Layout;
