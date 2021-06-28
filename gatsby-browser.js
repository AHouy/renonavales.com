import React from "react"
import { Container } from "react-bootstrap"

import Footer from "./src/components/footer.js"
import Player from "./src/components/player.js"
import Marquee from "./src/components/marquee.js"

// import "bootstrap/dist/css/bootstrap.min.css";
import "@forevolve/bootstrap-dark/dist/css/bootstrap-dark.min.css"
import "./src/styles/global.css"

const handleTransition = () => {
  let content = document.getElementById("wrapper")
  if (content) {
    content.classList.remove("animate_content")
  }
}

export const onInitialClientRender = () => {
  let loader = document.getElementById("___loader")
  loader.classList.add("animate_content")
  loader.style.display = "flex"
}

export const onClientEntry = handleTransition

export const onPreRouteUpdate = handleTransition

export const onRouteUpdateDelayed = handleTransition

export const onRouteUpdate = () => {
  setTimeout(() => {
    let loader = document.getElementById("___loader")
    loader.classList.remove("animate_content")
    loader.style.display = "none"
  }, 1000)

  let content = document.getElementById("wrapper")
  if (content) {
    content.classList.add("animate_content")
  }
}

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
