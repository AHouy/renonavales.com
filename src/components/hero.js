import * as React from "react";
import { useStaticQuery, graphql } from "gatsby";

// import { useSiteMetadata } from "../common/use-site-metadata";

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
  );
  const { title } = site.siteMetadata;

  return (
    <>
      <h1 className="mb-5" style={{ fontSize: "80px" }}>
        <span role="img" aria-label="alien">
          👾
        </span>
      </h1>
      <h1 className="glow">{title}</h1>
      <p className="mb-5">No effort, no return.</p>
    </>
  );
};

export default Hero;
