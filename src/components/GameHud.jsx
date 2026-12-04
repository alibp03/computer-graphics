export default function GameHud({ playing, paused, setPaused, score, level, health, stageNotice, TEXT, toPersian }) {
  return (
    <>
      <section className="hud" aria-label="وضعیت بازی">
        <div>امتیاز: <span>{toPersian(score)}</span></div>
        <div>مرحله <span>{toPersian(level)}</span></div>
        <div className="hearts" aria-label={`جان باقی‌مانده: ${health}`}>{'♥'.repeat(Math.max(0, health))}</div>
        {playing && <button className="pause-button" type="button" onClick={() => setPaused((value) => !value)}>{paused ? TEXT.resume : TEXT.pause}</button>}
      </section>
      {stageNotice > 0 && <div className="stage-notice" key={stageNotice} role="status">{TEXT.newStage} {toPersian(stageNotice)}</div>}
    </>
  )
}
