import * as React from "react"
import { useStaticQuery, graphql, Link } from "gatsby"
import { Image } from "react-bootstrap"

import { caret, hero } from "./hero.module.css"

const Hero = () => {
  const { site } = useStaticQuery(
    graphql`
      query SiteMetadata {
        site {
          siteMetadata {
            title
          }
        }
      }
    `
  )
  const { title } = site.siteMetadata

  return (
    <div className={hero}>
      <div className={caret} />
      <div className="position-relative">
        <Image
          fluid
          className="mb-4"
          src={"/assets/renowned-planets.png"}
          alt="Logo"
        />
        <h1 className="glow">
          <Link to="/magazine/">{title}</Link>
        </h1>
        <p className="mb-5">No effort, no return.</p>
      </div>
    </div>
  )
}

export default Hero
