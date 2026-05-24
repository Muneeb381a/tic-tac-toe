import { useState, useEffect } from "react";
import { checkWinner, checkEndTheGame } from "../utils/gameLogic";
import { findBestMove } from "../utils/aiLogic";

export const useTicTacToe = () => {
    const [squares, setSquares] = useState(Array(9).fill(""));
    const [turn, setTurn] = useState("x");
    const [winner, setWinner] = useState(null);
    const [isAiMode, setIsAiMode] = useState(false);
    const [difficulty, setDifficulty] = useState("easy");
    const [isAiThinking, setIsAiThinking] = useState(false);
    const [scores, setScores] = useState({ x: 0, o: 0, draw: 0 });

    const updateSquares = (ind) => {
        if (squares[ind] || winner || isAiThinking || (isAiMode && turn === "o")) return;

        const s = [...squares];
        s[ind] = turn;
        setSquares(s);

        const w = checkWinner(s);
        if (w) {
            setWinner(w);
            setScores((prev) => ({ ...prev, [w]: prev[w] + 1 }));
        } else if (checkEndTheGame(s)) {
            setWinner("draw");
            setScores((prev) => ({ ...prev, draw: prev.draw + 1 }));
        } else {
            setTurn(turn === "x" ? "o" : "x");
        }
    };

    useEffect(() => {
        if (!isAiMode || turn !== "o" || winner || isAiThinking) return;

        setIsAiThinking(true);
        const timer = setTimeout(() => {
            const bestMove = findBestMove([...squares], difficulty);
            if (bestMove !== -1) {
                const s = [...squares];
                s[bestMove] = "o";
                setSquares(s);

                const w = checkWinner(s);
                if (w) {
                    setWinner(w);
                    setScores((prev) => ({ ...prev, [w]: prev[w] + 1 }));
                } else if (checkEndTheGame(s)) {
                    setWinner("draw");
                    setScores((prev) => ({ ...prev, draw: prev.draw + 1 }));
                } else {
                    setTurn("x");
                }
            }
            setIsAiThinking(false);
        }, 500);

        return () => clearTimeout(timer);
    }, [turn, isAiMode, winner]);

    const resetGame = () => {
        setSquares(Array(9).fill(""));
        setTurn("x");
        setWinner(null);
        setIsAiThinking(false);
    };

    const resetScores = () => {
        setScores({ x: 0, o: 0, draw: 0 });
        resetGame();
    };

    const toggleAiMode = () => {
        setIsAiMode((prev) => !prev);
        resetGame();
    };

    const changeDifficulty = () => {
        const levels = ["easy", "medium", "hard"];
        setDifficulty((prev) => levels[(levels.indexOf(prev) + 1) % levels.length]);
        resetGame();
    };

    return {
        squares,
        turn,
        winner,
        isAiMode,
        difficulty,
        isAiThinking,
        scores,
        updateSquares,
        resetGame,
        resetScores,
        toggleAiMode,
        changeDifficulty,
    };
};
