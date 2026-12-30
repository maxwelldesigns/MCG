import { useState } from "react";
import GameScreen from "./GameScreen";
import InputUsernames from "./InputUsernames";
import TitleScreen from "./TitleScreen";
import HowManyPlayers from "./HowManyPlayers";
import HowManyCards from "./HowManyCards";

function Home() {
  const [activePage, setActivePage] = useState("titlescreen");
  // const playersOpt = [2, 3, 4];
  const [numberOfPlayers, setNumberOfPlayers] = useState(2);
  const [numberOfCards, setNumberOfCards] = useState(0);
  const minCards = [16, 24, 32, 40, 52];
  // const player = {};
  // const players = [];
  const [player, setPlayer] = useState({});
  const [players, setPlayers] = useState([]);
  const [fieldCounter, setFieldCounter] = useState(1);
  const [confirmedFields, setConfirmedFields] = useState([]);
  // const [score0, setScore0] = useState(0);
  // const [score1, setScore1] = useState(0);
  // const [score2, setScore2] = useState(0);
  // const [score3, setScore3] = useState(0);
  const [turn, setTurn] = useState(0);
  const [currentPlayer, setCurrentPlayer] = useState(0);
  // const scores = [score0, score1, score2, score3];

  function handleChangeUsername(e, id) {
    setPlayer((prev) => ({
      ...prev,
      username: e.target.value,
      // currentPlayer: currentPlayer,
      score: 0,
      turn: turn,
      id: id,
    }));
  }

  function addPoints(currentPlayer, points) {
    setPlayers((prev) =>
      prev.map((player, id) =>
        id === currentPlayer
          ? { ...player, score: player.score + points }
          : player,
      ),
    );
  }

  function handleAddPlayers(e, id) {
    e.preventDefault();
    // console.log(id);
    // if (id === key) {
    setPlayers((prev) => [...prev, player]);
    setFieldCounter((count) => Math.min(count + 1, numberOfPlayers));
    setConfirmedFields((prev) => [...prev, id]);

    if (numberOfPlayers === confirmedFields.length + 1) {
      setActivePage("gamescreen");
    }
  }

  // function handleUsernameSubmit(e) {
  //   e.preventDefault;
  // }

  function handleNumberOfCards(e) {
    setNumberOfCards(Number(e.target.value));
  }

  function handleSelectchange(e) {
    setNumberOfPlayers(Number(e.target.value));

    // console.log(e.target.value);
  }

  function handleSubmit(e) {
    e.preventDefault();
    setActivePage("how many cards");
  }

  function handleSubmitCards(e) {
    e.preventDefault();
    setActivePage("inputusernames");
  }
  return (
    <div className="container">
      {activePage === "titlescreen" && (
        <TitleScreen onActivePage={setActivePage} />
      )}
      {activePage === "how many players" && (
        <HowManyPlayers
          numberOfPlayers={numberOfPlayers}
          onSelectChange={handleSelectchange}
          onhandleSubmit={handleSubmit}
        />
      )}
      {activePage === "how many cards" && (
        <HowManyCards
          numberOfPlayers={numberOfPlayers}
          onSubmitCards={handleSubmitCards}
          numberOfCards={numberOfCards}
          onNumberOfCards={handleNumberOfCards}
          minCards={minCards}
          setNumberOfCards={setNumberOfCards}
        />
      )}
      {activePage === "inputusernames" && (
        <InputUsernames
          numberOfPlayers={numberOfPlayers}
          player={player}
          players={players}
          onChangeUsername={handleChangeUsername}
          onAddPlayers={handleAddPlayers}
          fieldCounter={fieldCounter}
          confirmedFields={confirmedFields}
        />
      )}
      {activePage === "gamescreen" && (
        <GameScreen
          numberOfCards={numberOfCards}
          numberOfPlayers={numberOfPlayers}
          player={player}
          players={players}
          currentPlayer={currentPlayer}
          setCurrentPlayer={setCurrentPlayer}
          onAddPoints={addPoints}
          // score0={score0}
          // setScore0={setScore0}
        />
      )}
    </div>
  );
}

export default Home;
