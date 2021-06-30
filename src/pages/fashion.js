import * as React from "react"
import { graphql } from "gatsby"
import { Card, CardColumns } from "react-bootstrap"

import Layout from "../components/layout"
import Seo from "../components/seo"

const FashionPage = ({ data }) => {
  const { collections, title } = data.allMarkdownRemark.nodes[0].frontmatter

  return (
    <Layout title={title}>
      <Seo title={title} />
      {collections.map((collection, i) => (
        <section key={i}>
          <h2>{collection.title}</h2>
          <div dangerouslySetInnerHTML={{ __html: collection.body }} />
          <CardColumns>
            {collection.images.map((image, j) => {
              console.log(image)
              return (
                <Card key={`${collection.title}-${j}`}>
                  <Card.Img variant="top" src={image} />
                </Card>
              )
            })}
          </CardColumns>
        </section>
      ))}
    </Layout>
  )
}

export default FashionPage

export const pageQuery = graphql`
  query {
    allMarkdownRemark(
      filter: { fileAbsolutePath: { regex: "/(fashion.md)/" } }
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
