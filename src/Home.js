import { useReducer, useEffect } from "react";
import GameScreen from "./GameScreen";
import InputUsernames from "./InputUsernames";
import TitleScreen from "./TitleScreen";
import HowManyPlayers from "./HowManyPlayers";
import HowManyCards from "./HowManyCards";

function reducer(state, action) {
  switch (action.type) {
    case "how many players":
      return { ...state, activePage: "how many players" };
    case "no. players change":
      return {
        ...state,
        numberOfPlayers: Number(action.payload),
      };
    case "how many cards":
      return {
        ...state,
        activePage: "how many cards",
      };
    case "inputusernames":
      return {
        ...state,
        activePage: "inputusernames",
      };
    case "no. cards change":
      return {
        ...state,
        numberOfCards: Number(action.payload),
      };
    case "username change":
      return {
        ...state,
        player: {
          ...state.player,
          username: action.payload,
          // currentPlayer: state.player.index, // 0
          score: state.player.score,
          turn: state.player.turn,
          index: state.player.index + 1, // 0
        },
      };
    case "add players":
      action.payload.e.preventDefault();
      return {
        ...state,
        players: [...state.players, state.player],
        fieldCounter: Math.min(state.fieldCounter + 1, state.numberOfPlayers),
        confirmedFields: [...state.confirmedFields, action.payload.id],
        activePage:
          // state.numberOfPlayers === 2 ? "gamescreen" : "inputusernames",
          state.numberOfPlayers === state.confirmedFields.length + 1
            ? "gamescreen"
            : `${state.activePage}`,
      };
    case "set table":
      return { ...state, tableCards: [...state.tableCards, ...action.payload] };
    case "active card":
      return {
        ...state,
        activeCardsIDs: [...state.activeCardsIDs, action.payload],
      };
    case "reset active card":
      return {
        ...state,
        activeCardsIDs: [],
      };
    case "open card":
      return {
        ...state,
        openCards: [...state.openCards, action.payload],
      };
    case "reset open card":
      return {
        ...state,
        openCards: [],
      };
    case "add points":
      const addPointsToCurrPlayer = state.players.map((player, id) =>
        id + 1 === state.currentPlayer
          ? { ...player, score: player.score + action.payload }
          : player,
      );
      return {
        ...state,
        players: addPointsToCurrPlayer,
      };
    case "switch current player":
      return {
        ...state,
        currentPlayer:
          state.currentPlayer < state.numberOfPlayers
            ? state.currentPlayer + 1
            : 1,
      };
    case "add turns":
      const addTurnsToCurrPlayer = state.players.map((player, id) =>
        id + 1 === state.currentPlayer
          ? { ...player, turn: player.turn + action.payload }
          : player,
      );
      return {
        ...state,
        players: addTurnsToCurrPlayer,
      };
    default:
      throw new Error("Action unknown");
  }
}

const initialState = {
  activePage: "titlescreen",
  numberOfPlayers: 2,
  numberOfCards: 0,
  minCards: [16, 24, 32, 40, 52],
  player: {
    username: "",
    // currentPlayer: 0,
    score: 0,
    turn: 0,
    index: 0,
  },
  players: [],
  fieldCounter: 1,
  confirmedFields: [],
  // turn: 0,
  currentPlayer: 1,
  index: 0,
  tableCards: [],
  activeCardsIDs: [],
  openCards: [],
};
function Home() {
  const [
    {
      activePage,
      numberOfCards,
      numberOfPlayers,
      minCards,
      player,
      players,
      fieldCounter,
      confirmedFields,
      // turn,
      // index,
      currentPlayer,
      tableCards,
      activeCardsIDs,
      openCards,
    },
    dispatch,
  ] = useReducer(reducer, initialState);

  // console.log(currentPlayer);
  // const [activePage, setActivePage] = useState("titlescreen");
  // const playersOpt = [2, 3, 4];
  // const [numberOfPlayers, setNumberOfPlayers] = useState(2);
  // const [numberOfCards, setNumberOfCards] = useState(0);
  // const minCards = [16, 24, 32, 40, 52];
  // const player = {};
  // const players = [];
  // const [player, setPlayer] = useState({});
  // const [players, setPlayers] = useState([]);
  // const [fieldCounter, setFieldCounter] = useState(1);
  // const [confirmedFields, setConfirmedFields] = useState([]);
  // const [score0, setScore0] = useState(0);
  // const [score1, setScore1] = useState(0);
  // const [score2, setScore2] = useState(0);
  // const [score3, setScore3] = useState(0);
  // const [turn, setTurn] = useState(0);
  // const [currentPlayer, setCurrentPlayer] = useState(0);
  // const scores = [score0, score1, score2, score3];

  // function handleChangeUsername(e, id) {
  //   setPlayer((prev) => ({
  //     ...prev,
  //     username: e.target.value,
  //     // currentPlayer: currentPlayer,
  //     score: 0,
  //     turn: turn,
  //     id: id,
  //   }));
  // }

  // function addPoints(currentPlayer, points) {
  //   setPlayers((prev) =>
  //     prev.map((player, id) =>
  //       id === currentPlayer
  //         ? { ...player, score: player.score + points }
  //         : player,
  //     ),
  //   );
  // }

  // function handleAddPlayers(e, id) {
  //   e.preventDefault();
  //   // console.log(id);
  //   // if (id === key) {
  //   setPlayers((prev) => [...prev, player]);
  //   setFieldCounter((count) => Math.min(count + 1, numberOfPlayers));
  //   setConfirmedFields((prev) => [...prev, id]);

  //   if (numberOfPlayers === confirmedFields.length + 1) {
  //     setActivePage("gamescreen");
  //   }
  // }

  // // function handleUsernameSubmit(e) {
  // //   e.preventDefault;
  // // }

  // function handleNumberOfCards(e) {
  //   setNumberOfCards(Number(e.target.value));
  // }

  // function handleSelectchange(e) {
  //   setNumberOfPlayers(Number(e.target.value));

  //   // console.log(e.target.value);
  // }

  // function handleSubmit(e) {
  //   e.preventDefault();
  //   setActivePage("how many cards");
  // }

  // function handleSubmitCards(e) {
  //   e.preventDefault();
  //   setActivePage("inputusernames");
  // }
  return (
    <div className="container">
      {activePage === "titlescreen" && <TitleScreen dispatch={dispatch} />}
      {activePage === "how many players" && (
        <HowManyPlayers
          dispatch={dispatch}
          numberOfPlayers={numberOfPlayers}
          // onSelectChange={handleSelectchange}
          // onhandleSubmit={handleSubmit}
        />
      )}
      {activePage === "how many cards" && (
        <HowManyCards
          dispatch={dispatch}
          numberOfPlayers={numberOfPlayers}
          // onSubmitCards={handleSubmitCards}
          // numberOfCards={numberOfCards}
          // onNumberOfCards={handleNumberOfCards}
          minCards={minCards}
          // setNumberOfCards={setNumberOfCards}
        />
      )}
      {activePage === "inputusernames" && (
        <InputUsernames
          dispatch={dispatch}
          // numberOfPlayers={numberOfPlayers}
          player={player}
          players={players}
          // onChangeUsername={handleChangeUsername}
          // onAddPlayers={handleAddPlayers}
          fieldCounter={fieldCounter}
          confirmedFields={confirmedFields}
        />
      )}
      {activePage === "gamescreen" && (
        <GameScreen
          dispatch={dispatch}
          numberOfCards={numberOfCards}
          numberOfPlayers={numberOfPlayers}
          player={player}
          players={players}
          currentPlayer={currentPlayer}
          tableCards={tableCards}
          activeCardsIDs={activeCardsIDs}
          openCards={openCards}
          // setCurrentPlayer={setCurrentPlayer}
          // onAddPoints={addPoints}
          // score0={score0}
          // setScore0={setScore0}
        />
      )}
    </div>
  );
}

export default Home;
