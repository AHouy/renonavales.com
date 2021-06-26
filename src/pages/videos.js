import * as React from "react"
import { graphql } from "gatsby"

import Layout from "../components/layout"
import Seo from "../components/seo"

const Videos = ({ data }) => {
  const videos = data.allMarkdownRemark.nodes[0].frontmatter.videos

  return (
    <Layout title={"Videos"}>
      <Seo title={"Videos"} />
      {videos.map((video, i) => {
        let embedBody
        if (video.url) {
          if (video.url.includes("youtu"))
            embedBody = (
              <iframe
                className="embed-responsive-item"
                src={video.url}
                title="YouTube video player"
                // frameborder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            )
        } else if (video.file)
          embedBody = (
            <video
              className="embed-responsive-item"
              src={video.file}
              controls
            >
              <track kind="captions" />
            </video>
          )
        return (
          <div key={i}>
            <div className="embed-responsive embed-responsive-16by9 mb-1">
              {embedBody}
            </div>
            <h3>{video.title}</h3>
            <p>{video.description}</p>
          </div>
        )
      })}
    </Layout>
  )
}

export default Videos

export const pageQuery = graphql`
  query {
    allMarkdownRemark(
      filter: { fileAbsolutePath: { regex: "/(videos.md)/" } }
    ) {
      nodes {
        id
        frontmatter {
          videos {
            title
            description
            url
            file
          }
        }
      }
    }
  }
`
