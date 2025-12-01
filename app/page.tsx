"use client"

import { useState, useEffect } from "react"
import ChessBoard from "@/components/chess-board"
import ControlPanel from "@/components/control-panel"
import AlgorithmStats from "@/components/algorithm-stats"

interface BoardState {
  board: number[][]
  step: number
  action: "colocar" | "quitar" | "retroceso"
  position?: [number, number]
}

export default function Home() {
  const [n, setN] = useState(4)
  const [steps, setSteps] = useState<BoardState[]>([])
  const [currentStep, setCurrentStep] = useState(0)
  const [isRunning, setIsRunning] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [speed, setSpeed] = useState(300)

  const solveNQueens = async (boardSize: number) => {
    setIsLoading(true)
    setCurrentStep(0)
    setSteps([])
    setIsRunning(false)

    try {
      const response = await fetch("/api/solve-nqueens", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ n: boardSize }),
      })

      const data = await response.json()
      setSteps(data.steps || [])
      setCurrentStep(0)
    } catch (error) {
      console.error("Error resolviendo:", error)
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    if (!isRunning || steps.length === 0) return

    const timer = setTimeout(() => {
      setCurrentStep((prev) => {
        if (prev >= steps.length - 1) {
          setIsRunning(false)
          return prev
        }
        return prev + 1
      })
    }, speed)

    return () => clearTimeout(timer)
  }, [isRunning, currentStep, steps.length, speed])

  const getCurrentBoard = (): number[][] => {
    if (steps.length === 0) {
      return Array(n)
        .fill(null)
        .map(() => Array(n).fill(0))
    }
    return (
      steps[currentStep]?.board ||
      Array(n)
        .fill(null)
        .map(() => Array(n).fill(0))
    )
  }

  const getCurrentAction = () => {
    return steps[currentStep]?.action || null
  }

  const handleAutoPlay = () => {
    setIsRunning(!isRunning)
  }

  const handleNextStep = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1)
    }
  }

  const handlePrevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1)
    }
  }

  const handleReset = () => {
    setCurrentStep(0)
    setIsRunning(false)
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-8">
      <div className="max-w-7xl mx-auto">
        {/* Encabezado */}
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold text-white mb-2">Visualizador de Backtracking: N-Reinas</h1>
          <p className="text-slate-400">
            Observa cómo el algoritmo explora soluciones y retrocede cuando encuentra un camino sin salida
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Tablero Principal */}
          <div className="lg:col-span-2">
            <div className="bg-slate-700/50 backdrop-blur-sm rounded-lg p-6 border border-slate-600/50">
              <ChessBoard board={getCurrentBoard()} currentAction={getCurrentAction()} />
            </div>
          </div>

          {/* Panel de Control */}
          <div className="space-y-4">
            <ControlPanel
              n={n}
              setN={setN}
              onSolve={() => solveNQueens(n)}
              onAutoPlay={handleAutoPlay}
              onNextStep={handleNextStep}
              onPrevStep={handlePrevStep}
              onReset={handleReset}
              isRunning={isRunning}
              isLoading={isLoading}
              hasSteps={steps.length > 0}
              currentStep={currentStep}
              totalSteps={steps.length}
              speed={speed}
              setSpeed={setSpeed}
            />

            {/* Estadísticas */}
            <AlgorithmStats
              currentStep={currentStep}
              totalSteps={steps.length}
              boardSize={n}
              currentAction={getCurrentAction()}
            />
          </div>
        </div>
      </div>
    </main>
  )
}
