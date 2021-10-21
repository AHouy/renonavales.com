import * as React from "react"
import { graphql } from "gatsby"
import { Card, CardColumns } from "react-bootstrap"

import Layout from "../components/layout"
import Seo from "../components/seo"

const MagazinePage = ({ data }) => {
  const { collections, title } = data.allMarkdownRemark.nodes[0].frontmatter

  return (
    <Layout title={title}>
      <Seo title={title} />
      {collections.map((collection, i) => (
        <section key={i}>
          <h2>{collection.title}</h2>
          <div dangerouslySetInnerHTML={{ __html: collection.body }} />
          <div className="g-4 row row-cols-1 row-cols-md-3">
            {collection.images.map((image, j) => (
              <div className="col" key={`${collection.title}-${j}`}>
                <Card>
                  <Card.Img variant="top" src={image} loading="lazy" />
                </Card>
              </div>
            ))}
          </div>
        </section>
      ))}
    </Layout>
  )
}

export default MagazinePage

export const pageQuery = graphql`
  query {
    allMarkdownRemark(
      filter: { fileAbsolutePath: { regex: "/(magazine.md)/" } }
    ) {
      nodes {
        id
        html
        frontmatter {
          title
          collections {
            title
            body
            images
          }
        }
      }
    }
  }
`
