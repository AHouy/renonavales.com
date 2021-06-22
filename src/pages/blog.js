import * as React from "react";
import { graphql } from "gatsby";
import { Col, Row } from "react-bootstrap";

import { useSiteMetadata } from "../common/use-site-metadata";
import BlogPost from "../components/blogpost";
import Layout from "../components/layout";

const Blog = ({ data }) => {
  const posts = data.allMarkdownRemark.nodes;

  return (
    <Layout>
      <h1>Blog</h1>
      <Row>
        <Col>
          <p></p>
        </Col>
      </Row>
      {posts.map((post) => (
        <BlogPost key={post.id} {...post} />
      ))}
    </Layout>
  );
};

export default Blog;

export const pageQuery = graphql`
  query {
    allMarkdownRemark {
      nodes {
        id
        html
        frontmatter {
          title
          date
        }
      }
    }
  }
`;
