import React from "react"

import Marquee from "./src/components/marquee.js"

export const wrapPageElement = ({ element, props }) => {
  // props provide same data to Layout as Page element will get
  // including location, data, etc - you don't need to pass it
  return (
    <>
      <div id="wrapper">{element}</div>
      <Marquee />
    </>
  )
}
