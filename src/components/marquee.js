import * as React from "react";
import { graphql, useStaticQuery } from "gatsby";

import { marquee } from "./marquee.module.css";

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

  if (data.allMarkdownRemark.nodes[0].frontmatter.text)
    return (
      <p className={marquee}>
        <span>{data.allMarkdownRemark.nodes[0].frontmatter.text}</span>
      </p>
    );
  else return null;
};

export default Marquee;
