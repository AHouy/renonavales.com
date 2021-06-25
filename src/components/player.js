import * as React from "react";
import { connect } from "react-redux";
import { Col, Row, ProgressBar } from "react-bootstrap";

const Player = ({
  player,
  setMuted,
  setPlayerInfo,
  setPlayerStatus,
  setVolume,
}) => {
  const [loaded, setLoaded] = React.useState(false);
  const [playerRef, setPlayerRef] = React.useState(null);
  const { muted, status, volume } = player;
  const handleVolumeClick = (e) => {
    const volumeController = document.getElementById("volume-controller");
    const rect = e.target.getBoundingClientRect();
    const x = e.pageX - rect.left;
    // Get the percentage
    // const percentage = Math.round((x / rect.width) * 10) * 10;
    const percentage = (x / volumeController.clientWidth) * 100;
    // Round to nearest five
    const nearestFive =
      (percentage % 5 >= 2.5
        ? parseInt(percentage / 5) * 5 + 5
        : parseInt(percentage / 5) * 5) / 100;

    setVolume(nearestFive);

    // Turn mute off and update volume
    const playerRef = document.getElementById("player");
    playerRef.volume = nearestFive;

    setMuted(false);
  };

  const fetchPlayerInfo = () => {
    return fetch("/api/player")
      .then((resp) => resp.json())
      .then((data) => {
        setLoaded(true);
        setPlayerInfo(data);
        return data;
      });
  };

  React.useEffect(() => {
    const playerRef = document.getElementById("player");
    setPlayerRef(playerRef);
    const onEnded = () =>
      fetchPlayerInfo().then((data) => {
        playerRef.src = data.src;
        playerRef.play();
      });
    playerRef.addEventListener("ended", onEnded);

    fetchPlayerInfo();
    const interval = setInterval(() => fetchPlayerInfo(), 3000);
    return () => {
      playerRef.removeEventListener("ended", onEnded);
      clearInterval(interval);
    };
  }, []);

  return (
    <div className="text-left" style={loaded ? null : { display: "none" }}>
      <ProgressBar
        id="volume-controller"
        animated
        variant="danger"
        now={muted ? 0 : volume * 100}
        label="volume"
        onClick={handleVolumeClick}
        style={{ userSelect: "none" }}
      />
      <Row>
        <Col>
          {status === "paused" && (
            <p
              className="my-1"
              onClick={() => {
                fetchPlayerInfo();

                playerRef.src = player.src;
                playerRef.volume = volume;
                let currentTime =
                  player.currentTime ||
                  new Date().getTime() / 1000 - player.startTime;
                playerRef.currentTime = currentTime > 0 ? currentTime : 0;

                let playPromise = playerRef.play();
                setPlayerStatus({ status: "loading" });
                if (playPromise !== undefined)
                  playPromise.then((_) => {
                    setPlayerStatus({ status: "playing" });
                    // Hit play, turn mute off
                    setMuted(false);
                  });
              }}
            >
              PLAY
            </p>
          )}
          {status === "playing" && (
            <p
              className="my-1"
              onClick={() => {
                playerRef.src = "";
                playerRef.pause();
                setPlayerStatus({ status: "paused" });
              }}
            >
              PAUSE
            </p>
          )}
        </Col>
        <Col className="text-right">
          <p
            className="my-1"
            onClick={() => {
              setMuted(!muted);
              if (!muted) playerRef.volume = 0;
              else playerRef.volume = volume;
            }}
          >
            {muted ? "UNMUTE" : "MUTE"}
          </p>
        </Col>
      </Row>
      <p className="my-1 text-uppercase">{player.title}</p>
      {player.album ? (
        <p className="my-1 text-muted text-uppercase">
          <span className="small">FROM </span>
          {player.album} {player.currentTime}
        </p>
      ) : null}
    </div>
  );
};

const mapStateToProps = ({ player }) => ({ player });

const mapDispatchToProps = (dispatch) => ({
  setMuted: (muted) => dispatch({ type: "PLAYER_UPDATE_MUTE", payload: muted }),
  setPlayerInfo: (info) =>
    dispatch({ type: "PLAYER_UPDATE_INFO", payload: info }),
  setPlayerStatus: ({ status }) =>
    dispatch({ type: "PLAYER_UPDATE_STATUS", payload: status }),
  setVolume: (volume) =>
    dispatch({ type: "PLAYER_UPDATE_VOLUME", payload: volume }),
});

export default connect(mapStateToProps, mapDispatchToProps)(Player);
