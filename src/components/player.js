import * as React from "react"
import { connect } from "react-redux"
import { Button, Col, Row } from "react-bootstrap"

import PlayerVideo from "./player-video.js"
import PlayerVolume from "./player-volume.js"

import { playerbutton } from "./player.module.css"

class Player extends React.Component {
  state = {
    loaded: false,
  }

  constructor(props) {
    super(props)
    this.ref = React.createRef()
  }

  fetchPlayerInfo() {
    fetch("/api/player")
      .then(resp => resp.json())
      .then(data => {
        this.setState({ loaded: true })
        this.props.setPlayerInfo(data)
        return data
      })
  }

  onEnded() {
    const ref = this.ref.current
    this.fetchPlayerInfo().then(data => {
      ref.src = data.src
      ref.play()
    })
  }

  componentDidMount() {
    const ref = this.ref.current
    ref.addEventListener("ended", this.onEnded)

    this.fetchPlayerInfo()
    this.interval = setInterval(() => this.fetchPlayerInfo(), 3000)
  }

  componentWillUnmount() {
    this.ref.current.removeEventListener("ended", this.onEnded)
    clearInterval(this.interval)
  }

  componentDidUpdate(prevProps) {
    const { player, setMuted, setPlayerStatus } = this.props
    const { status, volume } = player
    const playerRef = this.ref

    if (status === "loading" && prevProps.player.status === "paused") {
      this.fetchPlayerInfo()

      playerRef.current.src = player.src
      playerRef.current.volume = volume
      let currentTime =
        player.currentTime || new Date().getTime() / 1000 - player.startTime
      playerRef.current.currentTime = currentTime > 0 ? currentTime : 0

      let playPromise = playerRef.current.play()
      if (playPromise !== undefined)
        playPromise.then(_ => {
          setPlayerStatus({ status: "playing" })
          // Hit play, turn mute off
          setMuted(false)
        })
    } else if (status === "paused" && prevProps.status !== "paused") {
      playerRef.current.src = ""
      playerRef.current.pause()
    }
  }

  render() {
    const { player, setMuted, setPlayerStatus, setVolume } = this.props
    const { muted, status, volume } = player
    const playerRef = this.ref

    return (
      <header className="position-relative-zindex">
        <Row>
          <Col xs={12} md={5}>
            <div
              className="text-left"
              style={this.state.loaded ? null : { display: "none" }}
            >
              <PlayerVolume
                muted={muted}
                playerRef={playerRef.current}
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
                      onClick={() => setPlayerStatus({ status: "loading" })}
                    >
                      <p>PLAY</p>
                    </Button>
                  )}
                  {status === "loading" && (
                    <Button
                      variant="link"
                      className={`${playerbutton} my-1`}
                      disabled
                    >
                      <p>LOADING</p>
                    </Button>
                  )}
                  {status === "playing" && (
                    <Button
                      variant="link"
                      className={`${playerbutton} my-1`}
                      onClick={() => setPlayerStatus({ status: "paused" })}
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
                      if (!muted) playerRef.current.volume = 0
                      else playerRef.current.volume = volume
                    }}
                  >
                    <p>{muted ? "UNMUTE" : "MUTE"}</p>
                  </Button>
                </Col>
                <audio ref={playerRef}>
                  <track kind="captions" />
                </audio>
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
          <Col xs={12} md={{ span: 4, offset: 3 }} id="player-video">
            <PlayerVideo />
          </Col>
        </Row>
      </header>
    )
  }
}

const mapStateToProps = ({ player, video }) => ({ player, video })

const mapDispatchToProps = dispatch => ({
  setMuted: muted => dispatch({ type: "PLAYER_UPDATE_MUTE", payload: muted }),
  setPlayerInfo: info =>
    dispatch({ type: "PLAYER_UPDATE_INFO", payload: info }),
  setPlayerStatus: ({ status }) =>
    dispatch({ type: "PLAYER_UPDATE_STATUS", payload: status }),
  setVideo: payload => dispatch({ type: "VIDEO_UPDATE_ID", payload: payload }),
  setVolume: volume =>
    dispatch({ type: "PLAYER_UPDATE_VOLUME", payload: volume }),
})

export default connect(mapStateToProps, mapDispatchToProps)(Player)
