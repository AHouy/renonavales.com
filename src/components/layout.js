import * as React from "react";
import { Link } from "gatsby";
import { Container } from "react-bootstrap";

import { container, frame } from "./layout.module.css";
import Marquee from "../components/marquee";

const Layout = ({ children, home }) => {
  let containerClassName = "text-center";
  if (home) containerClassName += " h-100";

  return (
    <div className={frame}>
      <main className={container}>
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
        </Container>
      </main>
      <Marquee />
    </div>
  );
};

export default Layout;
