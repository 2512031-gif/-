"use client";

import { X, Circle } from "lucide-react";
import { cn } from "@/lib/utils";

type SquareProps = {
  value: "X" | "O" | null;
  onSquareClick: () => void;
  isWinning: boolean;
  index: number;
};

export function Square({ value, onSquareClick, isWinning, index }: SquareProps) {
  const borderClasses: { [key: number]: string } = {
    0: "border-r border-b",
    1: "border-r border-b",
    2: "border-b",
    3: "border-r border-b",
    4: "border-r border-b",
    5: "border-b",
    6: "border-r",
    7: "border-r",
    8: "",
  };

  return (
    <button
      onClick={onSquareClick}
      className={cn(
        "flex h-24 w-24 items-center justify-center bg-background transition-colors duration-300 sm:h-28 sm:w-28",
        "border-border",
        borderClasses[index],
        !value && "cursor-pointer hover:bg-accent",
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
