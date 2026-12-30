import { useState, useEffect } from "react";

export function useSetPlayerScore(isCorrect, currentPlayer, players) {
  const [score0, setScore0] = useState(0);
  const [score1, setScore1] = useState(0);
  const [score2, setScore2] = useState(0);
  const [score3, setScore3] = useState(0);
  const scores = [setScore0, setScore1, setScore2, setScore3];
  const [player, setPlayer] = useState({});

  useEffect(
    function () {
      if (currentPlayer === players[currentPlayer].id) {
        // setScore0((prev) => (isCorrect ? prev + 10 : prev));
        
        }
      } else console.log("nah buddy");
    },
    [isCorrect, currentPlayer, players],
  );
}
