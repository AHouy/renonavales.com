import React from "react"
import { Container } from "react-bootstrap"

import Footer from "./src/components/footer.js"
import Marquee from "./src/components/marquee.js"
import Player from "./src/components/player.js"

export const wrapPageElement = ({ element, props }) => {
    // props provide same data to Layout as Page element will get
    // including location, data, etc - you don't need to pass it
    return (
      <>
        <div id="wrapper">
          <div id="container">
            <Container className="d-flex flex-column" style={{ flexGrow: 1 }}>
              <Player />
              {element}
              <Footer />
            </Container>
          </div>
        </div>
        <Marquee />
      </>
    )
  }
