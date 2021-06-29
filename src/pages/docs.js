import * as React from "react"
import { graphql } from "gatsby"

import Layout from "../components/layout"
import Seo from "../components/seo"

const Docs = ({ data }) => {
  const { frontmatter } = data.allMarkdownRemark.nodes[0]

  return (
    <Layout title={frontmatter.title}>
      <Seo title={frontmatter.title} />
      {frontmatter.documents.map((document, i) => (
        <div key={i} className="embed-responsive embed-responsive-8_5by11">
          <iframe
            title={document.title}
            src={document.file}
            className="embed-responsive-item"
          />
        </div>
      ))}
    </Layout>
  )
}

export default Docs

export const pageQuery = graphql`
  query {
    allMarkdownRemark(
      filter: { fileAbsolutePath: { regex: "/(documents.md)/" } }
    ) {
      nodes {
        id
        frontmatter {
          title
          documents {
            title
            description
            file
          }
        }
      }
    }
  }
`
