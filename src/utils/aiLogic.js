import { checkWinner } from "./gameLogic";

const getEmpty = (board) =>
    board.reduce((acc, sq, idx) => (sq === "" ? [...acc, idx] : acc), []);

export const findBestMove = (board, difficulty) => {
    const empty = getEmpty(board);
    if (empty.length === 0) return -1;

    if (difficulty === "easy") {
        return empty[Math.floor(Math.random() * empty.length)];
    }

    // Try to win immediately
    for (const i of empty) {
        board[i] = "o";
        if (checkWinner(board) === "o") { board[i] = ""; return i; }
        board[i] = "";
    }

    if (difficulty === "medium" && Math.random() < 0.5) {
        return empty[Math.floor(Math.random() * empty.length)];
    }

    // Block player from winning
    for (const i of empty) {
        board[i] = "x";
        if (checkWinner(board) === "x") { board[i] = ""; return i; }
        board[i] = "";
    }

    // Prefer center, corners, then edges
    for (const i of [4, 0, 2, 6, 8, 1, 3, 5, 7]) {
        if (board[i] === "") return i;
    }

    return empty[0];
};
