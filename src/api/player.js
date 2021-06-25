import fetch from "node-fetch";

const faunadb = require("faunadb");
const client = new faunadb.Client({
  secret: process.env.GATSBY_FAUNADB_SECRET_KEY,
});
const q = faunadb.query;

function getCurrentTime() {
  return new Date().getTime() / 1000;
}

export default async function handler(req, res) {
  let data,
    doc,
    now = getCurrentTime(),
    nowPlaying;

  // Fetch nowPlaying
  try {
    doc = await client.query(q.Get(q.Ref(q.Collection("nowplaying"), "1")));
    nowPlaying = doc.data;
  } catch (error) {
    console.log(error);
  }

  // Handle now playing doesn't exist or the song/video has ended.
  // Add 5 to change the track 5 seconds sooner because of weird timing stuff
  if (!nowPlaying || nowPlaying.endTime <= now + 5) {
    // Randomly fetch new song/video
    let nextPlaying = await fetch(
      `https://${req.headers.host}/livestream.json`
    )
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

    // Update nowPlaying
    if (doc)
      client.query(
        q.Update(q.Ref(q.Collection("nowplaying"), "1"), { data: nowPlaying })
      );
    else
      client.query(
        q.Create(q.Ref(q.Collection("nowplaying"), "1"), { data: nowPlaying })
      );
  }

  // Get how many seconds in to the song/video to start.
  data = { ...nowPlaying, currentTime: now - nowPlaying.startTime };
  res.status(200).json(data);
  return {
    statusCode: 200,
    body: JSON.stringify(data)
  };
}
