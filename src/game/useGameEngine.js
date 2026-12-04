import { useCallback, useEffect, useRef } from 'react'
import { POWERUPS, random, TYPES } from './config'

export function useGameEngine({ playing, paused, onReset, onGameOver, onHealth, onLevel, onScore, onStageEntered, onTogglePause }) {
  const canvasRef = useRef(null)
  const gameRef = useRef(null)
  const start = useCallback(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const width = window.innerWidth
    const height = window.innerHeight
    gameRef.current = {
      width, height,
      ship: { x: width / 2, y: height * 0.8 },
      bullets: [], enemies: [], particles: [], powerups: [], score: 0,
      hp: 3, level: 1, time: 0, fire: 0, spawn: 0, invincible: 0,
      power: 0, powerTime: 0, shield: 0, rapid: 0, shake: 0,
      nextBoss: 1200, bossActive: false, hostileBullets: [],
      target: { x: width / 2, y: height * 0.8 },
      keys: {}, stars: Array.from({ length: 90 }, () => ({ x: Math.random(), y: Math.random(), z: random(.2, 1) })),
    }
    onReset()
  }, [onReset])

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return undefined
    let frame
    let last = performance.now()
    let dpr = Math.min(window.devicePixelRatio || 1, 2)
    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = window.innerWidth * dpr
      canvas.height = window.innerHeight * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const game = gameRef.current
      if (game) { game.width = window.innerWidth; game.height = window.innerHeight }
    }
    resize()
    window.addEventListener('resize', resize)

    const move = (event) => {
      const game = gameRef.current
      if (!game) return
      game.target.x = event.clientX
      game.target.y = event.clientY - (event.pointerType === 'touch' ? 70 : 0)
    }
    const keyDown = (event) => {
      if (event.key === 'Escape' && playing) { onTogglePause(); return }
      if (gameRef.current) gameRef.current.keys[event.key.toLowerCase()] = true
    }
    const keyUp = (event) => { if (gameRef.current) gameRef.current.keys[event.key.toLowerCase()] = false }
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerdown', move)
    window.addEventListener('keydown', keyDown)
    window.addEventListener('keyup', keyUp)

    const polygon = (x, y, radius, sides, rotation) => {
      ctx.beginPath()
      for (let i = 0; i < sides; i += 1) {
        const angle = rotation + i * Math.PI * 2 / sides
        const px = x + Math.cos(angle) * radius
        const py = y + Math.sin(angle) * radius
        if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py)
      }
      ctx.closePath()
    }
    const burst = (game, x, y, color, count = 22) => {
      for (let i = 0; i < count; i += 1) {
        const angle = random(0, Math.PI * 2); const speed = random(40, 260)
        game.particles.push({ x, y, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed, life: random(.4, .9), maxLife: .9, color, radius: random(1.5, 3.5) })
      }
    }
    const endGame = (game) => {
      onGameOver(game.score)
    }
    const draw = (game) => {
      const { width, height } = game
      const gradient = ctx.createLinearGradient(0, 0, 0, height)
      gradient.addColorStop(0, '#0a0420'); gradient.addColorStop(1, '#1a0838')
      ctx.fillStyle = gradient; ctx.fillRect(0, 0, width, height)
      ctx.save()
      if (game.shake > .5) ctx.translate(random(-game.shake, game.shake), random(-game.shake, game.shake))
      ctx.fillStyle = '#fff'
      game.stars.forEach((star) => {
        star.y += star.z * .004
        if (star.y > 1) { star.y = 0; star.x = Math.random() }
        ctx.globalAlpha = star.z; ctx.fillRect(star.x * width, star.y * height, star.z * 2, star.z * 6)
      })
      ctx.globalAlpha = 1; ctx.shadowBlur = 18
      ctx.fillStyle = '#67e8f9'; ctx.shadowColor = '#22d3ee'
      game.bullets.forEach((bullet) => ctx.fillRect(bullet.x - 2, bullet.y - 10, 4, 16))
      game.enemies.forEach((enemy) => {
        const type = TYPES[enemy.type]
        const radius = enemy.radius ?? type.radius
        ctx.shadowColor = type.color; ctx.strokeStyle = type.color; ctx.lineWidth = 3; ctx.fillStyle = `${type.color}33`
        polygon(enemy.x, enemy.y, radius, type.sides, enemy.angle); ctx.fill(); ctx.stroke()
        if (enemy.type > 0) { polygon(enemy.x, enemy.y, radius * .5, type.sides, -enemy.angle); ctx.stroke() }
        if (type.boss || type.armored) {
          ctx.shadowBlur = 0; ctx.fillStyle = '#21152f'; ctx.fillRect(enemy.x - type.radius, enemy.y - type.radius - 10, type.radius * 2, 4)
          ctx.fillStyle = type.color; ctx.fillRect(enemy.x - type.radius, enemy.y - type.radius - 10, type.radius * 2 * Math.max(0, enemy.hp / type.hp), 4)
        }
      })
      game.powerups.forEach((item) => {
        const power = POWERUPS[item.type]
        ctx.shadowColor = power.color; ctx.strokeStyle = power.color; ctx.lineWidth = 3
        ctx.beginPath(); ctx.arc(item.x, item.y, 13, 0, Math.PI * 2); ctx.stroke()
        if (item.type === 'multi') {
          ctx.lineWidth = 2; ctx.lineCap = 'round'
          for (const offset of [-4, 0, 4]) {
            ctx.beginPath(); ctx.moveTo(item.x + offset, item.y - 4); ctx.lineTo(item.x + offset, item.y + 4); ctx.stroke()
          }
        } else {
          ctx.fillStyle = power.color; ctx.font = 'bold 12px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(power.label, item.x, item.y)
        }
      })
      game.hostileBullets.forEach((bullet) => { ctx.fillStyle = '#fb7185'; ctx.shadowColor = '#fb7185'; ctx.beginPath(); ctx.arc(bullet.x, bullet.y, 5, 0, Math.PI * 2); ctx.fill() })
      game.particles.forEach((particle) => {
        ctx.globalAlpha = Math.max(0, particle.life / particle.maxLife); ctx.fillStyle = particle.color; ctx.shadowColor = particle.color
        ctx.beginPath(); ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2); ctx.fill()
      })
      ctx.globalAlpha = 1
      if (game.invincible <= 0 || Math.floor(game.time * 14) % 2) {
        const { x, y } = game.ship
        ctx.fillStyle = '#fb923c'; ctx.shadowColor = '#fb923c'; ctx.beginPath(); ctx.moveTo(x - 7, y + 14); ctx.lineTo(x, y + 26 + random(0, 12)); ctx.lineTo(x + 7, y + 14); ctx.fill()
        ctx.shadowColor = '#22d3ee'; ctx.strokeStyle = '#22d3ee'; ctx.fillStyle = '#22d3ee33'; ctx.lineWidth = 3
        ctx.beginPath(); ctx.moveTo(x, y - 22); ctx.lineTo(x + 18, y + 16); ctx.lineTo(x, y + 8); ctx.lineTo(x - 18, y + 16); ctx.closePath(); ctx.fill(); ctx.stroke()
        if (game.power) { ctx.strokeStyle = '#4ade80'; ctx.globalAlpha = .5; ctx.beginPath(); ctx.arc(x, y, 30 + Math.sin(game.time * 8) * 2, 0, Math.PI * 2); ctx.stroke(); ctx.globalAlpha = 1 }
        if (game.shield > 0) { ctx.strokeStyle = '#60a5fa'; ctx.lineWidth = 3; ctx.globalAlpha = .75; ctx.beginPath(); ctx.arc(x, y, 35, 0, Math.PI * 2); ctx.stroke(); ctx.globalAlpha = 1 }
      }
      ctx.restore(); ctx.shadowBlur = 0; ctx.globalAlpha = 1
    }
    const tick = (now) => {
      const game = gameRef.current
      if (!game) return
      const dt = Math.min(.033, (now - last) / 1000); last = now
      game.time += dt
      const nextLevel = 1 + Math.floor(game.score / 400)
      if (nextLevel > game.level) onStageEntered(nextLevel)
      game.level = nextLevel
      const keys = game.keys; const step = 600 * dt
      if (keys.arrowleft || keys.a) game.target.x -= step
      if (keys.arrowright || keys.d) game.target.x += step
      if (keys.arrowup || keys.w) game.target.y -= step
      if (keys.arrowdown || keys.s) game.target.y += step
      game.target.x = Math.max(20, Math.min(game.width - 20, game.target.x))
      game.target.y = Math.max(60, Math.min(game.height - 20, game.target.y))
      game.ship.x += (game.target.x - game.ship.x) * Math.min(1, dt * 12)
      game.ship.y += (game.target.y - game.ship.y) * Math.min(1, dt * 12)
      game.fire -= dt
      if (game.fire <= 0) {
        game.fire = game.rapid > 0 ? .075 : game.power ? .13 : .2
        const offsets = game.power > 1 ? [-14, 0, 14] : game.power ? [-8, 8] : [0]
        offsets.forEach((offset) => game.bullets.push({ x: game.ship.x + offset, y: game.ship.y - 20, vx: offset * 3 }))
      }
      if (game.power) { game.powerTime -= dt; if (game.powerTime <= 0) game.power = 0 }
      game.shield = Math.max(0, game.shield - dt); game.rapid = Math.max(0, game.rapid - dt)
      game.spawn -= dt
      if (game.spawn <= 0) {
        game.spawn = Math.max(.3, 1 - game.level * .08)
        let type
        if (game.score >= game.nextBoss && !game.bossActive) { type = 5; game.bossActive = true; game.nextBoss += 1800 }
        else {
          const roll = Math.random()
          type = roll < .10 ? 3 : roll < .18 ? 4 : roll < .25 ? 6 : roll < .32 ? 7 : roll < .39 ? 8 : roll < .53 ? (Math.random() < .5 ? 2 : 1) : 0
        }
        game.enemies.push({ x: random(30, game.width - 30), y: -45, type, hp: TYPES[type].hp, phase: random(0, 6), angle: random(0, 6), fire: 1.2, radius: TYPES[type].radius })
      }
      game.bullets.forEach((bullet) => { bullet.y -= 620 * dt; bullet.x += bullet.vx * dt })
      game.bullets = game.bullets.filter((bullet) => bullet.y > -20)
      game.invincible -= dt; game.shake *= .9
      for (const enemy of game.enemies) {
        const type = TYPES[enemy.type]
        if (type.boss) {
          enemy.y = Math.min(115, enemy.y + type.speed * dt)
          enemy.x += Math.sin(game.time * 1.25) * 150 * dt
          enemy.x = Math.max(type.radius + 8, Math.min(game.width - type.radius - 8, enemy.x))
          enemy.fire -= dt
          if (enemy.y >= 110 && enemy.fire <= 0) {
            enemy.fire = .85
            const aim = Math.atan2(game.ship.y - enemy.y, game.ship.x - enemy.x)
            ;[-.28, 0, .28].forEach((spread) => game.hostileBullets.push({ x: enemy.x, y: enemy.y + 24, vx: Math.cos(aim + spread) * 230, vy: Math.sin(aim + spread) * 230 }))
          }
        } else if (type.zigzag) {
          enemy.y += (type.speed + game.level * 7) * dt
          enemy.x += Math.sign(Math.sin(game.time * 8 + enemy.phase)) * 150 * dt
          enemy.x = Math.max(type.radius + 6, Math.min(game.width - type.radius - 6, enemy.x))
        } else {
          enemy.y += (type.speed + game.level * 7) * dt
          const sway = type.fast ? 115 : type.armored ? 24 : 60
          enemy.x += Math.sin(game.time * (type.fast ? 5 : 2) + enemy.phase) * sway * dt
        }
        enemy.angle += dt * (type.fast ? 4 : 1.5)
        if (type.shooter) {
          enemy.fire -= dt
          if (enemy.y > 55 && enemy.fire <= 0) {
            enemy.fire = 2.2
            const aim = Math.atan2(game.ship.y - enemy.y, game.ship.x - enemy.x)
            game.hostileBullets.push({ x: enemy.x, y: enemy.y + 12, vx: Math.cos(aim) * 190, vy: Math.sin(aim) * 190 })
          }
        }
        for (const bullet of game.bullets) if (!bullet.used && Math.hypot(bullet.x - enemy.x, bullet.y - enemy.y) < (enemy.radius ?? type.radius) + 6) {
          bullet.used = true; enemy.hp -= 1; burst(game, bullet.x, bullet.y, type.color, 4)
          if (enemy.hp <= 0) {
            enemy.dead = true; game.score += enemy.splitChild ? 10 : type.points; burst(game, enemy.x, enemy.y, type.color, type.boss ? 90 : 28); game.shake = type.boss ? 18 : 6
            if (type.boss) game.bossActive = false
            if (type.splitter && !enemy.splitChild) {
              for (const direction of [-1, 1]) game.enemies.push({ x: enemy.x + direction * 16, y: enemy.y, type: enemy.type, hp: 1, phase: random(0, 6), angle: random(0, 6), fire: 99, radius: 9, splitChild: true })
            }
            if (Math.random() < (type.boss ? 1 : .22)) {
              const choices = ['multi', 'shield', 'heal', 'rapid']
              game.powerups.push({ x: enemy.x, y: enemy.y, type: choices[Math.floor(Math.random() * choices.length)] })
            }
          }
        }
        if (!enemy.dead && game.shield <= 0 && game.invincible <= 0 && Math.hypot(game.ship.x - enemy.x, game.ship.y - enemy.y) < (enemy.radius ?? type.radius) + 12) {
          enemy.dead = true; burst(game, enemy.x, enemy.y, type.color, 24); game.hp -= 1; game.invincible = 1.6; game.shake = 16; game.power = 0
          burst(game, game.ship.x, game.ship.y, '#22d3ee', 30); onHealth(game.hp)
          if (game.hp <= 0) { endGame(game); return }
        }
      }
      game.enemies = game.enemies.filter((enemy) => !enemy.dead && enemy.y < game.height + 40)
      game.bullets = game.bullets.filter((bullet) => !bullet.used)
      game.hostileBullets.forEach((bullet) => {
        bullet.x += bullet.vx * dt; bullet.y += bullet.vy * dt
        if (game.shield <= 0 && game.invincible <= 0 && Math.hypot(game.ship.x - bullet.x, game.ship.y - bullet.y) < 18) {
          bullet.used = true; game.hp -= 1; game.invincible = 1.6; game.shake = 12; onHealth(game.hp); burst(game, game.ship.x, game.ship.y, '#22d3ee', 24)
          if (game.hp <= 0) { endGame(game); return }
        }
      })
      game.hostileBullets = game.hostileBullets.filter((bullet) => !bullet.used && bullet.y < game.height + 20 && bullet.x > -20 && bullet.x < game.width + 20)
      game.powerups.forEach((item) => {
        item.y += 90 * dt
        if (Math.hypot(game.ship.x - item.x, game.ship.y - item.y) < 28) {
          item.got = true
          if (item.type === 'multi') { game.power = Math.min(2, game.power + 1); game.powerTime = 10 }
          if (item.type === 'shield') game.shield = 8
          if (item.type === 'heal') { game.hp = Math.min(5, game.hp + 1); onHealth(game.hp) }
          if (item.type === 'rapid') game.rapid = 8
          burst(game, item.x, item.y, POWERUPS[item.type].color, 22)
        }
      })
      game.powerups = game.powerups.filter((item) => !item.got && item.y < game.height + 20)
      game.particles.forEach((particle) => { particle.x += particle.vx * dt; particle.y += particle.vy * dt; particle.vx *= .97; particle.vy *= .97; particle.life -= dt })
      game.particles = game.particles.filter((particle) => particle.life > 0)
      onScore(game.score); onLevel(game.level); draw(game); frame = requestAnimationFrame(tick)
    }
    if (playing && !paused && gameRef.current) { last = performance.now(); frame = requestAnimationFrame(tick) }
    else {
      const idle = () => {
        if (gameRef.current) return
        ctx.fillStyle = '#0a0420'; ctx.fillRect(0, 0, window.innerWidth, window.innerHeight); ctx.fillStyle = '#fff'
        // Keep the title screen animated without starting the game loop.
        if (!canvas._stars) canvas._stars = Array.from({ length: 90 }, () => ({ x: Math.random(), y: Math.random(), z: random(.2, 1) }))
        canvas._stars.forEach((star) => { star.y += star.z * .004; if (star.y > 1) star.y = 0; ctx.globalAlpha = star.z; ctx.fillRect(star.x * window.innerWidth, star.y * window.innerHeight, star.z * 2, star.z * 6) })
        ctx.globalAlpha = 1; frame = requestAnimationFrame(idle)
      }
      frame = requestAnimationFrame(idle)
    }
    return () => {
      cancelAnimationFrame(frame); window.removeEventListener('resize', resize); window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerdown', move); window.removeEventListener('keydown', keyDown); window.removeEventListener('keyup', keyUp)
    }
  }, [playing, paused, onGameOver, onHealth, onLevel, onScore, onStageEntered, onTogglePause])

  return { canvasRef, gameRef, start }
}
