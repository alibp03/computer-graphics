import { TYPES } from '../game/config'

const enemies = [
  { name: '\u062f\u0634\u0645\u0646 \u0639\u0627\u062f\u06cc', detail: '\u0628\u0627 \u06cc\u06a9 \u0636\u0631\u0628\u0647 \u0646\u0627\u0628\u0648\u062f \u0645\u06cc\u200c\u0634\u0648\u062f.', reward: 10 },
  { name: '\u062f\u0634\u0645\u0646 \u0645\u0631\u0628\u0639\u06cc', detail: '\u062f\u0648 \u0636\u0631\u0628\u0647 \u0644\u0627\u0632\u0645 \u062f\u0627\u0631\u062f.', reward: 25 },
  { name: '\u062f\u0634\u0645\u0646 \u0634\u0634\u200c\u0636\u0644\u0639\u06cc', detail: '\u0633\u062e\u062a\u200c\u062c\u0627\u0646\u200c\u062a\u0631 \u0627\u0633\u062a \u0648 \u0686\u0647\u0627\u0631 \u0636\u0631\u0628\u0647 \u0645\u06cc\u200c\u062e\u0648\u0627\u0647\u062f.', reward: 60 },
  { name: '\u062f\u0634\u0645\u0646 \u0633\u0631\u06cc\u0639', detail: '\u062a\u0646\u062f \u0648 \u062a\u06cc\u0632 \u062d\u0631\u06a9\u062a \u0645\u06cc\u200c\u06a9\u0646\u062f\u061b \u0628\u0627 \u06cc\u06a9 \u0636\u0631\u0628\u0647 \u0627\u0632 \u067e\u0627 \u062f\u0631\u0645\u06cc\u200c\u0622\u06cc\u062f.', reward: 20 },
  { name: '\u062f\u0634\u0645\u0646 \u0632\u0631\u0647\u200c\u062f\u0627\u0631', detail: '\u06a9\u0646\u062f \u0627\u0633\u062a \u0627\u0645\u0627 \u0634\u0634 \u0636\u0631\u0628\u0647 \u0631\u0627 \u062a\u062d\u0645\u0644 \u0645\u06cc\u200c\u06a9\u0646\u062f.', reward: 75 },
  { name: '\u0628\u0627\u0633', detail: '\u0628\u0632\u0631\u06af \u0648 \u067e\u0631\u062a\u0648\u0627\u0646\u062f\u0627\u0632\u06cc \u0645\u06cc\u200c\u06a9\u0646\u062f\u061b \u0628\u0631\u0627\u06cc \u0646\u0627\u0628\u0648\u062f\u06cc \u0628\u0647 ۲۴ \u0636\u0631\u0628\u0647 \u0646\u06cc\u0627\u0632 \u062f\u0627\u0631\u062f.', reward: 300, boss: true },

  { name: '\u062a\u06cc\u0631\u0627\u0646\u062f\u0627\u0632', detail: '\u0628\u0647 \u0633\u0645\u062a \u06a9\u0634\u062a\u06cc\u200c\u0627\u062a \u062a\u06cc\u0631 \u0634\u0644\u06cc\u06a9 \u0645\u06cc\u200c\u06a9\u0646\u062f\u061b \u0633\u0647 \u0636\u0631\u0628\u0647 \u0645\u06cc\u200c\u062e\u0648\u0627\u0647\u062f.', reward: 85 },
  { name: '\u062f\u0634\u0645\u0646 \u0632\u06cc\u06af\u0632\u0627\u06af\u06cc', detail: '\u0628\u0647\u200c\u0633\u0631\u0639\u062a \u062f\u0631 \u0635\u0641\u062d\u0647 \u0632\u06cc\u06af\u0632\u0627\u06af \u0645\u06cc\u200c\u0631\u0648\u062f\u061b \u062f\u0648 \u0636\u0631\u0628\u0647 \u0645\u06cc\u200c\u062e\u0648\u0627\u0647\u062f.', reward: 45 },
  { name: '\u062f\u0634\u0645\u0646 \u062f\u0648\u0646\u06cc\u0645\u200c\u0634\u0648\u0646\u062f\u0647', detail: '\u067e\u0633 \u0627\u0632 \u0646\u0627\u0628\u0648\u062f\u06cc \u0628\u0647 \u062f\u0648 \u0646\u0648\u0639 \u06a9\u0648\u0686\u06a9\u200c\u062a\u0631 \u062a\u0642\u0633\u06cc\u0645 \u0645\u06cc\u200c\u0634\u0648\u062f\u061b \u0647\u0631 \u06cc\u06a9 \u06f1\u06f0 \u0627\u0645\u062a\u06cc\u0627\u0632 \u062f\u0627\u0631\u062f.', reward: 50 },
]

const powerups = [
  ['\u0686\u0646\u062f\u062a\u0627\u06cc\u06cc', '\u0634\u0644\u06cc\u06a9 \u0627\u0632 \u0686\u0646\u062f \u0645\u0633\u06cc\u0631'],
  ['\u0633\u067e\u0631', '\u062c\u0644\u0648\u06af\u06cc\u0631\u06cc \u0627\u0632 \u0622\u0633\u06cc\u0628 \u0628\u0631\u0627\u06cc ۸ \u062b\u0627\u0646\u06cc\u0647'],
  ['\u062a\u0631\u0645\u06cc\u0645', '\u0627\u0641\u0632\u0648\u062f\u0646 \u06cc\u06a9 \u062c\u0627\u0646'],
  ['\u0634\u0644\u06cc\u06a9 \u0633\u0631\u06cc\u0639', '\u0627\u0641\u0632\u0627\u06cc\u0634 \u0633\u0631\u0639\u062a \u0634\u0644\u06cc\u06a9 \u0628\u0631\u0627\u06cc ۸ \u062b\u0627\u0646\u06cc\u0647'],
]
const powerupIcons = [
  { icon: '\u2162', color: '#4ade80' },
  { icon: '\u25c7', color: '#60a5fa' },
  { icon: '+', color: '#fb7185' },
  { icon: '\u00bb', color: '#facc15' },
]

function polygonPoints(sides) {
  return Array.from({ length: sides }, (_, index) => {
    const angle = -Math.PI / 2 + index * Math.PI * 2 / sides
    return `${50 + Math.cos(angle) * 40},${50 + Math.sin(angle) * 40}`
  }).join(' ')
}

export default function EnemyGuide({ start }) {
  const sortedEnemies = TYPES
    .map((type, index) => ({ type, info: enemies[index] }))
    .sort((first, second) => first.type.points - second.type.points)

  return (
    <section className="enemy-guide" aria-labelledby="enemy-guide-title">
      <h1 id="enemy-guide-title">{'\u0631\u0627\u0647\u0646\u0645\u0627\u06cc \u062f\u0634\u0645\u0646\u200c\u0647\u0627'}</h1>
      <p className="guide-intro">{'\u0647\u0631 \u062f\u0634\u0645\u0646 \u0628\u0627 \u0646\u0627\u0628\u0648\u062f\u06cc\u060c \u0627\u0645\u062a\u06cc\u0627\u0632\u0634 \u0631\u0627 \u0628\u0647 \u062a\u0648 \u0645\u06cc\u200c\u062f\u0647\u062f.'}</p>
      <div className="enemy-grid">
        {sortedEnemies.map(({ type, info: enemy }) => {
          return (
            <article className="enemy-card" key={enemy.name}>
              <svg className="enemy-icon" viewBox="0 0 100 100" role="img" aria-label={enemy.name}>
                <polygon points={polygonPoints(type.sides)} fill={`${type.color}33`} stroke={type.color} strokeWidth="5" />
                {type.armored && <polygon points={polygonPoints(type.sides)} fill="none" stroke={type.color} strokeWidth="2" transform="translate(50 50) scale(.5) translate(-50 -50)" />}
                {type.fast && <path d="M50 12 37 48h16L43 83l25-43H52z" fill={type.color} />}
                {type.boss && <polygon points={polygonPoints(4)} fill="none" stroke={type.color} strokeWidth="3" transform="translate(50 50) scale(.48) translate(-50 -50)" />}
              </svg>
              <div className="enemy-copy">
                <h2>{enemy.name}</h2>
                <p>{enemy.detail}</p>
                <strong>+{enemy.reward} {'\u0627\u0645\u062a\u06cc\u0627\u0632'}</strong>
              </div>
            </article>
          )
        })}
      </div>
      <p className="drop-note">{'\u062f\u0634\u0645\u0646\u200c\u0647\u0627\u06cc \u0639\u0627\u062f\u06cc \u06af\u0627\u0647\u06cc \u062a\u0648\u0627\u0646\u200c\u0627\u0641\u0632\u0627 \u0645\u06cc\u200c\u0627\u0646\u062f\u0627\u0632\u0646\u062f \u0648 \u0628\u0627\u0633 \u0647\u0645\u06cc\u0634\u0647 \u06cc\u06a9 \u062a\u0648\u0627\u0646\u200c\u0627\u0641\u0632\u0627 \u0645\u06cc\u200c\u0627\u0646\u062f\u0627\u0632\u062f.'}</p>
      <div className="powerup-list">
        <h2>{'\u062a\u0648\u0627\u0646\u200c\u0627\u0641\u0632\u0627\u0647\u0627'}</h2>
        {powerups.map(([name, description], index) => (
          <span className="powerup-entry" key={name}>
            <i className="powerup-icon" style={{ color: powerupIcons[index].color, borderColor: `${powerupIcons[index].color}88`, boxShadow: `0 0 10px ${powerupIcons[index].color}55` }}>
              {index === 0 ? <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 3v10M8 3v10M13 3v10" /></svg> : powerupIcons[index].icon}
            </i>
            <b>{name}:</b>
            <small>{description}</small>
          </span>
        ))}
      </div>
      <button type="button" onClick={start}>{'\u0634\u0631\u0648\u0639 \u0628\u0627\u0632\u06cc'}</button>
    </section>
  )
}
