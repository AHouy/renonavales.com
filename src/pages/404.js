import * as React from "react";
import { Link } from "gatsby";

import Layout from "../components/layout";
import Hero from "../components/hero";

// markup
const NotFoundPage = () => {
  return (
    <Layout>
      <Hero />
      <h3>Page Not Found.</h3>
    </Layout>
  );
};

export default NotFoundPage;
