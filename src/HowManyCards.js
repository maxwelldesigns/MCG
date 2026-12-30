import { useEffect } from "react";

function HowManyCards({
  onSubmitCards,
  numberOfPlayers,
  numberOfCards,
  onNumberOfCards,
  minCards,
  setNumberOfCards,
}) {
  useEffect(function () {
    if (numberOfPlayers === 2) {
      setNumberOfCards(minCards[0]);
    } else if (numberOfPlayers === 3) {
      setNumberOfCards(minCards[1]);
    } else if (numberOfPlayers === 4) {
      setNumberOfCards(minCards[2]);
    }
  }, []);

  // console.log(numberOfCards, typeof numberOfCards);
  // console.log(numberOfPlayers, "number of players", typeof numberOfPlayers);
  return (
    <div className="how-many-cards">
      <form
        className="cards-form"
        onSubmit={(e) => {
          onSubmitCards(e);
        }}
      >
        <label className="form-label">
          How many cards do you want in the deck?
        </label>
        <select
          className="form-options"
          onChange={(e) => onNumberOfCards(e)}
          //   value={numberOfPlayers}
          //   onChange={(e) => onSelectChange(e)}
        >
          {/* {numberOfPlayers === 2 ? (
            <>
              {minCards.map((num) => (
                <option value={num} key={num}>
                  {num}
                </option>
              ))}
            </>
          ) : (
            <>
              {minCards.slice(1).map((num) => (
                <option value={num} key={num}>
                  {num}
                </option>
              ))}
            </>
          )} */}
          {numberOfPlayers === 2 && (
            <>
              {minCards.map((num) => (
                <option value={num} key={num}>
                  {num}
                </option>
              ))}
            </>
          )}
          {numberOfPlayers === 3 && (
            <>
              {minCards.slice(1).map((num) => (
                <option value={num} key={num}>
                  {num}
                </option>
              ))}
            </>
          )}
          {numberOfPlayers === 4 && (
            <>
              {minCards.slice(2).map((num) => (
                <option value={num} key={num}>
                  {num}
                </option>
              ))}
            </>
          )}
        </select>
        <button className="btn">Confirm</button>
      </form>
    </div>
  );
}

export default HowManyCards;
