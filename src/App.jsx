import { useCallback, useEffect, useState } from 'react'
import './App.css'
import { TEXT, toPersian } from './game/config'
import { useGameEngine } from './game/useGameEngine'
import GameHud from './components/GameHud'
import GameOverlay from './components/GameOverlay'

function App() {
  const [playing, setPlaying] = useState(false)
  const [paused, setPaused] = useState(false)
  const [gameOver, setGameOver] = useState(false)
  const [score, setScore] = useState(0)
  const [level, setLevel] = useState(1)
  const [health, setHealth] = useState(3)
  const [stageNotice, setStageNotice] = useState(0)
  const [best, setBest] = useState(() => {
    try { return Number(localStorage.getItem('neonHi')) || 0 } catch { return 0 }
  })
  const [finalScore, setFinalScore] = useState(0)

  const onReset = useCallback(() => {
    setScore(0); setLevel(1); setHealth(3); setPaused(false); setGameOver(false); setPlaying(true); setFinalScore(0)
  }, [])
  const onTogglePause = useCallback(() => setPaused((value) => !value), [])
  const onStageEntered = useCallback((newLevel) => setStageNotice(newLevel), [])
  useEffect(() => {
    if (!stageNotice) return undefined
    const timer = window.setTimeout(() => setStageNotice(0), 1800)
    return () => window.clearTimeout(timer)
  }, [stageNotice])
  const onGameOver = useCallback((scoreValue) => {
    setPlaying(false); setGameOver(true); setFinalScore(scoreValue)
    setBest((current) => {
      const next = Math.max(current, scoreValue)
      try { localStorage.setItem('neonHi', String(next)) } catch { /* Storage may be disabled. */ }
      return next
    })
  }, [])
  const { canvasRef, start } = useGameEngine({ playing, paused, onReset, onGameOver, onHealth: setHealth, onLevel: setLevel, onScore: setScore, onStageEntered, onTogglePause })

  return (
    <main className={`game ${playing ? '' : 'menu-open'}`} dir="rtl" lang="fa">
      <canvas ref={canvasRef} aria-hidden="true" />
      <GameHud playing={playing} paused={paused} setPaused={setPaused} score={score} level={level} health={health} stageNotice={stageNotice} TEXT={TEXT} toPersian={toPersian} />
      <GameOverlay playing={playing} paused={paused} setPaused={setPaused} gameOver={gameOver} finalScore={finalScore} best={best} start={start} TEXT={TEXT} toPersian={toPersian} />
    </main>
  )
}

export default App
