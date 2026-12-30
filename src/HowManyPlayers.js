function HowManyPlayers({ numberOfPlayers, onSelectChange, onhandleSubmit }) {
  // console.log(numberOfPlayers, typeof numberOfPlayers);
  return (
    <div className="how-many-players">
      <form className="players-form" onSubmit={(e) => onhandleSubmit(e)}>
        <label className="form-label">
          How many players are playing today?
        </label>
        <select
          className="form-options"
          value={numberOfPlayers}
          onChange={(e) => onSelectChange(e)}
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
