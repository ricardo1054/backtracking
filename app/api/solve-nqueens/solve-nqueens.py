# api/solve-nqueens.py
from typing import List, Dict, Any, Set, Optional, Literal

from fastapi import FastAPI
from pydantic import BaseModel

app = FastAPI()


class SolveRequest(BaseModel):
    n: int


def computar_configuraciones_reinas(dimension: int) -> List[Dict[str, Any]]:
    """
    Algoritmo de backtracking para N-Reinas.
    Devuelve una lista de estados intermedios del tablero para animación.
    """
    movimientos: List[Dict[str, Any]] = []
    tablero: List[List[int]] = [[0] * dimension for _ in range(dimension)]
    columnas_ocupadas: Set[int] = set()
    diag_principal: Set[int] = set()
    diag_secundaria: Set[int] = set()

    def es_valida(fila: int, col: int) -> bool:
        # Misma idea que tu versión: columnas + diagonales controladas con sets
        if col in columnas_ocupadas:
            return False
        if (fila - col) in diag_principal:
            return False
        if (fila + col) in diag_secundaria:
            return False
        return True

    def backtrack(fila: int) -> None:
        # Caso base: se colocaron todas las reinas
        if fila == dimension:
            movimientos.append({
                "board": [fila_tablero[:] for fila_tablero in tablero],
                "step": len(movimientos),
                "action": "solucion",  # estado final
            })
            return

        for col in range(dimension):
            if es_valida(fila, col):
                # --- Colocar reina ---
                tablero[fila][col] = 1
                columnas_ocupadas.add(col)
                diag_principal.add(fila - col)
                diag_secundaria.add(fila + col)

                movimientos.append({
                    "board": [fila_tablero[:] for fila_tablero in tablero],
                    "step": len(movimientos),
                    "action": "colocar",
                    "position": [fila, col],
                })

                # Recurre a siguiente fila
                backtrack(fila + 1)

                # --- Retroceso (quitar reina) ---
                tablero[fila][col] = 0
                columnas_ocupadas.remove(col)
                diag_principal.remove(fila - col)
                diag_secundaria.remove(fila + col)

                movimientos.append({
                    "board": [fila_tablero[:] for fila_tablero in tablero],
                    "step": len(movimientos),
                    "action": "retroceso",
                    "position": [fila, col],
                })

    backtrack(0)
    return movimientos


@app.post("/")
def solve_nqueens(body: SolveRequest) -> Dict[str, Any]:
    """
    Endpoint POST /api/solve-nqueens

    Body: { "n": 4 }
    Respuesta: { "steps": [ { board, step, action, position? }, ... ] }
    """
    n = max(1, body.n)  # pequeño sanity check
    steps = computar_configuraciones_reinas(n)
    return {"steps": steps}
