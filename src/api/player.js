import fetch from "node-fetch";

const URL =
  "https://raw.githubusercontent.com/AHouy/renonavales.com/player/content/livestream.json?token=AEXQ6XUEO4OKXMWMZQS23WTA3YX2Y";

function getCurrentTime() {
  return new Date().getTime() / 1000;
}

export default async function handler(req, res) {
  let now = getCurrentTime();
  // Fetch nowPlaying
  let nowPlaying = {
    type: "",
    title: "",
    album: "",
    src: "",
    startTime: 0,
    endTime: 0,
  };

  // Handle now playing doesn't exist or the song/video has ended.
  if (!nowPlaying || nowPlaying.endTime < now) {
    // Randomly fetch new song/video
    let nextPlaying = await fetch(URL)
      .then((resp) => resp.json())
      .then((data) => {
        const i = Math.floor(Math.random() * data.library.length);
        return data.library[i].media;
      });
    now = getCurrentTime();

    nowPlaying.type = nextPlaying.type;
    nowPlaying.title = nextPlaying.title;
    nowPlaying.album = nextPlaying.album;
    nowPlaying.src = nextPlaying.url || nextPlaying.file;
    nowPlaying.startTime = now;
    nowPlaying.endTime = nowPlaying.startTime + nextPlaying.length;
    // Update nowPlaying somewhere
    // fetch()
  }

  // Get how many seconds in to the song/video to start.
  let data = { ...nowPlaying, currentTime: now - nowPlaying.startTime };
  res.status(200).json(data);
}
