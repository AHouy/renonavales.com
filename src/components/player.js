import * as React from "react"
import { connect } from "react-redux"
import { Button, Col, ProgressBar, Row } from "react-bootstrap"

import PlayerVideo from "./player-video.js"
import songData from "../../static/livestream.json"

import { playerbutton } from "./player.module.css"

class Player extends React.Component {
  state = {
    loaded: false,
    currentTime: 0,
    length: 0,
  }

  constructor(props) {
    super(props)
    this.ref = React.createRef()

    this.onEnded = this.onEnded.bind(this)
  }

  getRandomSong() {
    const { library } = songData
    // Keep track of old song
    const { file: oldFile } = this.props.player

    let song
    // 3 tries to get a random song
    for (let i = 0; i < 3; i++) {
      song = library[Math.floor(Math.random() * library.length)]
      // No need to continue looking
      if (song.file !== oldFile) break
    }

    // Update song
    this.props.setPlayerInfo(song)
    return song
  }

  onEnded(e) {
    const ref = e.target
    const data = this.getRandomSong()
    ref.src = data.src
    ref.play()
  }
  
  componentDidMount() {
    const ref = this.ref.current

    this.getRandomSong()
    this.interval = setInterval(() => {
      this.setState({
        currentTime: ref?.currentTime || 0,
        length: ref?.duration || 0,
      })
    }, 1000)
  }

  componentWillUnmount() {
    this.ref.current.removeEventListener("ended", this.onEnded)
    clearInterval(this.interval)
  }

  componentDidUpdate(prevProps) {
    const { player, setMuted, setPlayerStatus } = this.props
    const { status, volume } = player
    const playerRef = this.ref.current

    if (status === "loading" && prevProps.player.status === "paused") {
      playerRef.src = player.src
      playerRef.volume = volume

      let playPromise = playerRef.play()
      if (playPromise !== undefined)
        playPromise.then(_ => {
          setPlayerStatus({ status: "playing" })
          // Hit play, turn mute off
          setMuted(false)
        })
    } else if (status === "paused" && prevProps.status !== "paused") {
      playerRef.pause()
    }
  }

  render() {
    const { player, setMuted, setPlayerStatus, setVolume } = this.props
    const { muted, status, volume } = player
    const playerRef = this.ref

    // Elapsed Time
    const { currentTime, length } = this.state
    const currentTimeMinutes = Math.floor(currentTime / 60)
    const currentTimeSeconds = Math.floor(currentTime - currentTimeMinutes * 60)
    const timeLeft = length - currentTime
    const timeLeftMinutes = Math.floor(timeLeft / 60)
    const timeLeftSeconds = Math.floor(timeLeft - timeLeftMinutes * 60)

    return (
      <header className="position-relative-zindex">
        <Row>
          <Col xs={12} md={5}>
            <div className="text-start">
              {/* Song Information */}
              <div className="mb-2">
                <p className="mb-0 text-uppercase">{player.title}</p>
                {player.album ? (
                  <small className="text-muted text-uppercase">
                    {player.album}
                  </small>
                ) : null}
              </div>
              {/* Elapsed Time */}
              <div className="row text-muted" style={{ fontSize: "10px" }}>
                <div className="col">
                  {currentTimeMinutes}:
                  {currentTimeSeconds < 10
                    ? "0" + currentTimeSeconds
                    : currentTimeSeconds}
                </div>
                <div className="col text-end">
                  -{timeLeftMinutes}:
                  {timeLeftSeconds < 10
                    ? "0" + timeLeftSeconds
                    : timeLeftSeconds}
                </div>
              </div>
              <ProgressBar
                animated
                variant="danger"
                now={(currentTime / length) * 100}
              />
              {/* Controls */}
              <Row>
                <Col>
                  {status === "paused" && (
                    <Button
                      variant="link"
                      className={`${playerbutton} my-1`}
                      onClick={() => setPlayerStatus({ status: "loading" })}
                    >
                      PLAY
                    </Button>
                  )}
                  {status === "loading" && (
                    <Button
                      variant="link"
                      className={`${playerbutton} my-1`}
                      disabled
                    >
                      LOADING
                    </Button>
                  )}
                  {status === "playing" && (
                    <Button
                      variant="link"
                      className={`${playerbutton} my-1`}
                      onClick={() => setPlayerStatus({ status: "paused" })}
                    >
                      PAUSE
                    </Button>
                  )}
                </Col>
                <Col className="text-end">
                  <Button
                    variant="link"
                    className={`${playerbutton} my-1`}
                    onClick={() => {
                      setMuted(!muted)
                      if (!muted) playerRef.current.volume = 0
                      else playerRef.current.volume = volume
                    }}
                  >
                    {muted ? "UNMUTE" : "MUTE"}
                  </Button>
                </Col>
                <audio
                  ref={playerRef}
                  src={player.src}
                  preload="true"
                  onEnded={this.onEnded}
                >
                  <track kind="captions" />
                </audio>
              </Row>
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
