import * as React from "react"
import { connect } from "react-redux"
import { Button, Col, Row } from "react-bootstrap"

import PlayerVolume from "./player-volume.js"
import YouTubeVideo from "./youtube-video.js"

import { playerbutton } from "./player.module.css"

const Player = ({
  player,
  setMuted,
  setPlayerInfo,
  setPlayerStatus,
  setVolume,
}) => {
  const [loaded, setLoaded] = React.useState(player.title ? true : false)
  const [youtubeRef, setYouTubeRef] = React.useState(null)
  const playerRef = React.useRef()
  const { muted, status, volume } = player
  const isYouTube = player.src && player.src.includes("youtu")

  const fetchPlayerInfo = React.useCallback(() => {
    return fetch("/api/player")
      .then(resp => resp.json())
      .then(data => {
        setLoaded(true)
        setPlayerInfo(data)
        return data
      })
  }, [setPlayerInfo])

  const onEnded = React.useCallback(
    () =>
      fetchPlayerInfo().then(data => {
        const ref = playerRef.current
        if (data.src.includes("youtu")) {
          setTimeout(() => {
            youtubeRef.playVideo()
          }, 1000)
        } else {
          ref.src = data.src
          ref.play()
        }
      }),
    []
  )

  React.useEffect(() => {
    const ref = playerRef.current

    if (ref) ref.addEventListener("ended", onEnded)

    fetchPlayerInfo()
    const interval = setInterval(() => fetchPlayerInfo(), 3000)
    return () => {
      if (ref) ref.removeEventListener("ended", onEnded)
      clearInterval(interval)
    }
  }, [fetchPlayerInfo])

  return (
    <header className="position-relative-zindex">
      <Row>
        <Col xs={12} md={5}>
          <div
            className="text-left"
            style={loaded ? null : { display: "none" }}
          >
            <PlayerVolume
              muted={muted}
              playerRef={playerRef}
              youtubeRef={youtubeRef}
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
                      let currentTime =
                        player.currentTime ||
                        new Date().getTime() / 1000 - player.startTime
                      if (isYouTube) {
                        youtubeRef.setVolume(volume * 100)
                        youtubeRef.seekTo(currentTime)

                        youtubeRef.playVideo()
                        setPlayerStatus({ status: "playing" })
                        setMuted(false)
                      } else {
                        playerRef.current.src = player.src
                        playerRef.current.volume = volume
                        playerRef.current.currentTime =
                          currentTime > 0 ? currentTime : 0

                        let playPromise = playerRef.current.play()
                        setPlayerStatus({ status: "loading" })
                        if (playPromise !== undefined)
                          playPromise.then(_ => {
                            setPlayerStatus({ status: "playing" })
                            // Hit play, turn mute off
                            setMuted(false)
                          })
                      }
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
                      if (isYouTube) {
                        youtubeRef.pauseVideo()
                      } else {
                        playerRef.current.src = ""
                        playerRef.current.pause()
                      }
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
                    if (isYouTube) {
                      if (!muted) youtubeRef.mute()
                      else youtubeRef.unMute()
                    } else {
                      if (!muted) playerRef.current.volume = 0
                      else playerRef.current.volume = volume
                    }
                    setMuted(!muted)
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
        <Col xs={12} md={{ span: 5, offset: 2 }}>
          {isYouTube ? (
            <YouTubeVideo
              // id={"bD97bfXHvcE" || "CZcBG91hG0k"}
              url={player.src}
              setYouTubeRef={setYouTubeRef}
              onReady={e => {
                e.target.setVolume(volume * 100)
              }}
              onStateChange={e => {
                if (e.data === 1) {
                  e.target.setVolume(volume * 100)
                  setPlayerStatus({ status: "playing" })
                } else if (e.data === 2) setPlayerStatus({ status: "paused" })
                else if (e.data === 0) onEnded()
              }}
            />
          ) : (
            <video
              ref={playerRef}
              controls={player.type === "video"}
              width="100%"
              height={player.type === "video" ? "auto" : "0"}
            >
              <track kind="captions" />
            </video>
          )}
        </Col>
      </Row>
    </header>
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
