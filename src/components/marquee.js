import * as React from "react";
import { graphql, useStaticQuery } from "gatsby";

import { marquee, marquee2 } from "./marquee.module.css";

const Marquee = () => {
  const data = useStaticQuery(graphql`
    query {
      allMarkdownRemark(
        filter: { fileAbsolutePath: { regex: "/content/marquee.md/" } }
      ) {
        nodes {
          id
          frontmatter {
            text
          }
        }
      }
    }
  `);

  const text = data ? data.allMarkdownRemark.nodes[0].frontmatter.text : "";

  return (
    <>
      <p className={marquee}>
        <span>{text}</span>
      </p>
      <p className={marquee + " " + marquee2}>
        <span>{text}</span>
      </p>
    </>
  );
};

export default Marquee;
