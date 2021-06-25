import React from "react";

import Marquee from "./src/components/marquee.js";

// import "bootstrap/dist/css/bootstrap.min.css";
import "@forevolve/bootstrap-dark/dist/css/bootstrap-dark.min.css";
import "./src/styles/global.css";

export const onInitialClientRender = () => {
  document.getElementById("___loader").style.display = "none";
};

export const wrapPageElement = ({ element, props }) => {
  // props provide same data to Layout as Page element will get
  // including location, data, etc - you don't need to pass it
  return (
    <>
      {element}
      <Marquee />
    </>
  );
};
