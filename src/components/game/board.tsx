"use client";

import type { FC } from "react";
import { Square } from "./square";

type BoardProps = {
  squares: Array<"X" | "O" | null>;
  onPlay: (nextSquares: Array<"X" | "O" | null>) => void;
  isXNext: boolean;
  winningLine: number[] | null;
};

export const Board: FC<BoardProps> = ({
  squares,
  onPlay,
  isXNext,
  winningLine,
}) => {
  function handleClick(i: number) {
    if (squares[i] || winningLine) {
      return;
    }
    const nextSquares = squares.slice();
    if (isXNext) {
      nextSquares[i] = "X";
    } else {
      nextSquares[i] = "O";
    }
    onPlay(nextSquares);
  }

  return (
    <div className="bg-border rounded-xl shadow-lg overflow-hidden">
      <div className="grid grid-cols-3">
        {squares.map((square, i) => (
          <Square
            key={i}
            value={square}
            onSquareClick={() => handleClick(i)}
            isWinning={winningLine?.includes(i) ?? false}
            index={i}
          />
        ))}
      </div>
    </div>
  );
};
