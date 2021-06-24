import * as React from "react";
import { Link } from "gatsby";
import { Col, Row } from "react-bootstrap";
import {
  FaFileAlt,
  FaMailBulk,
  FaMusic,
  FaPenFancy,
  FaUserTie,
  FaVideo,
} from "react-icons/fa";

import { useSiteMetadata } from "../common/use-site-metadata";
import Layout from "../components/layout";

const navLinks = [
  {
    title: "Music",
    icon: <FaMusic className="nav-icon" />,
    url: "/music/",
  },
  {
    title: "Videos",
    icon: <FaVideo className="nav-icon" />,
    url: "/videos/",
  },
  {
    title: "Blog",
    icon: <FaPenFancy className="nav-icon" />,
    url: "/blog/",
  },
  {
    title: "Docs",
    icon: <FaFileAlt className="nav-icon" />,
    url: "/docs/",
  },
  {
    title: "About",
    icon: <FaUserTie className="nav-icon" />,
    url: "/about/",
  },
  {
    title: "Contact",
    icon: <FaMailBulk className="nav-icon" />,
    url: "/contact/",
  },
];

const Home = ({ location }) => {
  const { title } = useSiteMetadata();
  return (
    <>
      <Layout location={location}>
        <h1 className="mb-5" style={{ fontSize: "80px" }}>
          <span role="img" aria-label="alien">
            👾
          </span>
        </h1>
        <h1 className="glow">{title}</h1>
        <p className="mb-5">Save the world!</p>
        <Row className="align-items-center" style={{ minHeight: "25vh" }}>
          {navLinks.map((navLink) => (
            <Col xs={6} md={4} className="mb-3">
              <Link
                swipe
                direction="down"
                color="#111"
                to={navLink.url}
                className="hvr-bob"
              >
                {navLink.icon}
                <br />
                <span className="nav-a">{navLink.title}</span>
              </Link>
            </Col>
          ))}
        </Row>
      </Layout>
    </>
  );
};

export default Home;
