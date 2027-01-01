// import { useState } from "react";
import { useEffect } from "react";

import Player from "./Player";
// import PropTypes from "prop-types";

import concealedCard from "./Cards/concealed-card.png";
import cardA from "./Cards/A.png";
import card2 from "./Cards/2.png";
import card3 from "./Cards/3.png";
import card4 from "./Cards/4.png";
import card5 from "./Cards/5.png";
import card6 from "./Cards/6.png";
import card7 from "./Cards/7.png";
import card8 from "./Cards/8.png";
import card9 from "./Cards/9.png";
import card10 from "./Cards/10.png";
import cardJ from "./Cards/J.png";
import cardQ from "./Cards/Q.png";
import cardK from "./Cards/K.png";

const cardsArr = [
  { id: 1, title: cardA },
  { id: 2, title: card2 },
  { id: 3, title: card3 },
  { id: 4, title: card4 },
  { id: 5, title: card5 },
  { id: 6, title: card6 },
  { id: 7, title: card7 },
  { id: 8, title: card8 },
  { id: 9, title: card9 },
  { id: 10, title: card10 },
  { id: 11, title: cardJ },
  { id: 12, title: cardQ },
  { id: 13, title: cardK },
];

// console.log(cardsArr);

function GameScreen({
  dispatch,
  cards,
  numberOfPlayers,
  numberOfCards,
  players,
  currentPlayer,
  setCurrentPlayer,
  player,
  tableCards,
  activeCardsIDs,
  openCards,
  score0,
  setScore0,
  onAddPoints,
}) {
  // console.log(currentPlayer);
  // console.log(numberOfCards, typeof numberOfCards, "gamescreen");
  // console.log(numberOfPlayers, typeof numberOfPlayers, "gamescreen");
  // console.log("PLAYERSSSSSSS", players);
  // console.log("player at _", players[currentPlayer].id);
  // console.log("current player", currentPlayer);
  // console.log("player id", player.id);

  return (
    <div className="game-screen">
      <div>
        {/* <Player />
        <Player /> */}
        <InsertPlayers
          players={players}
          currentPlayer={currentPlayer}
          // score={score0}
        />
      </div>
      <Table
        numberOfCards={numberOfCards}
        currentPlayer={currentPlayer}
        numberOfPlayers={numberOfPlayers}
        setCurrentPlayer={setCurrentPlayer}
        player={player}
        players={players}
        tableCards={tableCards}
        dispatch={dispatch}
        activeCardsIDs={activeCardsIDs}
        openCards={openCards}
        // score0={score0}
        // setScore0={setScore0}
        // onAddPoints={onAddPoints}
      >
        {/* <ColumnOfCards>
          <Card cards={cards} />
          </ColumnOfCards> */}
      </Table>
      {/* <div className="player-container">
        <Player />
        <Player />
      </div> */}
    </div>
  );
}

function InsertPlayers({ players, currentPlayer, score }) {
  return (
    <div className="player-container">
      {players.map((obj, i) => {
        // console.log(obj.turn);
        const isCurrentPlayer = obj.index === currentPlayer;
        return (
          <Player
            key={obj.username}
            name={obj.username}
            // currentPlayer={obj.currentPlayer}
            id={obj.index}
            score={obj.score}
            turn={obj.turn}
            currentPlayer={currentPlayer}
            className={isCurrentPlayer ? "player" : "inactive--player"}
          />
        );
      })}
    </div>
  );
}

function Table({
  dispatch,
  numberOfCards,
  currentPlayer,
  numberOfPlayers,
  setCurrentPlayer,
  tableCards,
  activeCardsIDs,
  openCards,
  players,
  player,
  score0,
  setScore0,
  onAddPoints,
}) {
  // const [randomCards, setRandomCards] = useState([]);
  // const [openCards, setOpenCard] = useState([]);
  // const [activeCardIds, setActiveCardIds] = useState([]);
  // const [matchedCards, setMatchedCards] = useState([]);

  // players.map((obj) => {
  //   const isCurrentPlayer = currentPlayer === obj.id ? true : false;
  // });

  console.log("tableCards", tableCards);

  // console.log("Last card", activeCardIds?.at(-1));

  // console.log("first card", activeCardIds[0]);

  console.log("Active card", activeCardsIDs);
  console.log("Opened card", openCards);
  console.log("current player", currentPlayer);

  useEffect(() => {
    // console.log("Score0", score0);

    const rndmArr = Array.from(
      { length: numberOfCards },
      (_, i) => cardsArr[Math.floor(Math.random() * cardsArr.length)],
    );
    console.log(rndmArr);

    // setRandomCards((prev) => [...prev, ...rndmArr]);
    dispatch({ type: "set table", payload: rndmArr });
  }, [numberOfCards, dispatch]);

  const cards = tableCards.map((card, i) => {
    // const isActive = activeCardsIDs.includes(card.id);
    const isOpened = openCards?.includes(i);
    // const isMatched = matchedCards.includes(i);

    return (
      <div
        key={i}
        onClick={() => {
          // First index in the open cards array is not equal to the current one (second index)
          const isWrong = openCards[0] !== i;

          // First id in the active cards array is equal to the current one (second id)
          const isCorrect = activeCardsIDs[0] === card.id;

          // Always add the current id and index to their respective arrays
          // setActiveCardIds((prev) => [...prev, card.id]);
          // setOpenCard((prev) => [...prev, i]);
          dispatch({ type: "active card", payload: card.id });
          dispatch({ type: "open card", payload: i });

          // Then on the second click of a card check for right and wrong
          // Match
          if (activeCardsIDs.length === 1 && isCorrect) {
            console.log("correct");

            // Add score

            // if (currentPlayer === players[currentPlayer].id) {
            //   setScore0((prev) => (isCorrect ? prev + 10 : prev));
            // } else console.log("nah buddy");
            // onAddPoints(currentPlayer, 10);
            dispatch({
              type: "add points",
              payload: 10,
            });

            // setCurrentPlayer((prev) =>
            //   prev < numberOfPlayers - 1 ? prev + 1 : 0,
            // );

            // After a while change the arrays back to default
            setTimeout(() => dispatch({ type: "reset active card" }), 1000);
            setTimeout(() => dispatch({ type: "reset open card" }), 1000);

            dispatch({ type: "add turns", payload: 1 });

            // Not a match
          } else if (activeCardsIDs.length === 1 && isWrong) {
            console.log("wrong");

            // After a while change the arrays back to default
            setTimeout(() => dispatch({ type: "reset active card" }), 1000);
            setTimeout(() => dispatch({ type: "reset open card" }), 1000);

            dispatch({ type: "add turns", payload: 1 });
            dispatch({ type: "switch current player" });
          }
        }}
      >
        <ShowCardSide card={card.title} isActive={isOpened} num={card.id} />
      </div>
    );
  });

  return <div className="table">{cards}</div>;
}

export default GameScreen;

const ShowCardSide = ({ card, isActive, num }) => {
  return (
    <div>
      {isActive ? (
        <img src={card} alt="front of the card" className="revealed-card" />
      ) : (
        <>
          {/* {num} */}
          <img
            src={concealedCard}
            alt="back of a card"
            className="concealed-card"
          />
        </>
      )}
    </div>
  );
};
