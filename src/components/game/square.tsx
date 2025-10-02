"use client";

import { X, Circle } from "lucide-react";
import { cn } from "@/lib/utils";

type SquareProps = {
  value: "X" | "O" | null;
  onSquareClick: () => void;
  isWinning: boolean;
};

export function Square({ value, onSquareClick, isWinning }: SquareProps) {
  return (
    <button
      onClick={onSquareClick}
      className={cn(
        "flex h-24 w-24 items-center justify-center rounded-lg bg-secondary/50 transition-colors duration-300 sm:h-28 sm:w-28",
        !value && "cursor-pointer hover:bg-secondary",
        isWinning && "bg-primary/20",
        "focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 focus:ring-offset-background"
      )}
      disabled={!!value}
      aria-label={`Square ${value ? `is ${value}` : "is empty"}`}
    >
      {value === "X" && (
        <X className="h-16 w-16 animate-in fade-in zoom-in-50 text-blue-400 stroke-[3]" />
      )}
      {value === "O" && (
        <Circle className="h-14 w-14 animate-in fade-in zoom-in-50 text-red-400 stroke-[3]" />
      )}
    </button>
  );
}
