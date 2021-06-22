import * as React from "react";
import { Badge, Col, Row } from "react-bootstrap";

import { useSiteMetadata } from "../common/use-site-metadata";
import Layout from "../components/layout";

const NewBadge = () => (
  <span className="small" style={{ verticalAlign: "top" }}>
    <Badge variant="success">NEW!</Badge>
  </span>
);

const Blog = () => {
  return (
    <Layout>
      <h1>Blog</h1>
      <Row>
        <Col>
          <p></p>
        </Col>
      </Row>
      <Row>
        <Col md={3}>
          <p>
            APR 3<br />
            <span className="text-muted">2020</span>
          </p>
        </Col>
        <Col className="text-left small">
          <h2>
            Test Post #1
            <NewBadge />
          </h2>
          <div class="border-bottom w-25 mb-3"></div>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit.
            Pellentesque at consectetur lacus. Cras aliquet varius ante, at
            tempor magna congue tempus. Nulla lacus arcu, aliquet a commodo et,
            tristique ut risus. Morbi pharetra feugiat eros dapibus fermentum.
            Vestibulum viverra pulvinar vulputate. Class aptent taciti sociosqu
            ad litora torquent per conubia nostra, per inceptos himenaeos. Sed
            sit amet imperdiet magna, ac porta lectus. In eget eros leo. In a
            ipsum felis. In tincidunt urna vitae massa pellentesque, id vehicula
            purus venenatis. Nam sollicitudin enim sit amet urna euismod
            scelerisque.
          </p>
          <p>
            Nulla at sem ac tortor ultricies rhoncus. Aliquam dictum vulputate
            dolor id ornare. Phasellus in felis tortor. Nam eu condimentum diam,
            semper tristique risus. Maecenas accumsan mattis nisi. Nam nec nisi
            imperdiet, pretium leo vel, consectetur sem. Aliquam eu consequat
            odio, eu consectetur diam. Suspendisse et dui nulla. Vestibulum
            rhoncus est purus, at elementum tortor feugiat a.
          </p>
        </Col>
      </Row>
      <Row>
        <Col md={3}>
          <p>
            APR 1<br />
            <span className="text-muted">2020</span>
          </p>
        </Col>
        <Col className="text-left small">
          <h2>Test Post #2</h2>
          <div class="border-bottom w-25 mb-3"></div>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit.
            Pellentesque at consectetur lacus. Cras aliquet varius ante, at
            tempor magna congue tempus. Nulla lacus arcu, aliquet a commodo et,
            tristique ut risus. Morbi pharetra feugiat eros dapibus fermentum.
            Vestibulum viverra pulvinar vulputate. Class aptent taciti sociosqu
            ad litora torquent per conubia nostra, per inceptos himenaeos. Sed
            sit amet imperdiet magna, ac porta lectus. In eget eros leo. In a
            ipsum felis. In tincidunt urna vitae massa pellentesque, id vehicula
            purus venenatis. Nam sollicitudin enim sit amet urna euismod
            scelerisque.
          </p>
          <p>
            Nulla at sem ac tortor ultricies rhoncus. Aliquam dictum vulputate
            dolor id ornare. Phasellus in felis tortor. Nam eu condimentum diam,
            semper tristique risus. Maecenas accumsan mattis nisi. Nam nec nisi
            imperdiet, pretium leo vel, consectetur sem. Aliquam eu consequat
            odio, eu consectetur diam. Suspendisse et dui nulla. Vestibulum
            rhoncus est purus, at elementum tortor feugiat a.
          </p>
        </Col>
      </Row>
    </Layout>
  );
};

export default Blog;
