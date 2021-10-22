import * as React from "react"
import { Link } from "gatsby"
import { Col, Row } from "react-bootstrap"
import {
  FaMusic,
  FaNewspaper,
  FaPenFancy,
  FaUserTie,
  FaVideo,
} from "react-icons/fa"

import Layout from "../components/layout"
import Seo from "../components/seo"
import Hero from "../components/hero"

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
    title: "Magazine",
    icon: <FaNewspaper className="nav-icon" />,
    url: "/magazine/",
  },
  {
    title: "Blog",
    icon: <FaPenFancy className="nav-icon" />,
    url: "/blog/",
  },
  {
    title: "About",
    icon: <FaUserTie className="nav-icon" />,
    url: "/about/",
  },
]

const Home = ({ location }) => {
  return (
    <>
      <Layout location={location}>
        <Seo title={"Home"} />
        <Hero />
        <Row
          className="align-items-center"
          style={{ minHeight: "25vh" }}
          as="nav"
        >
          {navLinks.map((navLink, i) => (
            <Col key={i} xs={i === 4 ? 12 : 6} md={i < 3 ? 4 : 6} className="mb-3">
              <Link to={navLink.url} className="hvr-bob">
                {navLink.icon}
                <br />
                <span className="nav-a">{navLink.title}</span>
              </Link>
            </Col>
          ))}
        </Row>
      </Layout>
    </>
  )
}

export default Home
