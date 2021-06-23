import * as React from "react";
import { Link } from "gatsby";
import { Col, Row } from "react-bootstrap";

import { useSiteMetadata } from "../common/use-site-metadata";
import Layout from "../components/layout";

const Index = () => {
  const [exclamationPoint, setExclamationPoint] = React.useState("\xa0");
  const [startText, setStartText] = React.useState("\xa0");

  React.useEffect(() => {
    async function typeSentence(sentence, delay = 100) {
      const letters = sentence.split("");
      for (let i = 0; i < letters.length; i++) {
        await waitForMs(delay);
        setStartText((prevState) => prevState + letters[i]);
      }
      return;
    }

    function waitForMs(ms) {
      return new Promise((resolve) => setTimeout(resolve, ms));
    }

    const exclamationPointTimer = setTimeout(() => {
      setExclamationPoint("!");
    }, 1000);
    const startTextTimer = setTimeout(() => {
      setStartText("");
      typeSentence("PRESS START.");
    }, 1500);
    return () => {
      clearTimeout(exclamationPointTimer);
      clearTimeout(startTextTimer);
    };
  }, []);

  const { title } = useSiteMetadata();
  return (
    <Layout displayBack={false} displayPlayer={false}>
      <Row className="h-100">
        <Col className="my-auto">
          <h1 className="glow" style={{ fontSize: "80px" }}>
            {exclamationPoint}
          </h1>
          <h1 className="mb-5" style={{ fontSize: "80px" }}>
            <span role="img" aria-label="alien">
              👾
            </span>
          </h1>
          <h1 className="w-100 glow">{title}</h1>
          <p className="mb-5">Save the world!</p>
          <Link to="/home/" className="gamer-text">
            {startText}
          </Link>
        </Col>
      </Row>
    </Layout>
  );
};

export default Index;
