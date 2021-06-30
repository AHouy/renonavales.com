import * as React from "react"
import { graphql } from "gatsby"
import { Nav } from "react-bootstrap"

import Layout from "../components/layout"
import Seo from "../components/seo"

const Docs = ({ data }) => {
  const [activeKey, setActiveKey] = React.useState(0)
  const { title, categories } = data.allMarkdownRemark.nodes[0].frontmatter

  return (
    <Layout title={title}>
      <Seo title={title} />
      <Nav
        className="mb-3"
        fill
        activeKey={activeKey}
        onSelect={selectedKey => {
          setActiveKey(selectedKey)
        }}
      >
        {categories.map((category, i) => (
          <Nav.Item key={i}>
            <Nav.Link eventKey={i}>{category.title}</Nav.Link>
          </Nav.Item>
        ))}
      </Nav>
      <h3>{categories[activeKey].title}</h3>
      {categories[activeKey].documents.map((document, i) => (<>
        <div key={i} className="mb-3 embed-responsive embed-responsive-8_5by11">
          <iframe
            title={document.title}
            src={document.file}
            className="embed-responsive-item"
          />
        </div>
        <h4>{document.title}</h4>
        </>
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
          categories {
            title
            description
            documents {
              title
              description
              file
            }
          }
        }
      }
    }
  }
`
