import React, { useEffect, useRef, useCallback } from 'react'

/**
 * Strands — 流光线条背景组件
 *
 * 多条贝塞尔流光在画布中流动，鼠标移动时线条会被吸引/扰动，
 * 产生极具科技感的交互式视觉效果。
 *
 * Props:
 *  colors      - 每条线的颜色数组
 *  count       - 线条数量（默认取 colors.length）
 *  speed       - 流动速度倍率
 *  amplitude   - 波动幅度
 *  waviness    - 波形复杂度（分段数）
 *  thickness   - 线宽
 *  glow        - 发光强度（shadowBlur 倍率）
 *  taper       - 两端渐隐强度
 *  spread      - 垂直分布稀疏度
 *  intensity   - 颜色强度（alpha）
 *  saturation  - 饱和度（暂通过 alpha 调节）
 *  opacity     - 全局透明度
 *  scale       - 视觉缩放
 *  glass       - 是否叠加玻璃效果
 *  refraction  - 玻璃折射强度
 *  dispersion  - 玻璃色散
 *  glassSize   - 玻璃光斑大小
 *  hueShift    - 色相偏移
 */

// ---- 工具：hex → rgb ----
function hexToRgb(hex) {
  const c = hex.replace('#', '')
  const r = parseInt(c.substring(0, 2), 16)
  const g = parseInt(c.substring(2, 4), 16)
  const b = parseInt(c.substring(4, 6), 16)
  return { r, g, b }
}

// ---- 单条流光 ----
class Strand {
  constructor(canvasWidth, canvasHeight, color, index, total, opts) {
    this.color = hexToRgb(color)
    this.index = index
    this.total = total
    this.opts = opts

    // 分段数（waviness 越大分段越多 → 越蜿蜒）
    this.segments = Math.floor(8 + opts.waviness * 8)

    // 控制点（每段 2 个贝塞尔控制点 + 1 个锚点）
    this.points = []
    this.restPoints = [] // 静止位置
    this.velocities = [] // 用于弹性物理

    this.phase = Math.random() * Math.PI * 2
    this.baseSpeed = 0.3 + Math.random() * 0.5

    this.initPoints(canvasWidth, canvasHeight)
  }

  initPoints(w, h) {
    this.points = []
    this.restPoints = []
    this.velocities = []

    // 垂直偏移 — 让每条线在画布中均匀分布
    const spread = this.opts.spread ?? 1
    const rowH = (h * 0.7) / (this.total || 1)
    const baseY = h * 0.15 + this.index * rowH * spread + (1 - spread) * h * 0.35

    const stepX = w / (this.segments - 1)

    for (let i = 0; i < this.segments; i++) {
      const x = i * stepX
      const y = baseY
      this.restPoints.push({ x, y })
      this.points.push({ x, y })
      this.velocities.push({ vx: 0, vy: 0 })
    }
  }

  update(w, h, mouse, dt) {
    const speed = this.opts.speed ?? 1
    const amplitude = (this.opts.amplitude ?? 1) * 30

    for (let i = 0; i < this.segments; i++) {
      const rp = this.restPoints[i]
      const p = this.points[i]
      const v = this.velocities[i]

      // 更新静止位置 —— 正弦波动
      const t = performance.now() * 0.001 * speed * this.baseSpeed + this.phase
      const waveY =
        rp.y +
        Math.sin(t + i * 0.5) * amplitude * 0.6 +
        Math.cos(t * 1.3 + i * 0.35) * amplitude * 0.4

      // 目标位置（静止位置 + 波动）
      let targetX = rp.x
      let targetY = waveY

      // ---- 鼠标交互 ----
      if (mouse && mouse.x > 0 && mouse.y > 0) {
        const dx = p.x - mouse.x
        const dy = p.y - mouse.y
        const dist = Math.sqrt(dx * dx + dy * dy)

        // 影响半径
        const radius = 280
        if (dist < radius) {
          const force = (1 - dist / radius) ** 2 // 二次衰减
          const angle = Math.atan2(dy, dx)

          // 推离 + 环绕
          const pushDist = 80 + force * 120
          targetX = mouse.x + Math.cos(angle) * pushDist
          targetY = mouse.y + Math.sin(angle) * pushDist + Math.sin(t * 2 + i) * 20 * force
        }
      }

      // 弹性物理
      const spring = 0.04
      const damping = 0.82
      v.vx += (targetX - p.x) * spring
      v.vy += (targetY - p.y) * spring
      v.vx *= damping
      v.vy *= damping

      p.x += v.vx
      p.y += v.vy
    }
  }

  draw(ctx, w, h) {
    if (this.points.length < 3) return

    const { r, g, b } = this.color
    const intensity = this.opts.intensity ?? 0.6
    const opacity = this.opts.opacity ?? 1
    const thickness = this.opts.thickness ?? 0.7
    const glow = this.opts.glow ?? 2.6
    const taper = this.opts.taper ?? 3

    // 构建平滑路径
    ctx.beginPath()

    const pts = this.points
    ctx.moveTo(pts[0].x, pts[0].y)

    for (let i = 0; i < pts.length - 1; i++) {
      const xc = (pts[i].x + pts[i + 1].x) / 2
      const yc = (pts[i].y + pts[i + 1].y) / 2
      ctx.quadraticCurveTo(pts[i].x, pts[i].y, xc, yc)
    }
    // 到最后一个点
    ctx.lineTo(pts[pts.length - 1].x, pts[pts.length - 1].y)

    // 发光层 (粗)
    const alphaGlow = intensity * opacity * 0.35
    ctx.strokeStyle = `rgba(${r},${g},${b},${alphaGlow})`
    ctx.lineWidth = thickness * 3 + glow * 4
    ctx.shadowColor = `rgba(${r},${g},${b},${alphaGlow * 1.2})`
    ctx.shadowBlur = glow * 18
    ctx.lineCap = 'round'
    ctx.stroke()

    // 中层
    const alphaMid = intensity * opacity * 0.6
    ctx.strokeStyle = `rgba(${r},${g},${b},${alphaMid})`
    ctx.lineWidth = thickness * 1.8 + glow * 2
    ctx.shadowColor = `rgba(${r},${g},${b},${alphaMid * 0.8})`
    ctx.shadowBlur = glow * 10
    ctx.stroke()

    // 核心线
    const alphaCore = intensity * opacity * 0.9
    ctx.strokeStyle = `rgba(${Math.min(255, r + 60)},${Math.min(255, g + 60)},${Math.min(255, b + 60)},${alphaCore})`
    ctx.lineWidth = thickness
    ctx.shadowColor = `rgba(${r},${g},${b},${alphaCore})`
    ctx.shadowBlur = glow * 4
    ctx.stroke()

    // 重置 shadow 避免污染
    ctx.shadowBlur = 0

    // 两端渐隐覆盖 —— 用渐变蒙版模拟 taper
    const fadeLen = Math.min(w * 0.15, 200 * taper)
    // 左端
    const lgLeft = ctx.createLinearGradient(pts[0].x - fadeLen, 0, pts[0].x + fadeLen, 0)
    lgLeft.addColorStop(0, `rgba(10,10,15,0.95)`)
    lgLeft.addColorStop(0.5, `rgba(10,10,15,0.3)`)
    lgLeft.addColorStop(1, `rgba(10,10,15,0)`)
    ctx.fillStyle = lgLeft
    ctx.fillRect(pts[0].x - fadeLen, -10, fadeLen * 2, h + 20)

    // 右端
    const last = pts[pts.length - 1]
    const lgRight = ctx.createLinearGradient(last.x - fadeLen, 0, last.x + fadeLen, 0)
    lgRight.addColorStop(0, `rgba(10,10,15,0)`)
    lgRight.addColorStop(0.5, `rgba(10,10,15,0.3)`)
    lgRight.addColorStop(1, `rgba(10,10,15,0.95)`)
    ctx.fillStyle = lgRight
    ctx.fillRect(last.x - fadeLen, -10, fadeLen * 2, h + 20)
  }
}

// ==================== 组件 ====================
export default function Strands({
  colors = ['#F97316', '#7C3AED', '#06B6D4'],
  count,
  speed = 0.5,
  amplitude = 1,
  waviness = 1,
  thickness = 0.7,
  glow = 2.6,
  taper = 3,
  spread = 1,
  intensity = 0.6,
  saturation = 2,
  opacity = 1,
  scale = 1.5,
  glass = false,
  refraction = 1,
  dispersion = 1,
  glassSize = 1,
  hueShift = 0,
}) {
  const canvasRef = useRef(null)
  const strandsRef = useRef([])
  const mouseRef = useRef({ x: -1000, y: -1000 })
  const rafRef = useRef(null)
  const glassCanvasRef = useRef(null)

  const actualCount = count ?? colors.length

  // 鼠标追踪
  const handleMouseMove = useCallback((e) => {
    mouseRef.current = { x: e.clientX, y: e.clientY }
  }, [])

  const handleMouseLeave = useCallback(() => {
    mouseRef.current = { x: -1000, y: -1000 }
  }, [])

  // 触摸支持
  const handleTouchMove = useCallback((e) => {
    if (e.touches.length > 0) {
      mouseRef.current = { x: e.touches[0].clientX, y: e.touches[0].clientY }
    }
  }, [])

  const handleTouchEnd = useCallback(() => {
    mouseRef.current = { x: -1000, y: -1000 }
  }, [])

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    const glassCtx = glassCanvasRef.current?.getContext('2d')
    let w, h
    let lastTime = performance.now()

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = canvas.width = window.innerWidth * dpr
      h = canvas.height = window.innerHeight * dpr
      canvas.style.width = window.innerWidth + 'px'
      canvas.style.height = window.innerHeight + 'px'
      ctx.setTransform(1, 0, 0, 1, 0, 0)
      ctx.scale(dpr, dpr)

      if (glassCanvasRef.current) {
        glassCanvasRef.current.width = window.innerWidth * dpr
        glassCanvasRef.current.height = window.innerHeight * dpr
        glassCanvasRef.current.style.width = window.innerWidth + 'px'
        glassCanvasRef.current.style.height = window.innerHeight + 'px'
        glassCtx?.setTransform(1, 0, 0, 1, 0, 0)
        glassCtx?.scale(dpr, dpr)
      }

      // 重建 strands
      const opts = {
        speed,
        amplitude,
        waviness,
        thickness,
        glow,
        taper,
        spread,
        intensity,
        saturation,
        opacity,
        scale,
        glass,
        refraction,
        dispersion,
        glassSize,
        hueShift,
      }
      strandsRef.current = colors.slice(0, actualCount).map((color, i) => {
        return new Strand(window.innerWidth, window.innerHeight, color, i, actualCount, opts)
      })
    }

    resize()
    window.addEventListener('resize', resize)
    window.addEventListener('mousemove', handleMouseMove, { passive: true })
    window.addEventListener('mouseleave', handleMouseLeave)
    window.addEventListener('touchmove', handleTouchMove, { passive: true })
    window.addEventListener('touchend', handleTouchEnd)

    const draw = (now) => {
      const dt = Math.min((now - lastTime) / 1000, 0.1) // cap delta
      lastTime = now

      const logicalW = window.innerWidth
      const logicalH = window.innerHeight

      ctx.clearRect(0, 0, logicalW, logicalH)

      // 玻璃效果（可选）
      if (glass && glassCtx) {
        glassCtx.clearRect(0, 0, logicalW, logicalH)
      }

      const mouse = mouseRef.current

      strandsRef.current.forEach((strand) => {
        strand.update(logicalW, logicalH, mouse, dt)
        strand.draw(ctx, logicalW, logicalH)
      })

      // 玻璃光斑（跟随鼠标的高光斑点）
      if (glass && glassCtx && mouse.x > 0) {
        const gSize = 180 * glassSize
        const grad = glassCtx.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, gSize)
        const disp = dispersion * 0.06
        grad.addColorStop(0, `rgba(255,255,255,${0.08 * refraction})`)
        grad.addColorStop(0.3, `rgba(34,211,238,${0.04 * refraction})`)
        grad.addColorStop(0.6, `rgba(168,85,247,${0.02 * disp})`)
        grad.addColorStop(1, 'rgba(0,0,0,0)')
        glassCtx.fillStyle = grad
        glassCtx.fillRect(mouse.x - gSize, mouse.y - gSize, gSize * 2, gSize * 2)
      }

      // 饱和度叠加（在 canvas 上叠加一层半透明色块）
      if (saturation > 1) {
        const satAlpha = (saturation - 1) * 0.04
        ctx.fillStyle = `rgba(10,10,15,${satAlpha})`
        ctx.fillRect(0, 0, logicalW, logicalH)
      }

      rafRef.current = requestAnimationFrame(draw)
    }

    rafRef.current = requestAnimationFrame(draw)

    return () => {
      cancelAnimationFrame(rafRef.current)
      window.removeEventListener('resize', resize)
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('mouseleave', handleMouseLeave)
      window.removeEventListener('touchmove', handleTouchMove)
      window.removeEventListener('touchend', handleTouchEnd)
    }
  }, [
    colors,
    actualCount,
    speed,
    amplitude,
    waviness,
    thickness,
    glow,
    taper,
    spread,
    intensity,
    saturation,
    opacity,
    scale,
    glass,
    refraction,
    dispersion,
    glassSize,
    hueShift,
    handleMouseMove,
    handleMouseLeave,
    handleTouchMove,
    handleTouchEnd,
  ])

  return (
    <div className="absolute inset-0 pointer-events-none" style={{ zIndex: 0 }}>
      <canvas ref={canvasRef} className="absolute inset-0" />
      {glass && (
        <canvas
          ref={glassCanvasRef}
          className="absolute inset-0"
          style={{ mixBlendMode: 'overlay' }}
        />
      )}
    </div>
  )
}
