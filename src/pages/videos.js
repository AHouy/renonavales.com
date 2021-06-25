import * as React from "react";
import { graphql } from "gatsby";

import Layout from "../components/layout";
import SEO from "../components/seo";

const Videos = ({ data }) => {
  const videos = data.allMarkdownRemark.nodes;

  return (
    <Layout title={"Videos"}>
      <SEO title={"Videos"} />
      {videos.map((video) => {
        return (
          <>
            <div className="embed-responsive embed-responsive-16by9 mb-1">
              <iframe
                className="embed-responsive-item"
                src={video.frontmatter.url}
                title="YouTube video player"
                frameborder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowfullscreen
              />
            </div>
            <h3>{video.frontmatter.title}</h3>
            <p>{video.frontmatter.description}</p>
          </>
        );
      })}
    </Layout>
  );
};

export default Videos;

export const pageQuery = graphql`
  query {
    allMarkdownRemark(
      filter: { fileAbsolutePath: { regex: "/(videos)/" } }
      sort: { fields: [frontmatter___date], order: DESC }
    ) {
      nodes {
        id
        frontmatter {
          title
          description
          date
          url
        }
      }
    }
  }
`;
