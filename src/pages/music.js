import * as React from "react";
import { Col, Row } from "react-bootstrap";

import Layout from "../components/layout";

const Music = () => {
  return (
    <Layout>
      <h1>Music</h1>
      <Row>
        <Col xs={12} md={6}>
          <iframe
            width="100%"
            height="400"
            scrolling="no"
            frameborder="no"
            allow="autoplay"
            src="https://w.soundcloud.com/player/?url=https%3A//api.soundcloud.com/playlists/206819285&color=%23ff5500&auto_play=false&hide_related=false&show_comments=true&show_user=true&show_reposts=false&show_teaser=true&visual=true"
          />
        </Col>
        <Col xs={12} md={6}>
          <iframe
            width="100%"
            height="400"
            scrolling="no"
            frameborder="no"
            allow="autoplay"
            src="https://w.soundcloud.com/player/?url=https%3A//api.soundcloud.com/playlists/206819285&color=%23ff5500&auto_play=false&hide_related=false&show_comments=true&show_user=true&show_reposts=false&show_teaser=true&visual=true"
          />
        </Col>
        <Col xs={12} md={6}>
          <iframe
            width="100%"
            height="400"
            scrolling="no"
            frameborder="no"
            allow="autoplay"
            src="https://w.soundcloud.com/player/?url=https%3A//api.soundcloud.com/playlists/206819285&color=%23ff5500&auto_play=false&hide_related=false&show_comments=true&show_user=true&show_reposts=false&show_teaser=true&visual=true"
          />
        </Col>
        <Col xs={12} md={6}>
          <iframe
            width="100%"
            height="400"
            scrolling="no"
            frameborder="no"
            allow="autoplay"
            src="https://w.soundcloud.com/player/?url=https%3A//api.soundcloud.com/playlists/206819285&color=%23ff5500&auto_play=false&hide_related=false&show_comments=true&show_user=true&show_reposts=false&show_teaser=true&visual=true"
          />
        </Col>
      </Row>
    </Layout>
  );
};

export default Music;
