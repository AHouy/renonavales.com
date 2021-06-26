import * as React from "react";
import { useStaticQuery, graphql } from "gatsby";

import { caret, hero } from "./hero.module.css";

const Hero = () => {
  const { site } = useStaticQuery(
    graphql`
      query SiteMetadata {
        site {
          siteMetadata {
            title
          }
        }
      }
    `
  );
  const { title } = site.siteMetadata;

  return (
    <div className={hero}>
      <div className={caret} />
      <h1 className="mb-4" style={{ fontSize: "75px" }}>
        <span role="img" aria-label="alien">
          👾
        </span>
      </h1>
      <h1 className="glow">{title}</h1>
      <p className="mb-5">No effort, no return.</p>
    </div>
  );
};

export default Hero;
