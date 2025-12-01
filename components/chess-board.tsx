"use client"

import { useMemo } from "react"

interface ChessBoardProps {
  board: number[][]
  currentAction?: string | null
}

export default function ChessBoard({ board, currentAction }: ChessBoardProps) {
  const n = board.length

  const squareSize = useMemo(() => {
    return Math.min(400 / n, 60)
  }, [n])

  const getSquareClasses = (i: number, j: number, cell: number) => {
    const isLight = (i + j) % 2 === 0
    const hasQueen = cell === 1
    const isAttacked = cell === 2

    let classes = "flex items-center justify-center transition-all duration-300 font-bold "
    classes += isLight ? "bg-amber-50 hover:bg-amber-100" : "bg-amber-700 hover:bg-amber-600"

    if (hasQueen) {
      classes += " ring-4 ring-blue-500 ring-inset shadow-lg scale-105"
    } else if (isAttacked) {
      classes += " ring-4 ring-red-400 ring-inset"
    }

    return classes
  }

  return (
    <div className="flex flex-col items-center gap-6">
      <div
        className="inline-block shadow-2xl border-4 border-slate-400 rounded-lg overflow-hidden"
        style={{
          display: "grid",
          gridTemplateColumns: `repeat(${n}, ${squareSize}px)`,
          gap: "0px",
        }}
      >
        {board.map((row, i) =>
          row.map((cell, j) => {
            const hasQueen = cell === 1

            return (
              <div
                key={`${i}-${j}`}
                className={getSquareClasses(i, j, cell)}
                style={{
                  width: `${squareSize}px`,
                  height: `${squareSize}px`,
                  fontSize: `${squareSize * 0.5}px`,
                }}
              >
                {hasQueen && <span className="inline-block animate-pulse text-blue-600">♛</span>}
              </div>
            )
          }),
        )}
      </div>

      {/* Indicador de Acción Mejorado */}
      <div className="w-full max-w-xs">
        <div
          className={`text-center px-6 py-3 rounded-lg border-2 backdrop-blur-sm transition-all duration-300 ${
            !currentAction
              ? "bg-slate-600/30 border-slate-500/30"
              : currentAction === "colocar"
                ? "bg-blue-600/30 border-blue-500"
                : currentAction === "retroceso"
                  ? "bg-yellow-600/30 border-yellow-500"
                  : "bg-slate-600/30 border-slate-500"
          }`}
        >
          <p className="text-sm font-semibold">
            {currentAction === "colocar" && <span className="text-blue-300">👑 Colocando Reina</span>}
            {currentAction === "retroceso" && <span className="text-yellow-300">⏮️ Retrocediendo</span>}
            {!currentAction && <span className="text-slate-400">⏸️ Listo</span>}
          </p>
        </div>
      </div>

      {/* Leyenda */}
      <div className="text-xs text-slate-400 space-y-1">
        <p>♛ = Reina | Claro/Oscuro = Casillas del tablero</p>
      </div>
    </div>
  )
}
