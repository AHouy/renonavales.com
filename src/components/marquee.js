import * as React from "react";

import { marquee, marquee2 } from "./marquee.module.css";

const Marquee = () => {
  const text = "Upcoming Event!";
  return (
    <div>
      <p className={marquee}>
        <span>{text}</span>
      </p>
      <p className={marquee + " " + marquee2}>
        <span>{text}</span>
      </p>
    </div>
  );
};

export default Marquee;
