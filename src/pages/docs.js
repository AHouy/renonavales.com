import * as React from "react";
import { graphql } from "gatsby";

import Layout from "../components/layout";
import SEO from "../components/seo";

const Docs = ({ data }) => {
  const { frontmatter, html } = data.allMarkdownRemark.nodes[0];

  return (
    <Layout title={frontmatter.title}>
      <SEO title={frontmatter.title} />
      {frontmatter.documents.map((document, i) => {
        const src = document.url || document.file;
        return <object data={src} width="100%" height="100vh">
          <embed src={src} width="100%" height="100vh" />
          <p>
            This browser does not support PDFs. Please download the PDF to view
            it: <a href={src}>View the PDF</a>.
          </p>
        </object>;
      })}
    </Layout>
  );
};

export default Docs;

export const pageQuery = graphql`
  query {
    allMarkdownRemark(filter: { fileAbsolutePath: { regex: "/(documents.md)/" } }) {
      nodes {
        id
        html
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
