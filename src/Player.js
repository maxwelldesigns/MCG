import currentPlayerTurn from "./currentplayericon.png";
import playerIcon from "./user-square.png";

function Player({ name, currentPlayer, score, turn, id, className }) {
  // console.log(turn);
  return (
    <div className={className}>
      <div className="name--and--current-turn">
        <PlayerName name={name} />
        <CurrentTurn id={id} currentPlayer={currentPlayer} />
      </div>

      <div className="icon-and-scores">
        <PlayerIcon />
        <ScoreAndTurns score={score} turn={turn} />
      </div>

      {/* <CurrentPlayerTimer /> */}
    </div>
  );
}

function PlayerName({ name }) {
  return <span className="player-name">{name}</span>;
}
function CurrentTurn({ id, currentPlayer }) {
  // console.log(id, currentPlayer);
  const isCurrent = id === currentPlayer;
  return (
    isCurrent && (
      <img src={currentPlayerTurn} alt="star icon" className="current-turn" />
    )
  );
}

function PlayerIcon() {
  return <img src={playerIcon} alt="player icon" />;
}

function ScoreAndTurns({ score, turn }) {
  // console.log(turn);
  return (
    <div className="score-and-turns">
      <p>Score: {score}</p>
      <p>Turns: {turn}</p>
    </div>
  );
}
export default Player;
