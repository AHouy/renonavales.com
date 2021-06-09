import * as React from "react";
import { Link } from "gatsby";

import Layout from "../components/layout";

const videos = [
  { url: "https://www.youtube.com/embed/9KFC6uyBqzM" },
  { url: "https://www.youtube.com/embed/aOLuowjYwFs" },
];

const Videos = () => {
  return (
    <Layout>
      <Link to="/home/">BACK</Link>
      <br />
      {videos.map((video) => {
        return (
          <iframe
            width="560"
            height="315"
            src={video.url}
            title="YouTube video player"
            frameborder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowfullscreen
          />
        );
      })}
      <br />
      <Link to="/home/">BACK</Link>
    </Layout>
  );
};

export default Videos;
