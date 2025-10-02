"use client";

import { useState } from "react";
import { Board } from "./board";
import { Button } from "@/components/ui/button";
import { RotateCcw } from "lucide-react";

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

export default function TicTacToeGame() {
  const [history, setHistory] = useState([Array(9).fill(null)]);
  const [currentMove, setCurrentMove] = useState(0);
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
          三目並べ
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
        <Button onClick={resetGame} variant="outline" size="lg" className="flex-grow">
          <RotateCcw className="mr-2 h-5 w-5" />
          新しいゲーム
        </Button>
      </div>
    </div>
  );
}
