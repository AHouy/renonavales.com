import * as React from "react";
import { graphql } from "gatsby";

import Layout from "../components/layout";
import SEO from "../components/seo";

const Docs = ({ data }) => {
  const { frontmatter, html } = data.allMarkdownRemark.nodes[0];

  return (
    <Layout title={frontmatter.title}>
      <SEO title={frontmatter.title} />
      {frontmatter.documents.map((document, i) => (
        <iframe src={document.url || document.file} style={{ width:"100%", height: "75vh" }} />
      ))}
    </Layout>
  );
};

export default Docs;

export const pageQuery = graphql`
  query {
    allMarkdownRemark(filter: { fileAbsolutePath: { regex: "/(documents.md)/" } }) {
      nodes {
        id
        frontmatter {
          title
          documents {
            title
            description
            url
            file
          }
        }
      }
    }
  }
`;
