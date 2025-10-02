"use client";

import { useState, useEffect } from "react";
import { Board } from "./board";
import { Button } from "@/components/ui/button";
import { RotateCcw } from "lucide-react";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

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

function findBestMove(squares: Array<"X" | "O" | null>): number {
  let bestVal = -1000;
  let bestMove = -1;

  for (let i = 0; i < 9; i++) {
    if (squares[i] === null) {
      squares[i] = "O";
      let moveVal = minimax(squares, 0, false);
      squares[i] = null;
      if (moveVal > bestVal) {
        bestMove = i;
        bestVal = moveVal;
      }
    }
  }
  return bestMove;
}

function minimax(
  squares: Array<"X" | "O" | null>,
  depth: number,
  isMax: boolean
): number {
  const winner = calculateWinner(squares);
  if (winner) {
    const winnerSymbol = squares[winner[0]];
    return winnerSymbol === "O" ? 10 - depth : depth - 10;
  }

  if (squares.every((square) => square !== null)) {
    return 0;
  }

  if (isMax) {
    let best = -1000;
    for (let i = 0; i < 9; i++) {
      if (squares[i] === null) {
        squares[i] = "O";
        best = Math.max(best, minimax(squares, depth + 1, !isMax));
        squares[i] = null;
      }
    }
    return best;
  } else {
    let best = 1000;
    for (let i = 0; i < 9; i++) {
      if (squares[i] === null) {
        squares[i] = "X";
        best = Math.min(best, minimax(squares, depth + 1, !isMax));
        squares[i] = null;
      }
    }
    return best;
  }
}

export default function TicTacToeGame() {
  const [history, setHistory] = useState([Array(9).fill(null)]);
  const [currentMove, setCurrentMove] = useState(0);
  const [difficulty, setDifficulty] = useState<Difficulty>("easy");
  const isXNext = currentMove % 2 === 0;
  const currentSquares = history[currentMove];
  const winningLine = calculateWinner(currentSquares);
  const winner = winningLine ? currentSquares[winningLine[0]] : null;
  const isDraw = !winner && currentSquares.every((square) => square !== null);

  useEffect(() => {
    if (!isXNext && !winner && !isDraw) {
      const timeout = setTimeout(() => {
        const nextSquares = currentSquares.slice();
        let move;
        if (difficulty === "hard") {
          move = findBestMove(nextSquares);
        } else {
          const availableMoves = [];
          for (let i = 0; i < nextSquares.length; i++) {
            if (nextSquares[i] === null) {
              availableMoves.push(i);
            }
          }
          move =
            availableMoves[Math.floor(Math.random() * availableMoves.length)];
        }
        if (move !== -1) {
          nextSquares[move] = "O";
          handlePlay(nextSquares);
        }
      }, 500);
      return () => clearTimeout(timeout);
    }
  }, [currentMove, isXNext, winner, isDraw, difficulty, currentSquares]);

  function handlePlay(nextSquares: Array<"X" | "O" | null>) {
    const nextHistory = [...history.slice(0, currentMove + 1), nextSquares];
    setHistory(nextHistory);
    setCurrentMove(nextHistory.length - 1);
  }

  function handleSquareClick(i: number) {
    if (currentSquares[i] || winner || !isXNext) {
      return;
    }
    const nextSquares = currentSquares.slice();
    nextSquares[i] = "X";
    handlePlay(nextSquares);
  }

  function resetGame() {
    setHistory([Array(9).fill(null)]);
    setCurrentMove(0);
  }

  let status;
  if (winner) {
    status = winner === "X" ? "あなたの勝ち！" : "コンピューターの勝ち！";
  } else if (isDraw) {
    status = "引き分け！";
  } else {
    status = "あなたの番です";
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
        onPlay={(squares) => {
          const index = squares.findIndex(
            (val, i) => val !== currentSquares[i]
          );
          if (index !== -1) handleSquareClick(index);
        }}
        winningLine={winningLine}
      />

      <div className="flex w-full max-w-sm items-center justify-center gap-4">
        <RadioGroup
          defaultValue="easy"
          onValueChange={(value: Difficulty) => setDifficulty(value)}
          className="flex items-center gap-4"
        >
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="easy" id="easy" />
            <Label htmlFor="easy">かんたん</Label>
          </div>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="hard" id="hard" />
            <Label htmlFor="hard">むずかしい</Label>
          </div>
        </RadioGroup>
      </div>

      <div className="flex w-full max-w-sm items-center gap-4">
        <Button onClick={resetGame} variant="outline" size="lg" className="flex-grow">
          <RotateCcw className="mr-2 h-5 w-5" />
          新しいゲーム
        </Button>
      </div>
    </div>
  );
}
