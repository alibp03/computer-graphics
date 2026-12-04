import EnemyGuide from './EnemyGuide'

const gameOverText = {
  title: '\u0646\u0626\u0648\u0646 \u0627\u0633\u062a\u0631\u0627\u06cc\u06a9',
  destroyed: '\u06a9\u0634\u062a\u06cc \u0645\u0646\u0647\u062f\u0645 \u0634\u062f!',
  record: '\u0631\u06a9\u0648\u0631\u062f:',
  again: '\u062f\u0648\u0628\u0627\u0631\u0647',
}

export default function GameOverlay({ playing, paused, setPaused, gameOver, finalScore, best, start, TEXT, toPersian }) {
  return (
    <>
      {playing && paused && <section className="overlay pause-overlay"><div className="intro"><h1>{TEXT.pause}</h1><p>{TEXT.pausedHint}</p><button type="button" onClick={() => setPaused(false)}>{TEXT.continue}</button></div></section>}
      {!playing && !gameOver && <section className="overlay guide-overlay"><EnemyGuide start={start} /></section>}
      {!playing && gameOver && <section className="overlay"><div className="intro game-over-screen">
        <h1>{gameOverText.title}</h1>
        <p>{gameOverText.destroyed}</p>
        <div className="final-score">{toPersian(finalScore)}</div>
        <p>{gameOverText.record} {toPersian(best)}</p>
        <button type="button" onClick={start}>{gameOverText.again}</button>
      </div></section>}
    </>
  )
}
