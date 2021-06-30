import * as React from "react"
import { graphql } from "gatsby"
import { Nav } from "react-bootstrap"

import Layout from "../components/layout"
import Seo from "../components/seo"
import YouTubeVideo from "../components/youtube-video"
import useLocation from "../components/common/use-location"

const Videos = ({ data }) => {
  const location = useLocation()
  let page = 1,
    currentCategory = 0
  if (location.query) {
    if (location.query.page) page = parseInt(location.query.page)
    if (location.query.category) currentCategory = location.query.category
  }

  const [activeKey, setActiveKey] = React.useState(currentCategory)
  const [currentPage, setCurrentPage] = React.useState(page)
  const { categories, title } = data.allMarkdownRemark.nodes[0].frontmatter
  const pageSize = 5
  let nav = (
    <Nav
      className="mb-3"
      fill
      activeKey={currentPage}
      onSelect={selectedKey => setCurrentPage(parseInt(selectedKey))}
    >
      <Nav.Item>
        <Nav.Link eventKey={currentPage - 1} disabled={currentPage === 1}>
          BACK
        </Nav.Link>
      </Nav.Item>
      <Nav.Item>
        <Nav.Link
          eventKey={currentPage + 1}
          disabled={
            Math.floor(categories[activeKey].videos.length / pageSize) <
            currentPage
          }
        >
          NEXT
        </Nav.Link>
      </Nav.Item>
    </Nav>
  )

  return (
    <Layout title={title}>
      <Seo title={title} />
      <Nav
        className="mb-3"
        fill
        activeKey={activeKey}
        onSelect={selectedKey => {
          setActiveKey(selectedKey)
          setCurrentPage(1)
        }}
      >
        {categories.map((category, i) => (
          <Nav.Item key={i}>
            <Nav.Link eventKey={i}>{category.title}</Nav.Link>
          </Nav.Item>
        ))}
      </Nav>
      <h3>{categories[activeKey].title}</h3>
      {nav}
      {categories[activeKey].videos && categories[activeKey].videos.length > 1 ? (
        categories[activeKey].videos
          .slice(pageSize * (currentPage - 1), pageSize * currentPage)
          .map((video, i) => {
            let embedBody
            if (video.url) {
              if (video.url.includes("youtu"))
                embedBody = <YouTubeVideo url={video.url} />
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
              <div key={`${video.title}-${i}`}>
                <div className="embed-responsive embed-responsive-16by9 mb-1">
                  {embedBody}
                </div>
                <h4>{video.title}</h4>
                <p>{video.description}</p>
              </div>
            )
          })
      ) : (
        <p>No videos yet!</p>
      )}
      {nav}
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
          title
          categories {
            title
            videos {
              title
              description
              url
            }
          }
        }
      }
    }
  }
`
