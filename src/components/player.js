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
    fetch("/api/player")
      .then((resp) => resp.json())
      .then((data) => {
        console.log(data);
        setPlayerInfo(data);
      });
  };

  React.useEffect(() => {
    document
      .getElementById("player")
      .addEventListener("ended", fetchPlayerInfo);
    const interval = setInterval(() => {
      if (player.status === "paused")
        fetch("/api/player")
          .then((resp) => resp.json())
          .then((data) => setPlayerInfo(data));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="text-left">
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

                const playerRef = document.getElementById("player");
                playerRef.src = player.src;
                playerRef.volume = volume;
                playerRef.play();
                setPlayerStatus({ status: "playing" });
                // Hit play, turn mute off
                setMuted(false);
              }}
            >
              PLAY
            </p>
          )}
          {status === "playing" && (
            <p
              className="my-1"
              onClick={() => {
                const playerRef = document.getElementById("player");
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
              const playerRef = document.getElementById("player");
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
          {player.album}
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
