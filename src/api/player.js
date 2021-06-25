import fetch from "node-fetch";

const faunadb = require("faunadb");
const client = new faunadb.Client({
  secret: "fnAEMhlExFACA2VwQLcpWo5gNVdiNzg4uAmCgOL_",
});

// FQL functions
const {
  Ref,
  Paginate,
  Get,
  Match,
  Select,
  Index,
  Create,
  Collection,
  Documents,
  Join,
  Call,
  Update,
  Function: Fn,
} = faunadb.query;

const URL =
  "https://raw.githubusercontent.com/AHouy/renonavales.com/player/content/livestream.json?token=AEXQ6XV2KRUSNMS6CBVAH6DA3ZVX6";

function getCurrentTime() {
  return new Date().getTime() / 1000;
}

export default async function handler(req, res) {
  let data, doc;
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

  try {
    doc = await client.query(Get(Ref(Collection("nowplaying"), "1")));
    nowPlaying = doc.data;
  } catch (error) {
    console.log(error);
  }

  // Handle now playing doesn't exist or the song/video has ended.
  if (!nowPlaying || nowPlaying.endTime <= now + 5) {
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

    // Update nowPlaying
    if (doc)
      client.query(
        Update(Ref(Collection("nowplaying"), "1"), { data: nowPlaying })
      );
    else
      client.query(
        Create(Ref(Collection("nowplaying"), "1"), { data: nowPlaying })
      );
  }

  // Get how many seconds in to the song/video to start.
  data = { ...nowPlaying, currentTime: now - nowPlaying.startTime };
  res.status(200).json(data);
}
