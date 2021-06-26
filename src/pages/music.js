import * as React from "react"
import { graphql } from "gatsby"
import { Col, Row } from "react-bootstrap"

import Layout from "../components/layout"
import Seo from "../components/seo"

const AlbumRow = ({ embeds }) => {
  const col = 12 / embeds.length

  return (
    <Row className="mb-3">
      {embeds.map((embed, i) => {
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
            key={i}
            className="mb-3"
            xs={12}
            md={col}
            dangerouslySetInnerHTML={{ __html: embed }}
          />
        )
      })}
    </Row>
  )
}

const Music = ({ data }) => {
  const albums = data.allMarkdownRemark.nodes[0].frontmatter.albums

  return (
    <Layout title={"Music"}>
      <Seo title={"Music"} />
      {albums.map((album, i) => (
        <AlbumRow key={i} {...album} />
      ))}
    </Layout>
  )
}

export default Music

export const pageQuery = graphql`
  query {
    allMarkdownRemark(filter: { fileAbsolutePath: { regex: "/(music.md)/" } }) {
      nodes {
        id
        frontmatter {
          albums {
            title
            description
            embeds
          }
        }
      }
    }
  }
`
