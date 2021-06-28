import * as React from "react"
import PropTypes from "prop-types"
import { Link } from "gatsby"
import { Container } from "react-bootstrap"

const Layout = ({ children, location, title }) => {
  let displayBack = true
  if (
    location &&
    (location.pathname === "/home/" || location.pathname === "/")
  ) {
    displayBack = false
  }

  return (
    <div className="d-flex flex-column" style={{ flexGrow: 1 }}>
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
    </div>
  )
}

Layout.propTypes = {
  children: PropTypes.node.isRequired,
}

export default Layout
