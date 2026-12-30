import currentPlayerTurn from "./currentplayericon.png";
import playerIcon from "./user-square.png";

function Player({ name, currentPlayer, score, turn, id, className }) {
  return (
    <div className={className}>
      <div className="name--and--current-turn">
        <PlayerName name={name} />
        <CurrentTurn />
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
function CurrentTurn() {
  return (
    <img src={currentPlayerTurn} alt="star icon" className="current-turn" />
  );
}

function PlayerIcon() {
  return <img src={playerIcon} alt="player icon" />;
}

function ScoreAndTurns({ score, turn }) {
  return (
    <div className="score-and-turns">
      <p>Score: {score}</p>
      <p>Turns: {turn}</p>
    </div>
  );
}
export default Player;
