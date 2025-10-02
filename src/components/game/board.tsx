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
    nextSquares[i] = isXNext ? "X" : "O";
    onPlay(nextSquares);
  }

  return (
    <div className="bg-accent p-1.5 sm:p-2 rounded-xl shadow-lg">
      <div className="grid grid-cols-3 gap-1.5 sm:gap-2">
        {squares.map((square, i) => (
          <Square
            key={i}
            value={square}
            onSquareClick={() => handleClick(i)}
            isWinning={winningLine?.includes(i) ?? false}
          />
        ))}
      </div>
    </div>
  );
};
