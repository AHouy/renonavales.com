import * as React from "react";
import { Badge, Col, Row } from "react-bootstrap";

import { year } from "./blogpost.module.css";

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
];

const NewBadge = () => (
  <span className="small ml-2" style={{ verticalAlign: "top" }}>
    <Badge variant="success">NEW!</Badge>
  </span>
);

const BlogPost = ({ frontmatter, html }) => {
  let date = new Date(frontmatter.date);
  var lastWeek = Date.parse(
    new Date(date.getFullYear(), date.getMonth(), date.getDate() - 7)
  );

  return (
    <Row>
      <Col md={3}>
        <p>
          {`${DATE_SHORT_MONTHS[date.getMonth()]} ${date.getDate()}`}
          <br />
          <span className={`${year} text-muted`}>{date.getFullYear()}</span>
        </p>
      </Col>
      <Col className="text-left">
        <h2>
          {frontmatter.title}
          {date > lastWeek ? <NewBadge /> : null}
        </h2>
        <div className="border-bottom w-25 mb-3"></div>
        <section className="small" dangerouslySetInnerHTML={{ __html: html }} />
      </Col>
    </Row>
  );
};

export default BlogPost;
