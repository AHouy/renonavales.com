import * as React from "react";
import { graphql } from "gatsby";
import { Col, Row } from "react-bootstrap";

import Layout from "../components/layout";
import SEO from "../components/seo";

const AlbumRow = ({ embeds }) => {
  const col = 12 / embeds.length;

  return (
    <Row>
      {embeds.map((embed) => {
        // if (url.includes("soundcloud"))
        //   return fetch(`https://soundcloud.com/oembed?format=json&url=${url}`)
        //     .then((resp) => resp.json())
        //     .then((data) => (
        //       <Col
        //         xs={12}
        //         md={col}
        //         dangerouslySetInnerHTML={{ __html: data.html }}
        //       ></Col>
        //     ));
        return (
          <Col
            className="mb-3"
            xs={12}
            md={col}
            dangerouslySetInnerHTML={{ __html: embed }}
          />
        );
      })}
    </Row>
  );
};

const Music = ({ data }) => {
  const albums = data.allMarkdownRemark.nodes;

  return (
    <Layout title={"Music"}>
      <SEO title={"Music"} />
      {albums.map((album) => (
        <AlbumRow key={album.id} {...album.frontmatter} />
      ))}
    </Layout>
  );
};

export default Music;

export const pageQuery = graphql`
  query {
    allMarkdownRemark(
      filter: { fileAbsolutePath: { regex: "/(music)/" } }
      sort: { fields: [frontmatter___date], order: DESC }
    ) {
      nodes {
        id
        frontmatter {
          title
          description
          embeds
        }
      }
    }
  }
`;
