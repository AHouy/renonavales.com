import * as React from "react";

import Layout from "../components/layout";
import Hero from "../components/hero";
import SnakeGame from "../components/snake-game";

const NotFoundPage = () => {
  return (
    <Layout>
      <Hero />
      <h3>Page Not Found.</h3>
      <SnakeGame />
    </Layout>
  );
};

export default NotFoundPage;
