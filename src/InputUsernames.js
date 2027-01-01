// import { useEffect, useState } from "react";

function InputUsernames({
  dispatch,
  numberOfPlayers,
  player,
  players,
  onChangeUsername,
  onAddPlayers,
  fieldCounter,
  confirmedFields,
}) {
  // useEffect(() => {
  //   setInputFields((prev) => (prev.length = numberOfPlayers));
  //   console.log(inputsFields.length);
  // }, []);

  console.log(player);
  console.log(players);
  // console.log(confirmedFields);
  // const inputs = [];
  // inputs.length = numberOfPlayers;
  return (
    <form className="input-usernames-form">
      <label className="form-label">What do you want as your username? </label>
      <div>
        {Array.from({ length: fieldCounter }, (_, i) => (
          <CreateInputFieldAndButtons
            dispatch={dispatch}
            key={i}
            id={i}
            // onChangeUsername={onChangeUsername}
            // onAddPlayers={onAddPlayers}
            isConfirmed={confirmedFields.includes(i)}
          />
        ))}
      </div>
    </form>

    // <>
    // </>
  );
}

export default InputUsernames;

function CreateInputFieldAndButtons({
  dispatch,
  onChangeUsername,
  onAddPlayers,
  isConfirmed,
  id,
}) {
  return (
    <div className="inputfield-container">
      <span className="game-counter">1 </span>
      <input
        id={id}
        className="inputfield-name"
        type="text"
        placeholder="What's your name"
        onChange={(e) =>
          dispatch({ type: "username change", payload: e.target.value })
        }
        disabled={isConfirmed}
      />
      <button
        id={id}
        className="btn btn-confirm"
        // onClick={(e) => {
        //   onAddPlayers(e, id);
        // }}
        onClick={(e) =>
          dispatch({ type: "add players", payload: { e: e, id: id } })
        }
        disabled={isConfirmed}
      >
        Confirm
      </button>
      {/* <button className="btn btn--drop-out">Drop out</button> */}
    </div>
  );
}
