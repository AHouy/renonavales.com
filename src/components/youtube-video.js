import React from "react"

const YouTubeVideo = ({ id, url, setYouTubeRef, onReady, onStateChange }) => {
  const [player, setPlayer] = React.useState(null)
  if (!id && url) {
    let regExp = /.*(?:youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=)([^#\&\?]*).*/
    let match = url.match(regExp)
    if (match && match[1].length === 11) id = match[1]
  }

  const loadVideo = React.useCallback(() => {
    // the Player object is created uniquely based on the id in props
    if (id) {
      const ref = new window.YT.Player(`youtube-player-${id}`, {
        height: "auto",
        width: "100%",
        videoId: id,
        events: {
          onReady,
          onStateChange,
        },
      })
      if (setYouTubeRef) setYouTubeRef(ref)
      setPlayer(ref)
    }
  }, [id, setYouTubeRef])

  React.useEffect(() => {
    // On mount, check to see if the API script is already loaded
    if (!window.YT) {
      // If not, load the script asynchronously
      const tag = document.createElement("script")
      tag.src = "https://www.youtube.com/iframe_api"

      // onYouTubeIframeAPIReady will load the video after the script is loaded
      window.onYouTubeIframeAPIReady = loadVideo

      const firstScriptTag = document.getElementsByTagName("script")[0]
      firstScriptTag.parentNode.insertBefore(tag, firstScriptTag)
    } else {
      // If script is already there, load the video directly
      loadVideo()
    }
    return () => {
      if (player) player.destroy()
    }
  }, [loadVideo])

  return <div id={`youtube-player-${id}`} className="embed-responsive-item" />
}

export default YouTubeVideo
