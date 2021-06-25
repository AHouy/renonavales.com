import * as React from "react";

import Layout from "../components/layout";
import SEO from "../components/seo";

const Contact = () => {
  return (
    <Layout title={"Contact"}>
      <SEO title={"Contact"} />
      <p>ME</p>
      <p>
        <a href="mailto:reno.navales@gmail.com">reno.navales@gmail.com</a>
      </p>
    </Layout>
  );
};

export default Contact;
