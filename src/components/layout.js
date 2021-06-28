import * as React from "react"
import PropTypes from "prop-types"
import { Link } from "gatsby"
import { Col, Container, Row } from "react-bootstrap"

import { container } from "./layout.module.css"
import Footer from "../components/footer"
import Player from "./player"

const Layout = ({ children, location, title }) => {
  const ref = React.useRef()
  let displayBack = true,
    displayPlayer = true
  if (location)
    if (location.pathname === "/") {
      displayPlayer = false
      displayBack = false
    } else if (location.pathname === "/home/") {
      displayBack = false
    }

  React.useEffect(() => {
    ref.current.classList.add("animate_content")
  }, [ref])

  return (
    <div id="layout-wrapper" ref={ref}>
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
          <div>
            <Link to="/home/" className="position-relative-zindex nav-a">
              BACK
            </Link>
          </div>
        ) : null}
        <main role="main" className="my-auto">
          <Container>
            <h1 className="position-relative-zindex">{title}</h1>
            {children}
          </Container>
        </main>
        {displayBack ? (
          <div>
            <Link to="/home/" className="position-relative-zindex nav-a">
              BACK
            </Link>
          </div>
        ) : null}
        <Footer />
      </div>
    </div>
  )
}

Layout.propTypes = {
  children: PropTypes.node.isRequired,
}

export default Layout
