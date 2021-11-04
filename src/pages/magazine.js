import * as React from "react"
import { graphql } from "gatsby"
import { Modal } from "react-bootstrap"
import { Document, Page } from "react-pdf/dist/esm/entry.webpack"

import Layout from "../components/layout"
import Seo from "../components/seo"

function Magazine({ collection }) {
  const [show, setShow] = React.useState(false)
  const [numPages, setNumPages] = React.useState(null)
  const [pageNumber, setPageNumber] = React.useState(1)

  function onDocumentLoadSuccess({ numPages }) {
    setNumPages(numPages)
  }

  const handleClose = () => setShow(false)
  const handleShow = () => setShow(true)
  const handlePrevPage = () => setPageNumber(pageNumber => pageNumber - 1)
  const handleNextPage = () => setPageNumber(pageNumber => pageNumber + 1)

  return (
    <>
      <section>
        <h2>{collection.title}</h2>
        <img
          src={collection.cover_image}
          className="img-fluid"
          onClick={handleShow}
          style={{ cursor: "pointer" }}
        />
      </section>

      <Modal show={show} onHide={handleClose} fullscreen="md-down" size="lg">
        <Modal.Header closeButton>
          <Modal.Title>{collection.title}</Modal.Title>
        </Modal.Header>
        <Modal.Body className="p-0" style={{ backgroundColor: "transparent" }}>
          <a href={collection.file} download>
            Download
          </a>
          <Document
            file={collection.file}
            onLoadSuccess={onDocumentLoadSuccess}
          >
            <Page pageNumber={pageNumber} onMouseOver={() => {}} />
            <div class="page-controls">
              <button
                disabled={pageNumber === 1}
                type="button"
                onClick={handlePrevPage}
              >
                ‹
              </button>
              <span>
                {pageNumber} of {numPages}
              </span>
              <button
                disabled={pageNumber === numPages}
                type="button"
                onClick={handleNextPage}
              >
                ›
              </button>
            </div>
          </Document>
          <a href={collection.file} download>
            Download
          </a>
        </Modal.Body>
      </Modal>
    </>
  )
}

const MagazinePage = ({ data }) => {
  const { collections, title } = data.allMarkdownRemark.nodes[0].frontmatter

  return (
    <Layout title={title}>
      <Seo title={title} />
      {collections.map((collection, i) => (
        <Magazine key={i} collection={collection} />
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
            cover_image
            file
          }
        }
      }
    }
  }
`
