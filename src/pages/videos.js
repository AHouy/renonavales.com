import * as React from "react";

import Layout from "../components/layout";

const videos = [
  { url: "https://www.youtube.com/embed/9KFC6uyBqzM" },
  { url: "https://www.youtube.com/embed/aOLuowjYwFs" },
];

const Videos = () => {
  return (
    <Layout>
      <h1>Videos</h1>
      {videos.map((video) => {
        return (
          <>
            <div className="embed-responsive embed-responsive-16by9 mb-1">
              <iframe
                className="embed-responsive-item"
                src={video.url}
                title="YouTube video player"
                frameborder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowfullscreen
              />
            </div>
            <p>TITLE</p>
            <p>DESCRIPTION</p>
          </>
        );
      })}
    </Layout>
  );
};

export default Videos;
