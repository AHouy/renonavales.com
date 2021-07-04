import * as React from "react"
import PropTypes from "prop-types"
import { graphql, Link } from "gatsby"
import { Nav } from "react-bootstrap"

import Layout from "../components/layout"
import Seo from "../components/seo"
import Content, { HTMLContent } from "../components/content"

export const DocumentsPageTemplate = ({
  title,
  content,
  contentComponent,
  categories,
  pageContext,
}) => {
  const PageContent = contentComponent || Content

  // Get the current category
  let currentIndex = 0
  for (let i = 0; i < categories.length; i++)
    if (categories[i].fields.slug === pageContext.slug) {
      currentIndex = i
      break
    }
  const [activeKey, setActiveKey] = React.useState(currentIndex)
  const activeCategory = categories[activeKey].frontmatter

  return (
    <>
      <Seo title={
          pageContext.slug === "/docs/"
            ? title
            : categories[activeKey].frontmatter.title + " | Documents"
        } />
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
            <Nav.Link eventKey={i} as={Link} to={category.fields.slug}>
              {category.frontmatter.title}
            </Nav.Link>
          </Nav.Item>
        ))}
      </Nav>
      <h3>{activeCategory.title}</h3>
      {activeCategory.documents.map((document, i) => (
        <>
          <div
            key={i}
            className="mb-3 embed-responsive embed-responsive-8_5by11"
          >
            <iframe
              title={document.title}
              src={document.file}
              className="embed-responsive-item"
              loading="lazy"
            />
          </div>
          <h4>{document.title}</h4>
        </>
      ))}
    </>
  )
}

DocumentsPageTemplate.propTypes = {
  title: PropTypes.string.isRequired,
  content: PropTypes.string,
  contentComponent: PropTypes.func,
}

const DocumentsPage = ({ data, pageContext }) => {
  const { frontmatter } = data.markdownRemark

  return (
    <Layout title={"Documents"}>
      <DocumentsPageTemplate
        categories={data.allMarkdownRemark.nodes}
        pageContext={pageContext}
        {...frontmatter}
      />
    </Layout>
  )
}

DocumentsPage.propTypes = {
  data: PropTypes.object.isRequired,
}

export default DocumentsPage

export const pageQuery = graphql`
  query {
    markdownRemark(
      fileAbsolutePath: { regex: "/(docs)/" }
      fields: { slug: { eq: "/docs/" } }
    ) {
      id
      frontmatter {
        title
      }
    }
    allMarkdownRemark(
      filter: {
        fileAbsolutePath: { regex: "/(docs)/" }
        fields: { slug: { ne: "/docs/" } }
      }
    ) {
      nodes {
        id
        frontmatter {
          title
          description
          documents {
            title
            description
            file
          }
        }
        fields {
          slug
        }
      }
    }
  }
`
