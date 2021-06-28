import * as React from "react"
import { connect } from "react-redux"
import { Button, Col, Container, Row } from "react-bootstrap"

import PlayerVolume from "./playervolume.js"

import { playerbutton } from "./player.module.css"

const Player = ({
  player,
  setMuted,
  setPlayerInfo,
  setPlayerStatus,
  setVolume,
}) => {
  const [loaded, setLoaded] = React.useState(player.title ? true : false)
  const [playerRef, setPlayerRef] = React.useState(null)
  const { muted, status, volume } = player

  const fetchPlayerInfo = React.useCallback(() => {
    return fetch("/api/player")
      .then(resp => resp.json())
      .then(data => {
        setLoaded(true)
        setPlayerInfo(data)
        return data
      })
  }, [setPlayerInfo])

  React.useEffect(() => {
    const playerRef = document.getElementById("player")
    setPlayerRef(playerRef)
    const onEnded = () =>
      fetchPlayerInfo().then(data => {
        playerRef.src = data.src
        playerRef.play()
      })
    playerRef.addEventListener("ended", onEnded)

    fetchPlayerInfo()
    const interval = setInterval(() => fetchPlayerInfo(), 3000)
    return () => {
      playerRef.removeEventListener("ended", onEnded)
      clearInterval(interval)
    }
  }, [fetchPlayerInfo])

  return (
    <Container className="position-relative-zindex">
      <Row>
        <Col xs={12} md={5}>
          <div
            className="text-left"
            style={loaded ? null : { display: "none" }}
          >
            <PlayerVolume
              muted={muted}
              playerRef={playerRef}
              volume={volume}
              setMuted={setMuted}
              setVolume={setVolume}
            />
            <Row>
              <Col>
                {status === "paused" && (
                  <Button
                    variant="link"
                    className={`${playerbutton} my-1`}
                    onClick={() => {
                      fetchPlayerInfo()

                      playerRef.src = player.src
                      playerRef.volume = volume
                      let currentTime =
                        player.currentTime ||
                        new Date().getTime() / 1000 - player.startTime
                      playerRef.currentTime = currentTime > 0 ? currentTime : 0

                      let playPromise = playerRef.play()
                      setPlayerStatus({ status: "loading" })
                      if (playPromise !== undefined)
                        playPromise.then(_ => {
                          setPlayerStatus({ status: "playing" })
                          // Hit play, turn mute off
                          setMuted(false)
                        })
                    }}
                  >
                    <p>PLAY</p>
                  </Button>
                )}
                {status === "playing" && (
                  <Button
                    variant="link"
                    className={`${playerbutton} my-1`}
                    onClick={() => {
                      playerRef.src = ""
                      playerRef.pause()
                      setPlayerStatus({ status: "paused" })
                    }}
                  >
                    <p>PAUSE</p>
                  </Button>
                )}
              </Col>
              <Col className="text-right">
                <Button
                  variant="link"
                  className={`${playerbutton} my-1`}
                  onClick={() => {
                    setMuted(!muted)
                    if (!muted) playerRef.volume = 0
                    else playerRef.volume = volume
                  }}
                >
                  <p>{muted ? "UNMUTE" : "MUTE"}</p>
                </Button>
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
        </Col>
        <Col md={2} style={{zIndex: -1}} />
      </Row>
    </Container>
  )
}

const mapStateToProps = ({ player }) => ({ player })

const mapDispatchToProps = dispatch => ({
  setMuted: muted => dispatch({ type: "PLAYER_UPDATE_MUTE", payload: muted }),
  setPlayerInfo: info =>
    dispatch({ type: "PLAYER_UPDATE_INFO", payload: info }),
  setPlayerStatus: ({ status }) =>
    dispatch({ type: "PLAYER_UPDATE_STATUS", payload: status }),
  setVolume: volume =>
    dispatch({ type: "PLAYER_UPDATE_VOLUME", payload: volume }),
})

export default connect(mapStateToProps, mapDispatchToProps)(Player)
