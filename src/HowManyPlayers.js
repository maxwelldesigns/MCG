function HowManyPlayers({
  dispatch,
  numberOfPlayers,
  onSelectChange,
  onhandleSubmit,
}) {
  // console.log(numberOfPlayers, typeof numberOfPlayers);
  return (
    <div className="how-many-players">
      <form
        className="players-form"
        onSubmit={() => dispatch({ type: "how many cards" })}
      >
        <label className="form-label">
          How many players are playing today?
        </label>
        <select
          className="form-options"
          value={numberOfPlayers}
          onChange={(e) =>
            dispatch({ type: "no. players change", payload: e.target.value })
          }
          // onChange={() => dispatch({ type: "how many cards" })}
        >
          {Array.from({ length: 3 }, (_, i) => i + 2).map((num) => (
            <option value={num} key={num}>
              {num}
            </option>
          ))}
        </select>
        <button className="btn">Confirm</button>
      </form>
    </div>
  );
}

export default HowManyPlayers;
