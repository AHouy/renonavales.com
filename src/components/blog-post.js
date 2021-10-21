import * as React from "react"
import { Badge, Col, Row } from "react-bootstrap"

import { year } from "./blog-post.module.css"

const DATE_SHORT_MONTHS = [
  "JAN",
  "FEB",
  "MAR",
  "APR",
  "MAY",
  "JUN",
  "JUL",
  "AUG",
  "SEP",
  "OCT",
  "NOV",
  "DEC",
]

const NewBadge = () => (
  <span className="small ml-2 align-top">
    <Badge variant="success">NEW!</Badge>
  </span>
)

const BlogPost = ({ frontmatter, html }) => {
  const date = new Date(frontmatter.date),
    today = new Date(),
    // Get the date from today, a week ago
    lastWeek = Date.parse(
      new Date(today.getFullYear(), today.getMonth(), today.getDate() - 7)
    )

  return (
    <Row as="article">
      <Col md={3} as="section">
        <p>
          {`${DATE_SHORT_MONTHS[date.getMonth()]} ${date.getDate()}`}
          <span className={`${year} text-muted`}>{date.getFullYear()}</span>
        </p>
      </Col>
      <Col className="text-start" as="section">
        <h2>
          {frontmatter.title}
          {date.getTime() > lastWeek ? <NewBadge /> : null}
        </h2>
        <div className="border-bottom w-25 mb-3"></div>
        <section className="small" dangerouslySetInnerHTML={{ __html: html }} />
      </Col>
    </Row>
  )
}

export default BlogPost
