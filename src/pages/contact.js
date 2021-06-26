import * as React from "react";
import { graphql } from 'gatsby';

import Layout from "../components/layout";
import Seo from "../components/seo";

const Contact = ({ data }) => {
  const { frontmatter, html } = data.allMarkdownRemark.nodes[0];
  
  return (
    <Layout title={frontmatter.title}>
      <Seo title={frontmatter.title} />
      <div dangerouslySetInnerHTML={{ __html: html }} />
    </Layout>
  );
};

export default Contact;

export const pageQuery = graphql`
  query {
    allMarkdownRemark(filter: { fileAbsolutePath: { regex: "/(contact.md)/" } }) {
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
