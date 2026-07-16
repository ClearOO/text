import React from 'react'
import { motion } from 'framer-motion'
import { ChevronDown, Mail, FileText } from 'lucide-react'

const floatingVariants = {
  animate: {
    y: [0, -15, 0],
    transition: { duration: 6, repeat: Infinity, ease: 'easeInOut' },
  },
}

const stagger = {
  initial: {},
  animate: {
    transition: { staggerChildren: 0.15, delayChildren: 0.3 },
  },
}

const fadeUp = {
  initial: { y: 40, opacity: 0 },
  animate: { y: 0, opacity: 1, transition: { duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] } },
}

export default function Hero() {
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* 暗色渐变遮罩 — 渐变过渡让 Strands 流光从边缘透出 */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(10,10,15,0.55) 0%, rgba(10,10,15,0.35) 50%, rgba(10,10,15,0.15) 100%)',
        }}
      />

      {/* 网格线 */}
      <div
        className="absolute inset-0 opacity-[0.025]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)',
          backgroundSize: '80px 80px',
        }}
      />

      <div className="relative z-10 section-container text-center">
        <motion.div variants={stagger} initial="initial" animate="animate" className="max-w-4xl mx-auto">
          {/* 标签行 */}
          <motion.div variants={fadeUp} className="mb-8">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-cyan-400/20 bg-cyan-400/[0.03] text-cyan-400 text-sm font-medium tracking-wide">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-400" />
              </span>
              广州华立科技职业学院 · 应届毕业生
            </span>
          </motion.div>

          {/* 主标题 */}
          <motion.h1 variants={fadeUp} className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tight mb-6">
            <span className="text-slate-100">Hi, I'm </span>
            <span className="text-gradient">欧建豪</span>
          </motion.h1>

          {/* 副标题 */}
          <motion.p variants={fadeUp} className="max-w-2xl mx-auto text-lg md:text-xl text-slate-400 leading-relaxed mb-10">
            热衷技术创作的应届毕业生，深耕
            <span className="text-cyan-400 font-medium"> AI 视觉设计 </span>
            与
            <span className="text-blue-400 font-medium"> 智能交互 </span>
            开发方向。
            擅长结合创意打造精致流畅、性能出众的数字视觉作品。
          </motion.p>

          {/* CTA 按钮组 */}
          <motion.div variants={fadeUp} className="flex items-center justify-center gap-4 flex-wrap">
            <motion.button
              onClick={() => scrollTo('contact')}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              className="group flex items-center gap-2 px-8 py-3.5 rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-semibold shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40 transition-shadow"
            >
              <Mail size={18} />
              联系我
            </motion.button>

            <motion.button
              onClick={() => scrollTo('projects')}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              className="group flex items-center gap-2 px-8 py-3.5 rounded-full border border-slate-600 text-slate-300 font-semibold hover:border-cyan-400/40 hover:text-cyan-400 transition-all backdrop-blur-sm"
            >
              <FileText size={18} />
              查看项目
            </motion.button>
          </motion.div>
        </motion.div>
      </div>

      {/* 底部滚动提示 */}
      <motion.button
        onClick={() => scrollTo('about')}
        variants={floatingVariants}
        animate="animate"
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-slate-500 hover:text-cyan-400 transition-colors"
      >
        <span className="text-xs tracking-widest uppercase">Scroll</span>
        <ChevronDown size={20} />
      </motion.button>
    </section>
  )
}
