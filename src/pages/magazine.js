import * as React from "react"
import { graphql } from "gatsby"
import { Document, Page } from "react-pdf/dist/esm/entry.webpack"
import useIntersectionObserver from "@react-hook/intersection-observer"

import Layout from "../components/layout"
import Seo from "../components/seo"
import useKeyPress from "../components/common/use-key-press"

import * as styles from "../components/magazine.module.css"

function Magazine({ i, title, file, numPages, setNumPages, offset }) {
  const [pageNumber, setPageNumber] = React.useState(1)
  /* Handling switching pages through gestures */
  // Page switching with arrow keys
  const leftPress = useKeyPress("ArrowLeft")
  const rightPress = useKeyPress("ArrowRight")
  // Page switching with swipes
  const [touchStart, setTouchStart] = React.useState(0)
  const [touchEnd, setTouchEnd] = React.useState(0)

  /* Handling that the arrow keys only target the PDF that's on screen */
  const containerRef = React.useRef()
  const lockRef = React.useRef(false)
  const { isIntersecting } = useIntersectionObserver(containerRef)
  if (isIntersecting && !lockRef.current) {
    lockRef.current = true
  }

  /* Handle the logic for switching pages */
  function onDocumentLoadSuccess({ numPages }) {
    setNumPages(i, numPages)
  }

  const handlePrevPage = () =>
    setPageNumber(pageNumber => (pageNumber !== 1 ? pageNumber - 1 : 1))
  const handleNextPage = () =>
    setPageNumber(pageNumber =>
      pageNumber !== numPages ? pageNumber + 1 : numPages
    )

  React.useEffect(() => {
    if (isIntersecting)
      if (leftPress)
        // Check if pdf is on screen
        setPageNumber(pageNumber => (pageNumber !== 0 ? pageNumber - 1 : 0))
      else if (rightPress)
        setPageNumber(pageNumber =>
          pageNumber !== numPages ? pageNumber + 1 : numPages
        )
  }, [leftPress, rightPress, numPages, isIntersecting])

  // Touch handlers
  const handleTouchStart = e => {
    setTouchStart(e.targetTouches[0].clientX)
  }
  const handleTouchMove = e => {
    setTouchEnd(e.targetTouches[0].clientX)
  }
  const handleTouchEnd = () => {
    const sensitivity = 75 // 150 for less sensitivity
    if (touchStart - touchEnd > sensitivity) {
      // do your stuff here for left swipe
      handleNextPage()
    }

    if (touchStart - touchEnd < -sensitivity) {
      // do your stuff here for right swipe
      handlePrevPage()
    }
  }

  /* Render */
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
    <div ref={containerRef}>
      <h3>{title}</h3>

      <div
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        <Document file={file} onLoadSuccess={onDocumentLoadSuccess}>
          {pageControls}
          <Page pageNumber={pageNumber} renderTextLayer={false} scale={1.5} />
          {pageControls}
        </Document>
      </div>
    </div>
  )
}

const MagazineDocument = ({ title, file, buy, documents }) => {
  const [numPages, setNumPages] = React.useState(
    documents.reduce((a, x, i) => ({ ...a, [i]: 0 }), {})
  )

  const childrenSetNumPages = (i, numPages) =>
    setNumPages(oldNumPages => ({ ...oldNumPages, [i]: numPages }))

  return (
    <section className="position-relative mb-3">
      <h2>{title}</h2>
      <a href={file} download>
        Download
      </a>
      {buy ? (
        <a href={buy} className="ms-3" target="_blank" rel="noreferrer">
          Buy
        </a>
      ) : null}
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
      <p className="text-muted small">
        You can use arrow keys or swipe to switch pages.
      </p>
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
            buy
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
