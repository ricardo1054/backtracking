"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

interface ControlPanelProps {
  n: number
  setN: (n: number) => void
  onSolve: () => void
  onAutoPlay: () => void
  onNextStep: () => void
  onPrevStep: () => void
  onReset: () => void
  isRunning: boolean
  isLoading: boolean
  hasSteps: boolean
  currentStep: number
  totalSteps: number
  speed: number
  setSpeed: (speed: number) => void
}

export default function ControlPanel({
  n,
  setN,
  onSolve,
  onAutoPlay,
  onNextStep,
  onPrevStep,
  onReset,
  isRunning,
  isLoading,
  hasSteps,
  currentStep,
  totalSteps,
  speed,
  setSpeed,
}: ControlPanelProps) {
  return (
    <Card className="bg-slate-700/50 border-slate-600/50 p-6 sticky top-8">
      <div className="space-y-4">
        {/* Entrada de Tamaño del Tablero */}
        <div>
          <label className="block text-sm font-semibold text-slate-200 mb-2">Tamaño del Tablero (N)</label>
          <div className="flex items-center gap-2">
            <input
              type="range"
              min="4"
              max="12"
              value={n}
              onChange={(e) => setN(Number.parseInt(e.target.value))}
              disabled={isLoading || isRunning}
              className="flex-1 h-2 bg-slate-600 rounded-lg appearance-none cursor-pointer"
            />
            <span className="text-lg font-bold text-blue-400 w-8 text-center">{n}</span>
          </div>
          <p className="text-xs text-slate-400 mt-1">Soluciones: {estimateSolutions(n)}</p>
        </div>

        {/* Botón Resolver */}
        <Button onClick={onSolve} disabled={isLoading || isRunning} className="w-full bg-blue-600 hover:bg-blue-700">
          {isLoading ? "Resolviendo..." : "Resolver Problema"}
        </Button>

        {/* Controles de Reproducción */}
        {hasSteps && (
          <div className="space-y-2 pt-2 border-t border-slate-600">
            {/* Control de Velocidad */}
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-2">Velocidad de Reproducción</label>
              <input
                type="range"
                min="50"
                max="1000"
                step="50"
                value={speed}
                onChange={(e) => setSpeed(Number.parseInt(e.target.value))}
                disabled={isRunning}
                className="w-full h-2 bg-slate-600 rounded-lg"
              />
              <p className="text-xs text-slate-400 mt-1">{speed}ms por paso</p>
            </div>

            <div className="flex gap-2">
              <Button
                onClick={onPrevStep}
                disabled={currentStep === 0 || isRunning}
                variant="outline"
                className="flex-1 text-xs bg-transparent"
              >
                ← Anterior
              </Button>
              <Button
                onClick={onNextStep}
                disabled={currentStep >= totalSteps - 1 || isRunning}
                variant="outline"
                className="flex-1 text-xs"
              >
                Siguiente →
              </Button>
            </div>

            <Button
              onClick={onAutoPlay}
              className={`w-full ${isRunning ? "bg-red-600 hover:bg-red-700" : "bg-green-600 hover:bg-green-700"}`}
            >
              {isRunning ? "⏸️ Pausar" : "▶️ Reproducción Automática"}
            </Button>

            <Button onClick={onReset} variant="outline" className="w-full bg-transparent">
              ↻ Reiniciar
            </Button>

            {/* Barra de Progreso */}
            <div className="bg-slate-600/50 rounded p-2">
              <div className="w-full bg-slate-700 rounded-full h-2 overflow-hidden mb-2">
                <div
                  className="bg-gradient-to-r from-blue-500 to-blue-400 h-full transition-all duration-300"
                  style={{ width: `${totalSteps > 0 ? (currentStep / totalSteps) * 100 : 0}%` }}
                />
              </div>
              <p className="text-xs font-semibold text-slate-200 text-center">
                {currentStep + 1} / {totalSteps}
              </p>
            </div>
          </div>
        )}
      </div>
    </Card>
  )
}

function estimateSolutions(n: number): number {
  const solutions: Record<number, number> = {
    4: 2,
    5: 10,
    6: 4,
    7: 40,
    8: 92,
    9: 352,
    10: 724,
    11: 2680,
    12: 14200,
  }
  return solutions[n] || 0
}
