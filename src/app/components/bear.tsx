"use client";

import { useEffect, useMemo, useRef, useState } from "react";

type Obstacle = { x: number; w: number; h: number };

const GROUND_Y = 220;
const PLAYER_X = 40;
const PLAYER_W = 32;
const PLAYER_H = 40;
const GRAVITY = 0.55;
const JUMP_VELOCITY = -10.5;

export default function Bear() {
  const [running, setRunning] = useState(false);
  const [score, setScore] = useState(0);
  const [best, setBest] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [playerY, setPlayerY] = useState(GROUND_Y - PLAYER_H);
  const [obstacles, setObstacles] = useState<Obstacle[]>([]);

  const velocityRef = useRef(0);
  const speedRef = useRef(4.5);
  const spawnCooldownRef = useRef(0);
  const rafRef = useRef<number | null>(null);

  const onJump = () => {
    if (!running || gameOver) return;
    const onGround = playerY >= GROUND_Y - PLAYER_H - 0.1;
    if (onGround) velocityRef.current = JUMP_VELOCITY;
  };

  const resetGame = () => {
    setRunning(true);
    setGameOver(false);
    setScore(0);
    setPlayerY(GROUND_Y - PLAYER_H);
    setObstacles([]);
    velocityRef.current = 0;
    speedRef.current = 4.5;
    spawnCooldownRef.current = 45;
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.code === "Space" || e.code === "ArrowUp") {
        e.preventDefault();
        if (!running || gameOver) {
          resetGame();
          return;
        }
        onJump();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  });

  useEffect(() => {
    if (!running || gameOver) return;

    const loop = () => {
      setPlayerY((prev) => {
        let vy = velocityRef.current + GRAVITY;
        let next = prev + vy;
        if (next >= GROUND_Y - PLAYER_H) {
          next = GROUND_Y - PLAYER_H;
          vy = 0;
        }
        velocityRef.current = vy;
        return next;
      });

      spawnCooldownRef.current -= 1;
      if (spawnCooldownRef.current <= 0) {
        spawnCooldownRef.current = 40 + Math.floor(Math.random() * 55);
        setObstacles((prev) => [
          ...prev,
          {
            x: 640,
            w: 16 + Math.floor(Math.random() * 18),
            h: 24 + Math.floor(Math.random() * 24),
          },
        ]);
      }

      setObstacles((prev) =>
        prev.map((o) => ({ ...o, x: o.x - speedRef.current })).filter((o) => o.x + o.w > 0)
      );

      setScore((prev) => {
        const next = prev + 1;
        if (next % 120 === 0) speedRef.current += 0.2;
        return next;
      });

      rafRef.current = requestAnimationFrame(loop);
    };

    rafRef.current = requestAnimationFrame(loop);
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    };
  }, [running, gameOver]);

  useEffect(() => {
    const hit = obstacles.some((o) => {
      const px1 = PLAYER_X;
      const px2 = PLAYER_X + PLAYER_W;
      const py1 = playerY;
      const py2 = playerY + PLAYER_H;
      const ox1 = o.x;
      const ox2 = o.x + o.w;
      const oy1 = GROUND_Y - o.h;
      const oy2 = GROUND_Y;
      return px1 < ox2 && px2 > ox1 && py1 < oy2 && py2 > oy1;
    });

    if (hit && !gameOver) {
      setGameOver(true);
      setRunning(false);
      setBest((b) => Math.max(b, score));
    }
  }, [obstacles, playerY, score, gameOver]);

  const scoreLabel = useMemo(() => Math.floor(score / 6), [score]);

  return (
    <div
      style={{
        width: "min(680px, 92vw)",
        border: "1px solid rgba(255,255,255,0.25)",
        borderRadius: 16,
        background: "linear-gradient(180deg, #121212 0%, #090909 100%)",
        color: "#fff",
        padding: 16,
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10, fontSize: 14 }}>
        <span>Score: {scoreLabel}</span>
        <span>Best: {best}</span>
      </div>

      <div
        onClick={() => {
          if (!running || gameOver) resetGame();
          else onJump();
        }}
        style={{
          position: "relative",
          width: "100%",
          height: 260,
          overflow: "hidden",
          borderRadius: 12,
          background: "radial-gradient(circle at 20% 20%, #2b2b2b 0%, #0d0d0d 80%)",
          cursor: "pointer",
          userSelect: "none",
        }}
      >
        <div style={{ position: "absolute", left: 0, right: 0, top: GROUND_Y, height: 2, background: "#fd7a1c" }} />

        <div
          style={{
            position: "absolute",
            left: PLAYER_X,
            top: playerY,
            width: PLAYER_W,
            height: PLAYER_H,
            borderRadius: 8,
            background: "#f5f5f5",
            color: "#111",
            fontSize: 20,
            display: "grid",
            placeItems: "center",
            fontWeight: 700,
          }}
        >
          🐻
        </div>

        {obstacles.map((o, i) => (
          <div
            key={`${o.x}-${i}`}
            style={{
              position: "absolute",
              left: o.x,
              top: GROUND_Y - o.h,
              width: o.w,
              height: o.h,
              borderRadius: 4,
              background: "#3ccf4e",
            }}
          />
        ))}

        {!running && !gameOver && (
          <div style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center", textAlign: "center" }}>
            <div>
              <p style={{ margin: 0, fontSize: 22, fontWeight: 700 }}>Dino Game</p>
              <p style={{ marginTop: 8, opacity: 0.8 }}>Baslamak icin tikla ya da Space tusuna bas</p>
            </div>
          </div>
        )}

        {gameOver && (
          <div style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center", textAlign: "center" }}>
            <div>
              <p style={{ margin: 0, fontSize: 22, fontWeight: 700 }}>Game Over</p>
              <p style={{ marginTop: 8, opacity: 0.8 }}>Yeniden baslamak icin tikla ya da Space</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

