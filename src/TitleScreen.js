function TitleScreen({ onActivePage }) {
  return (
    <div className="title-screen">
      <p className="welcome-message">Welcome to the</p>
      <h1>MEMORY CARD GAME</h1>
      <button
        className="start-btn"
        onClick={() => onActivePage("how many players")}
      >
        Start
      </button>
    </div>
  );
}

export default TitleScreen;
