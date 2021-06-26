import React from "react"

import Marquee from "./src/components/marquee.js"

// import "bootstrap/dist/css/bootstrap.min.css";
import "@forevolve/bootstrap-dark/dist/css/bootstrap-dark.min.css"
import "./src/styles/global.css"

const handleTransition = () => {
  let content = document.getElementById("gatsby-focus-wrapper")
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

  let content = document.getElementById("gatsby-focus-wrapper")
  if (content) {
    content.classList.add("animate_content")
  }
}

export const wrapPageElement = ({ element, props }) => {
  // props provide same data to Layout as Page element will get
  // including location, data, etc - you don't need to pass it
  return (
    <>
      {element}
      <Marquee />
    </>
  )
}
