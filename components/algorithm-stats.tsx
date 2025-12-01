"use client"

import { Card } from "@/components/ui/card"

interface AlgorithmStatsProps {
  currentStep: number
  totalSteps: number
  boardSize: number
  currentAction?: string | null
}

export default function AlgorithmStats({ currentStep, totalSteps, boardSize, currentAction }: AlgorithmStatsProps) {
  const complexity = boardSize > 8 ? "O(N!) ~94ms+" : `O(N!) ~${boardSize * 15}ms`

  return (
    <Card className="bg-slate-700/50 border-slate-600/50 p-5 space-y-4">
      {/* Estado */}
      <div className="bg-slate-600/30 rounded-lg p-3">
        <p className="text-xs text-slate-400 uppercase tracking-widest mb-1 font-semibold">Estado</p>
        <p className="text-base font-bold text-slate-100">
          {currentAction === "colocar" && "👑 Colocando Reina"}
          {currentAction === "retroceso" && "⏮️ Retrocediendo"}
          {!currentAction && "⏸️ Esperando"}
        </p>
      </div>

      {/* Progreso */}
      <div className="space-y-2">
        <p className="text-xs text-slate-400 uppercase tracking-widest font-semibold">Progreso</p>
        <div className="space-y-1">
          <div className="w-full bg-slate-700/70 rounded-full h-2 overflow-hidden">
            <div
              className="bg-gradient-to-r from-green-500 to-emerald-400 h-full transition-all duration-200"
              style={{ width: `${totalSteps > 0 ? (currentStep / totalSteps) * 100 : 0}%` }}
            />
          </div>
          <p className="text-xs text-slate-300 font-mono">
            {currentStep} / {totalSteps} pasos
          </p>
        </div>
      </div>

      {/* Información del Algoritmo */}
      <div className="space-y-2 pt-2 border-t border-slate-600">
        <p className="text-xs text-slate-400 uppercase tracking-widest font-semibold">Algoritmo</p>
        <div className="grid grid-cols-2 gap-2 text-xs">
          <div className="bg-slate-600/40 p-2 rounded">
            <p className="text-slate-400">Tamaño del Tablero</p>
            <p className="font-mono font-bold text-blue-400">
              {boardSize}×{boardSize}
            </p>
          </div>
          <div className="bg-slate-600/40 p-2 rounded">
            <p className="text-slate-400">Complejidad</p>
            <p className="font-mono font-bold text-amber-400">O(N!)</p>
          </div>
        </div>
      </div>

      {/* Características */}
      <div className="space-y-1 text-xs">
        <p className="text-slate-400 uppercase tracking-widest font-semibold">Características</p>
        <ul className="space-y-0.5 text-slate-400">
          <li>✓ Backtracking Recursivo</li>
          <li>✓ Reproducción paso a paso</li>
          <li>✓ Control de velocidad variable</li>
        </ul>
      </div>
    </Card>
  )
}
