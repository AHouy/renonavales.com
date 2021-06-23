import * as React from "react";
import { Col, Row } from "react-bootstrap";

import { useSiteMetadata } from "../common/use-site-metadata";
import Layout from "../components/layout";

const About = () => {
  const { title } = useSiteMetadata();
  return (
    <Layout title={"About"}>
      <h1 className="mb-5" style={{ fontSize: "80px" }}>
        <span role="img" aria-label="alien">
          👾
        </span>
      </h1>
      <h1 className="w-100 glow">{title}</h1>
      <p className="mb-5">Save the world!</p>
      <Row>
        <Col>
          <p>
            Experienced Disk Jockey with a demonstrated history of working in
            the broadcast media industry. Skilled in Customer Service, Data
            Entry, DJing, Leadership, Branding, Fundraising and Marketing.
            Strong arts and design professional who's going to The University of
            Texas at Austin.
          </p>
        </Col>
      </Row>
    </Layout>
  );
};

export default About;
