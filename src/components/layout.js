import * as React from "react";
import { Link } from "gatsby";
import { Container } from "react-bootstrap";

import { container, content, frame } from "./layout.module.css";
import Marquee from "../components/marquee";
import Socials from "../components/socials";
import Player from "./player";

const Layout = ({ children, home, displayPlayer = true }) => {
  let containerClassName = content + " text-center";

  return (
    <>
      <div className={frame} />
      <div className={container}>
        {/* <div style={{ position: "relative" }}> */}
        {displayPlayer ? (
          <header>
            <Player />
          </header>
        ) : null}
        <main role="main">
          <Container className={containerClassName}>
            {home ? null : (
              <>
                <Link to="/home/">BACK</Link>
                <br />
              </>
            )}
            {children}
            {home ? null : (
              <>
                <br />
                <Link to="/home/">BACK</Link>
              </>
            )}
            <footer className="footer text-center mt-3">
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
