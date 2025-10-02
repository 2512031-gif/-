"use client";

import { useState, useEffect } from "react";
import { Board } from "./board";
import { Button } from "@/components/ui/button";
import { RotateCcw } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";

type Difficulty = "easy" | "hard";

function calculateWinner(squares: Array<"X" | "O" | null>): number[] | null {
  const lines = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];
  for (let i = 0; i < lines.length; i++) {
    const [a, b, c] = lines[i];
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return lines[i];
    }
  }
  return null;
}

function findBestMove(
  squares: Array<"X" | "O" | null>,
  difficulty: Difficulty
): number {
  const emptySquares = squares
    .map((s, i) => (s === null ? i : -1))
    .filter((i) => i !== -1);

  if (difficulty === "easy") {
    // Easy: Make a random move
    const randomIndex = Math.floor(Math.random() * emptySquares.length);
    return emptySquares[randomIndex];
  }

  // Hard: Optimal strategy
  // Check for a winning move
  for (let i = 0; i < 9; i++) {
    if (!squares[i]) {
      const nextSquares = squares.slice();
      nextSquares[i] = "O";
      if (calculateWinner(nextSquares)) {
        return i;
      }
    }
  }

  // Check to block opponent's winning move
  for (let i = 0; i < 9; i++) {
    if (!squares[i]) {
      const nextSquares = squares.slice();
      nextSquares[i] = "X";
      if (calculateWinner(nextSquares)) {
        return i;
      }
    }
  }

  // Take the center if available
  if (!squares[4]) {
    return 4;
  }

  // Take a random available corner
  const corners = [0, 2, 6, 8];
  const availableCorners = corners.filter((i) => !squares[i]);
  if (availableCorners.length > 0) {
    return availableCorners[
      Math.floor(Math.random() * availableCorners.length)
    ];
  }

  // Take a random available side
  const sides = [1, 3, 5, 7];
  const availableSides = sides.filter((i) => !squares[i]);
  if (availableSides.length > 0) {
    return availableSides[Math.floor(Math.random() * availableSides.length)];
  }

  // Fallback, should not be reached in a normal game
  return emptySquares[0];
}

export default function TicTacToeGame() {
  const [history, setHistory] = useState([Array(9).fill(null)]);
  const [currentMove, setCurrentMove] = useState(0);
  const [difficulty, setDifficulty] = useState<Difficulty>("hard");
  const isXNext = currentMove % 2 === 0;
  const currentSquares = history[currentMove];
  const winningLine = calculateWinner(currentSquares);
  const winner = winningLine ? currentSquares[winningLine[0]] : null;
  const isDraw = !winner && currentSquares.every((square) => square !== null);

  function handlePlay(nextSquares: Array<"X" | "O" | null>) {
    const nextHistory = [...history.slice(0, currentMove + 1), nextSquares];
    setHistory(nextHistory);
    setCurrentMove(nextHistory.length - 1);
  }

  function resetGame() {
    setHistory([Array(9).fill(null)]);
    setCurrentMove(0);
  }

  useEffect(() => {
    if (!isXNext && !winner && !isDraw) {
      const computerMove = findBestMove(currentSquares, difficulty);
      const nextSquares = currentSquares.slice();
      nextSquares[computerMove] = "O";
      setTimeout(() => handlePlay(nextSquares), 500);
    }
  }, [currentMove, isXNext, winner, isDraw, currentSquares, history, difficulty]);

  let status;
  if (winner) {
    status = "勝者: " + winner;
  } else if (isDraw) {
    status = "引き分け！";
  } else {
    status = "次のプレイヤー: " + (isXNext ? "X" : "O");
  }

  return (
    <div className="flex flex-col items-center gap-6 p-4">
      <div className="text-center">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl font-headline">
          Noughts and Crosses
        </h1>
        <p className="mt-4 h-6 text-lg text-muted-foreground">{status}</p>
      </div>
      <Board
        isXNext={isXNext}
        squares={currentSquares}
        onPlay={handlePlay}
        winningLine={winningLine}
      />
      <div className="flex w-full max-w-sm items-center gap-4">
        <div className="flex flex-col items-start gap-2">
          <Label htmlFor="difficulty-select">難易度</Label>
          <Select
            value={difficulty}
            onValueChange={(value) => setDifficulty(value as Difficulty)}
          >
            <SelectTrigger id="difficulty-select" className="w-[120px]">
              <SelectValue placeholder="難易度を選択" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="easy">かんたん</SelectItem>
              <SelectItem value="hard">むずかしい</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <Button onClick={resetGame} variant="outline" size="lg" className="flex-grow">
          <RotateCcw className="mr-2 h-5 w-5" />
          新しいゲーム
        </Button>
      </div>
    </div>
  );
}
