import * as React from "react";
import { graphql } from "gatsby";

import Layout from "../components/layout";
import Seo from "../components/seo";
import Hero from "../components/hero";

const About = ({ data }) => {
  const { frontmatter, html } = data.allMarkdownRemark.nodes[0];

  return (
    <Layout title={frontmatter.title}>
      <Seo title={frontmatter.title} />
      <Hero />
      <div className="position-relative-zindex" dangerouslySetInnerHTML={{ __html: html }} />
    </Layout>
  );
};

export default About;

export const pageQuery = graphql`
  query {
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
