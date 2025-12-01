import { type NextRequest, NextResponse } from "next/server"

interface BoardState {
  board: number[][]
  step: number
  action: "colocar" | "quitar" | "retroceso"
  position?: [number, number]
}

class NQueensSolver {
  n: number
  board: number[][]
  steps: BoardState[] = []
  stepCount = 0

  constructor(n: number) {
    this.n = n
    this.board = Array(n)
      .fill(null)
      .map(() => Array(n).fill(0))
  }

  isSafe(row: number, col: number): boolean {
    // Verificar columna
    for (let i = 0; i < row; i++) {
      if (this.board[i][col] === 1) return false
    }

    // Verificar diagonal superior izquierda
    for (let i = row - 1, j = col - 1; i >= 0 && j >= 0; i--, j--) {
      if (this.board[i][j] === 1) return false
    }

    // Verificar diagonal superior derecha
    for (let i = row - 1, j = col + 1; i >= 0 && j < this.n; i--, j++) {
      if (this.board[i][j] === 1) return false
    }

    return true
  }

  recordStep(action: "colocar" | "quitar" | "retroceso", row?: number, col?: number) {
    this.steps.push({
      board: this.board.map((r) => [...r]),
      step: this.stepCount++,
      action,
      position: row !== undefined && col !== undefined ? [row, col] : undefined,
    })
  }

  solve(row = 0): boolean {
    // Caso base: todas las reinas colocadas
    if (row === this.n) {
      this.recordStep("colocar")
      return true
    }

    // Intentar colocar reina en cada columna de la fila actual
    for (let col = 0; col < this.n; col++) {
      if (this.isSafe(row, col)) {
        // Colocar reina
        this.board[row][col] = 1
        this.recordStep("colocar", row, col)

        if (this.solve(row + 1)) {
          return true
        }

        // Quitar reina (retroceso)
        this.board[row][col] = 0
        this.recordStep("retroceso", row, col)
      }
    }

    return false
  }

  getSteps(): BoardState[] {
    return this.steps
  }
}

export async function POST(request: NextRequest) {
  try {
    const { n } = await request.json()

    // Validar entrada
    if (typeof n !== "number" || n < 4 || n > 12) {
      return NextResponse.json({ error: "N debe estar entre 4 y 12" }, { status: 400 })
    }

    const solver = new NQueensSolver(n)
    solver.solve()
    const steps = solver.getSteps()

    return NextResponse.json({
      steps,
      totalSteps: steps.length,
      boardSize: n,
    })
  } catch (error) {
    console.error("Error en el solucionador:", error)
    return NextResponse.json({ error: "Error al resolver el problema" }, { status: 500 })
  }
}
