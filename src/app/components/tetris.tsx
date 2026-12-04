"use client"

import { type KeyboardEvent as ReactKeyboardEvent, useCallback, useEffect, useRef, useState } from "react"
import { Play, Pause, RotateCw, ChevronLeft, ChevronRight, ChevronDown, ChevronsDown } from "lucide-react"

const COLS = 10
const ROWS = 20

const SHAPES: Record<string, number[][]> = {
  I: [[0,0,0,0],[1,1,1,1],[0,0,0,0],[0,0,0,0]],
  J: [[1,0,0],[1,1,1],[0,0,0]],
  L: [[0,0,1],[1,1,1],[0,0,0]],
  O: [[1,1],[1,1]],
  S: [[0,1,1],[1,1,0],[0,0,0]],
  T: [[0,1,0],[1,1,1],[0,0,0]],
  Z: [[1,1,0],[0,1,1],[0,0,0]],
}
const COLORS = ["transparent", "#22d3ee", "#60a5fa", "#fb923c", "#facc15", "#4ade80", "#c084fc", "#f87171"]
const KEYS = Object.keys(SHAPES)
const COLOR_INDEX: Record<string, number> = { I: 1, J: 2, L: 3, O: 4, S: 5, T: 6, Z: 7 }

type Piece = { shape: number[][]; color: number; row: number; col: number }

function emptyBoard(): number[][] {
  return Array.from({ length: ROWS }, () => Array(COLS).fill(0))
}
function randomPiece(): Piece {
  const key = KEYS[(Math.random() * KEYS.length) | 0]
  const shape = SHAPES[key].map((r) => [...r])
  return { shape, color: COLOR_INDEX[key], row: 0, col: ((COLS - shape[0].length) / 2) | 0 }
}
function rotate(shape: number[][]): number[][] {
  const n = shape.length
  const res = Array.from({ length: n }, () => Array(n).fill(0))
  for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) res[c][n - 1 - r] = shape[r][c]
  return res
}
function collides(board: number[][], piece: Piece, offR = 0, offC = 0, shape?: number[][]): boolean {
  const s = shape ?? piece.shape
  for (let r = 0; r < s.length; r++) {
    for (let c = 0; c < s[r].length; c++) {
      if (!s[r][c]) continue
      const nr = piece.row + r + offR
      const nc = piece.col + c + offC
      if (nc < 0 || nc >= COLS || nr >= ROWS) return true
      if (nr >= 0 && board[nr][nc]) return true
    }
  }
  return false
}

export function TetrisGame() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [cell, setCell] = useState(16)
  const [score, setScore] = useState(0)
  const [lines, setLines] = useState(0)
  const [running, setRunning] = useState(false)
  const [gameOver, setGameOver] = useState(false)
  const [started, setStarted] = useState(false)

  const boardRef = useRef<number[][]>(emptyBoard())
  const pieceRef = useRef<Piece>(randomPiece())
  const rafRef = useRef<number>(0)
  const lastRef = useRef<number>(0)
  const accRef = useRef<number>(0)
  const runningRef = useRef(false)

  useEffect(() => {
    const compute = () => {
      const w = Math.min(window.innerWidth - 48, 260)
      setCell(Math.max(12, Math.floor(w / COLS)))
    }
    compute()
    window.addEventListener("resize", compute)
    return () => window.removeEventListener("resize", compute)
  }, [])

  const draw = useCallback(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return
    const board = boardRef.current
    const piece = pieceRef.current
    ctx.clearRect(0, 0, canvas.width, canvas.height)

    const paint = (r: number, c: number, colorIdx: number) => {
      if (colorIdx === 0) return
      const x = c * cell, y = r * cell
      ctx.fillStyle = COLORS[colorIdx]
      ctx.fillRect(x + 1, y + 1, cell - 2, cell - 2)
      ctx.fillStyle = "rgba(255,255,255,0.18)"
      ctx.fillRect(x + 1, y + 1, cell - 2, 3)
    }

    ctx.strokeStyle = "rgba(255,255,255,0.05)"
    ctx.lineWidth = 1
    for (let r = 0; r <= ROWS; r++) { ctx.beginPath(); ctx.moveTo(0, r * cell); ctx.lineTo(COLS * cell, r * cell); ctx.stroke() }
    for (let c = 0; c <= COLS; c++) { ctx.beginPath(); ctx.moveTo(c * cell, 0); ctx.lineTo(c * cell, ROWS * cell); ctx.stroke() }

    for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) paint(r, c, board[r][c])
    for (let r = 0; r < piece.shape.length; r++)
      for (let c = 0; c < piece.shape[r].length; c++)
        if (piece.shape[r][c]) paint(piece.row + r, piece.col + c, piece.color)
  }, [cell])

  const lockAndNext = useCallback(() => {
    const board = boardRef.current
    const piece = pieceRef.current
    for (let r = 0; r < piece.shape.length; r++)
      for (let c = 0; c < piece.shape[r].length; c++)
        if (piece.shape[r][c] && piece.row + r >= 0) board[piece.row + r][piece.col + c] = piece.color

    let cleared = 0
    for (let r = ROWS - 1; r >= 0; r--) {
      if (board[r].every((v) => v !== 0)) {
        board.splice(r, 1); board.unshift(Array(COLS).fill(0)); cleared++; r++
      }
    }
    if (cleared > 0) {
      setLines((l) => l + cleared)
      setScore((s) => s + [0, 100, 300, 500, 800][cleared])
    }
    const next = randomPiece()
    if (collides(board, next)) { runningRef.current = false; setRunning(false); setGameOver(true); return }
    pieceRef.current = next
  }, [])

  const tick = useCallback((soft = false) => {
    const board = boardRef.current
    const piece = pieceRef.current
    if (!collides(board, piece, 1, 0)) { piece.row += 1; if (soft) setScore((s) => s + 1) }
    else lockAndNext()
  }, [lockAndNext])

  const loop = useCallback((t: number) => {
    if (!runningRef.current) return
    if (!lastRef.current) lastRef.current = t
    const dt = t - lastRef.current
    lastRef.current = t
    accRef.current += dt
    const speed = Math.max(120, 600 - lines * 20)
    if (accRef.current >= speed) { accRef.current = 0; tick() }
    draw()
    rafRef.current = requestAnimationFrame(loop)
  }, [draw, tick, lines])

  const startLoop = useCallback(() => {
    lastRef.current = 0; accRef.current = 0
    cancelAnimationFrame(rafRef.current)
    rafRef.current = requestAnimationFrame(loop)
  }, [loop])

  useEffect(() => {
    if (running) startLoop()
    return () => cancelAnimationFrame(rafRef.current)
  }, [running, startLoop])

  useEffect(() => { if (started) draw() }, [draw, started])

  const move = useCallback((dir: number) => {
    if (!runningRef.current) return
    const piece = pieceRef.current
    if (!collides(boardRef.current, piece, 0, dir)) { piece.col += dir; draw() }
  }, [draw])

  const doRotate = useCallback(() => {
    if (!runningRef.current) return
    const piece = pieceRef.current
    const rotated = rotate(piece.shape)
    for (const k of [0, -1, 1, -2, 2]) {
      if (!collides(boardRef.current, piece, 0, k, rotated)) { piece.shape = rotated; piece.col += k; draw(); return }
    }
  }, [draw])

  const softDrop = useCallback(() => { if (!runningRef.current) return; tick(true); draw() }, [tick, draw])

  const hardDrop = useCallback(() => {
    if (!runningRef.current) return
    const board = boardRef.current
    const piece = pieceRef.current
    let dist = 0
    while (!collides(board, piece, dist + 1, 0)) dist++
    piece.row += dist
    setScore((s) => s + dist * 2)
    lockAndNext(); draw()
  }, [lockAndNext, draw])

  const startGame = useCallback(() => {
    boardRef.current = emptyBoard()
    pieceRef.current = randomPiece()
    setScore(0); setLines(0); setGameOver(false); setStarted(true)
    runningRef.current = true; setRunning(true)
    canvasRef.current?.focus({ preventScroll: true })
  }, [])

  const togglePause = useCallback(() => {
    if (gameOver || !started) return
    const next = !runningRef.current
    runningRef.current = next
    setRunning(next)
    if (next) {
      requestAnimationFrame(() => canvasRef.current?.focus({ preventScroll: true }))
    }
  }, [gameOver, started])

  const onGameKeyDown = useCallback((e: ReactKeyboardEvent<HTMLCanvasElement>) => {
    if (!started) return
    switch (e.key) {
      case "ArrowLeft": e.preventDefault(); move(-1); break
      case "ArrowRight": e.preventDefault(); move(1); break
      case "ArrowUp": e.preventDefault(); doRotate(); break
      case "ArrowDown": e.preventDefault(); softDrop(); break
      case " ": e.preventDefault(); hardDrop(); break
      case "p": case "P": e.preventDefault(); togglePause(); break
    }
  }, [started, move, doRotate, softDrop, hardDrop, togglePause])

  const width = COLS * cell
  const height = ROWS * cell

  return (
    <section className="w-full px-4 pb-10" aria-label="Tetris oyunu">
      <div className="glass-footer mx-auto flex max-w-md flex-col items-center gap-4 rounded-3xl p-5">
        <div className="flex w-full items-center justify-between">
          <h2 className="text-sm font-semibold tracking-tight text-foreground">Tetris</h2>
          <div className="flex gap-4 text-xs text-muted-foreground">
            <span>Skor <b className="text-foreground">{score}</b></span>
            <span>Satır <b className="text-foreground">{lines}</b></span>
          </div>
        </div>

        <div className="relative" style={{ width, height }}>
          <canvas ref={canvasRef} width={width} height={height}
            tabIndex={0}
            onKeyDown={onGameKeyDown}
            aria-label="Tetris oyun alanı. Klavye kontrollerini kullanmak için bu alanı odaklayın."
            className="rounded-xl border border-border/50 focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-500/70"
            style={{ width, height, touchAction: "none", background: "transparent" }} />

          {(!started || gameOver || !running) && (
            <div className="absolute inset-0 grid place-items-center rounded-xl bg-black/55 backdrop-blur-sm">
              <div className="flex flex-col items-center gap-3 text-center">
                {gameOver && <p className="text-base font-semibold text-foreground">Oyun Bitti</p>}
                {!started && <p className="text-sm text-muted-foreground">Başlamak için oyna</p>}
                {started && !gameOver && !running && <p className="text-sm text-muted-foreground">Duraklatıldı</p>}
                <button onClick={gameOver || !started ? startGame : togglePause}
                  className="glass-social inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium text-foreground transition-transform hover:scale-105">
                  <Play className="h-4 w-4" />
                  {gameOver ? "Tekrar Oyna" : started ? "Devam Et" : "Oyna"}
                </button>
              </div>
            </div>
          )}
        </div>

        <div className="grid w-full grid-cols-2 gap-2.5">
          <ControlBtn onClick={doRotate} disabled={!running}><RotateCw className="h-5 w-5" />Döndür</ControlBtn>
          <ControlBtn onClick={togglePause} disabled={!started || gameOver}>
            {running ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5" />}{running ? "Duraklat" : "Devam"}
          </ControlBtn>
          <ControlBtn onClick={() => move(-1)} disabled={!running}><ChevronLeft className="h-5 w-5" />Sol</ControlBtn>
          <ControlBtn onClick={() => move(1)} disabled={!running}>Sağ<ChevronRight className="h-5 w-5" /></ControlBtn>
          <ControlBtn onClick={softDrop} disabled={!running}><ChevronDown className="h-5 w-5" />Aşağı</ControlBtn>
          <ControlBtn onClick={hardDrop} disabled={!running}><ChevronsDown className="h-5 w-5" />Düşür</ControlBtn>
        </div>

        <p className="text-center text-[11px] leading-relaxed text-muted-foreground">
          PC: Oyun alanı odaktayken ← → hareket, ↑ döndür, ↓ yumuşak, Boşluk sert düşür, P duraklat
        </p>
      </div>
    </section>
  )
}

function ControlBtn({ children, onClick, disabled }: { children: React.ReactNode; onClick: () => void; disabled?: boolean }) {
  return (
    <button type="button" onClick={onClick} disabled={disabled}
      className="glass-social flex h-12 w-full items-center justify-center gap-2 rounded-xl text-sm font-medium text-foreground transition-all duration-200 hover:-translate-y-0.5 active:scale-95 disabled:cursor-not-allowed disabled:opacity-40">
      {children}
    </button>
  )
}
