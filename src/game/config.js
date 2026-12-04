export const TYPES = [
  { sides: 3, hp: 1, color: '#fb7185', radius: 16, speed: 110, points: 10 },
  { sides: 4, hp: 2, color: '#facc15', radius: 19, speed: 85, points: 25 },
  { sides: 6, hp: 4, color: '#c084fc', radius: 24, speed: 65, points: 60 },
  { sides: 3, hp: 1, color: '#38bdf8', radius: 13, speed: 210, points: 20, fast: true },
  { sides: 5, hp: 6, color: '#fb923c', radius: 23, speed: 58, points: 75, armored: true },
  { sides: 8, hp: 24, color: '#f43f5e', radius: 42, speed: 42, points: 300, boss: true },
  { sides: 4, hp: 3, color: '#34d399', radius: 18, speed: 78, points: 85, shooter: true },
  { sides: 5, hp: 2, color: '#a78bfa', radius: 17, speed: 125, points: 45, zigzag: true },
  { sides: 6, hp: 3, color: '#f97316', radius: 21, speed: 72, points: 50, splitter: true },
]
export const POWERUPS = {
  multi: { color: '#4ade80', label: 'Ⅲ' },
  shield: { color: '#60a5fa', label: '◇' },
  heal: { color: '#fb7185', label: '+' },
  rapid: { color: '#facc15', label: '»' },
}
export const random = (min, max) => min + Math.random() * (max - min)
export const TEXT = {
  pause: '\u0645\u06a9\u062b', resume: '\u0627\u062f\u0627\u0645\u0647',
  continue: '\u0627\u062f\u0627\u0645\u0647 \u0628\u0627\u0632\u06cc',
  pausedHint: '\u0628\u0631\u0627\u06cc \u0627\u062f\u0627\u0645\u0647\u060c \u06a9\u0644\u06cc\u062f Escape \u0631\u0627 \u0628\u0632\u0646.',
  newStage: '\u0645\u0631\u062d\u0644\u0647 \u062c\u062f\u06cc\u062f',
}
export const toPersian = (value) => String(value).replace(/[0-9]/g, (digit) => '\u06f0\u06f1\u06f2\u06f3\u06f4\u06f5\u06f6\u06f7\u06f8\u06f9'[digit])

