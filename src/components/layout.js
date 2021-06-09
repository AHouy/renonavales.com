import * as React from "react";
import { Link } from "gatsby";
import { Container } from "react-bootstrap";

import { container, frame } from "./layout.module.css";

// import "@fontsource/press-start-2p.css"

const Layout = ({ pageTitle, children }) => {
  return (
    <div className={frame}>
      <main className={container}>
        <Container className="text-center h-100">{children}</Container>
      </main>
    </div>
  );
};

export default Layout;
