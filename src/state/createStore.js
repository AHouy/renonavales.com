import { createStore as reduxCreateStore } from "redux";

const reducer = (state, action) => {
  let newState;
  switch (action.type) {
    case "PLAYER_UPDATE_INFO":
      newState = { ...state.player, ...action.payload };
      return { ...state, player: newState };
    case "PLAYER_UPDATE_STATUS":
      newState = { ...state.player, status: action.payload };
      return { ...state, player: newState };
    case "PLAYER_UPDATE_VOLUME":
      newState = { ...state.player, volume: action.payload };
      return { ...state, player: newState };
    case "PLAYER_UPDATE_MUTE":
      newState = { ...state.player, muted: action.payload };
      return { ...state, player: newState };
    default:
      return state;
  }
};

const initialState = {
  player: {
    src: "https://kvrx.org/now_playing/stream",
    status: "paused",
    volume: 0.8,
    muted: false,
  },
};

const createStore = () => reduxCreateStore(reducer, initialState);
export default createStore;
