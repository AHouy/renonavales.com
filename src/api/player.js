// import {graphql} from "gatsby";

function getCurrentTime() {
  return new Date().getTime() / 1000;
}

export default function handler(req, res) {
  const now = getCurrentTime();
  let data = {
    type: "",
    src: "",
    currentTime: 0,
  };
  
  // Fetch nowPlaying
  // Handle now playing doesn't exist or the song/video has ended.
  // if (!nowPlaying || nowPlaying.endTime < currentTime) {
    // Randomly fetch new song/video
    // useStaticQuery?
    // nowPlaying.type = "audio" || "video";
    // nowPlaying.src = src;
    // nowPlaying.startTime = now;
    // nowPlaying.endTime = nowPlaying.startTime + length;
    // Update nowPlaying somewhere
  // }

  // Get how many seconds in to the song/video to start.
  // data.type = nowPlaying.type;
  // data.src = nowPlaying.src;
  // data.currentTime = now - nowPlaying.startTime;
  res.status(200).json(data);
}
