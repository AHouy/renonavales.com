import * as React from "react"
import { graphql } from "gatsby"
import { Document, Page } from "react-pdf/dist/esm/entry.webpack"

import Layout from "../components/layout"
import Seo from "../components/seo"

import * as styles from "../components/magazine.module.css"

// Hook
function useKeyPress(targetKey) {
  // State for keeping track of whether key is pressed
  const [keyPressed, setKeyPressed] = React.useState(false)
  // If pressed key is our target key then set to true
  function downHandler({ key }) {
    if (key === targetKey) {
      setKeyPressed(true)
    }
  }
  // If released key is our target key then set to false
  const upHandler = ({ key }) => {
    if (key === targetKey) {
      setKeyPressed(false)
    }
  }
  // Add event listeners
  React.useEffect(() => {
    window.addEventListener("keydown", downHandler)
    window.addEventListener("keyup", upHandler)
    // Remove event listeners on cleanup
    return () => {
      window.removeEventListener("keydown", downHandler)
      window.removeEventListener("keyup", upHandler)
    }
  }, []) // Empty array ensures that effect is only run on mount and unmount
  return keyPressed
}

function Magazine({ i, title, file, numPages, setNumPages, offset }) {
  const [pageNumber, setPageNumber] = React.useState(1)
  const leftPress = useKeyPress("ArrowLeft")
  const rightPress = useKeyPress("ArrowRight")

  function onDocumentLoadSuccess({ numPages }) {
    setNumPages(i, numPages)
  }

  const handlePrevPage = () =>
    setPageNumber((pageNumber) => (pageNumber !== 0 ? pageNumber - 1 : 0))
  const handleNextPage = () =>
    setPageNumber((pageNumber) =>
      pageNumber !== numPages ? pageNumber + 1 : numPages
    )

  React.useEffect(() => {
    if (leftPress)
      setPageNumber((pageNumber) => (pageNumber !== 0 ? pageNumber - 1 : 0))
    else if (rightPress)
      setPageNumber((pageNumber) =>
        pageNumber !== numPages ? pageNumber + 1 : numPages
      )
  }, [leftPress, rightPress])

  const pageControls = (
    <div className={`my-3 ${styles.controls}`}>
      <button
        disabled={pageNumber === 1}
        type="button"
        onClick={handlePrevPage}
      >
        ‹
      </button>
      <span>
        {pageNumber + offset} of {numPages + offset}
      </span>
      <button
        disabled={pageNumber === numPages}
        type="button"
        onClick={handleNextPage}
      >
        ›
      </button>
    </div>
  )

  return (
    <>
      <h3>{title}</h3>

      <Document file={file} onLoadSuccess={onDocumentLoadSuccess}>
        {pageControls}
        <Page pageNumber={pageNumber} renderTextLayer={false} scale={1.5} />
        {pageControls}
      </Document>
    </>
  )
}

const MagazineDocument = ({ title, file, documents }) => {
  const [numPages, setNumPages] = React.useState(
    documents.reduce((a, x, i) => ({ ...a, [i]: 0 }), {})
  )

  const childrenSetNumPages = (i, numPages) =>
    setNumPages((oldNumPages) => ({ ...oldNumPages, [i]: numPages }))

  return (
    <section className="position-relative mb-3">
      <h2>{title}</h2>
      <a href={file} download>
        Download
      </a>
      {documents?.length &&
        documents.map((document, i) => {
          let offset = 0
          for (let j = 0; j < i; j++) offset += numPages[j]

          return (
            <Magazine
              key={i}
              i={i}
              {...document}
              numPages={numPages[i]}
              setNumPages={childrenSetNumPages}
              offset={offset}
            />
          )
        })}
    </section>
  )
}

const MagazinePage = ({ data }) => {
  const [isClient, setIsClient] = React.useState(false)
  const { collections, title } = data.allMarkdownRemark.nodes[0].frontmatter

  React.useEffect(() => {
    setIsClient(true)
  }, [])

  return (
    <Layout title={title}>
      <Seo title={title} />
      {collections.map(
        (collection, i) =>
          isClient && <MagazineDocument key={i} {...collection} />
      )}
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
            file
            documents {
              title
              file
            }
          }
        }
      }
    }
  }
`
