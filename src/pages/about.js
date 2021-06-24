import * as React from "react";
import { graphql } from "gatsby";

import Layout from "../components/layout";

const About = ({ data }) => {
  const { title } = data.site.siteMetadata;
  const { html } = data.allMarkdownRemark.nodes[0];

  return (
    <Layout title={"About"}>
      <h1 className="mb-5" style={{ fontSize: "80px" }}>
        <span role="img" aria-label="alien">
          👾
        </span>
      </h1>
      <h1 className="w-100 glow">{title}</h1>
      <p className="mb-5">Save the world!</p>
      <div dangerouslySetInnerHTML={{ __html: html }} />
    </Layout>
  );
};

export default About;

export const pageQuery = graphql`
  query {
    site {
      siteMetadata {
        title
      }
    }
    allMarkdownRemark(filter: { fileAbsolutePath: { regex: "/(about.md)/" } }) {
      nodes {
        id
        html
        frontmatter {
          title
        }
      }
    }
  }
`;
