function Timer() {
  //   const logoutTimer = setInterval(tick, 1000);

  return <div>{/* <Tick /> */}</div>;
}

function formatTime(totalSeconds) {
  const mins = String(Math.floor(totalSeconds / 60)).padStart(2, "0");
  const secs = String(totalSeconds % 60).padStart(2, "0");
  return `${mins}:${secs}`;
}

export default Timer;
