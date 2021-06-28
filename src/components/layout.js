import * as React from "react"
import PropTypes from "prop-types"
import { Link } from "gatsby"
import { Col, Container, Row } from "react-bootstrap"

import { container } from "./layout.module.css"
import Footer from "../components/footer"
import Player from "./player"

const Layout = ({ children, location, title }) => {
  let displayBack = true,
    displayPlayer = true
  if (location)
    if (location.pathname === "/") {
      displayPlayer = false
      displayBack = false
    } else if (location.pathname === "/home/") {
      displayBack = false
    }

  return (
    <div className={`${container} d-flex flex-column`}>
      {displayPlayer ? (
        <div className="position-relative-zindex">
          <Container>
            <Row>
              <Col xs={12} md={5}>
                <Player />
              </Col>
            </Row>
          </Container>
        </div>
      ) : null}
      {displayBack ? (
        <nav>
          <Link to="/home/" className="position-relative-zindex nav-a">
            BACK
          </Link>
        </nav>
      ) : null}
      <main role="main" className="my-auto">
        <Container>
          <h1 className="position-relative-zindex">{title}</h1>
          {children}
        </Container>
      </main>
      {displayBack ? (
        <nav>
          <Link to="/home/" className="position-relative-zindex nav-a">
            BACK
          </Link>
        </nav>
      ) : null}
      <Footer />
    </div>
  )
}

Layout.propTypes = {
  children: PropTypes.node.isRequired,
}

export default Layout
