import React, { useRef, useState } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import {
  Code2,
  Server,
  Database,
  Palette,
  Globe,
  GitBranch,
  Sparkles,
  Layers,
  Terminal,
  Layout,
} from 'lucide-react'

const SKILL_CATEGORIES = [
  {
    key: 'frontend',
    label: '前端开发',
    icon: Layout,
    description: '构建现代化、响应式的用户界面',
    items: [
      { name: 'React', level: 85 },
      { name: 'Vue.js', level: 80 },
      { name: 'TypeScript', level: 75 },
      { name: 'Tailwind CSS', level: 88 },
      { name: 'Next.js', level: 70 },
      { name: 'HTML/CSS', level: 92 },
    ],
  },
  {
    key: 'backend',
    label: '后端开发',
    icon: Server,
    description: '构建稳健的服务端应用与 API',
    items: [
      { name: 'Node.js', level: 78 },
      { name: 'Python', level: 72 },
      { name: 'Spring Boot', level: 65 },
      { name: 'RESTful API', level: 85 },
      { name: 'WebSocket', level: 60 },
      { name: 'JWT/Auth', level: 78 },
    ],
  },
  {
    key: 'database',
    label: '数据库 & 工具',
    icon: Database,
    description: '数据管理与开发工具链',
    items: [
      { name: 'MySQL', level: 80 },
      { name: 'MongoDB', level: 72 },
      { name: 'Redis', level: 65 },
      { name: 'Git', level: 85 },
      { name: 'Docker', level: 60 },
      { name: 'Linux', level: 68 },
    ],
  },
  {
    key: 'design',
    label: '设计 & 其他',
    icon: Palette,
    description: 'UI/UX 设计与其他技能',
    items: [
      { name: 'Figma', level: 75 },
      { name: 'UI/UX 设计', level: 70 },
      { name: 'PhotoShop', level: 65 },
      { name: 'Premiere Pro', level: 60 },
      { name: '技术写作', level: 72 },
      { name: '团队协作', level: 88 },
    ],
  },
]

function SkillBar({ name, level, delay, isInView }) {
  return (
    <div className="mb-4">
      <div className="flex items-center justify-between mb-1.5">
        <span className="text-sm font-medium text-slate-300">{name}</span>
        <span className="text-xs text-slate-500 tabular-nums">{level}%</span>
      </div>
      <div className="h-1.5 rounded-full bg-white/[0.03] overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={isInView ? { width: `${level}%` } : { width: 0 }}
          transition={{ duration: 1, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-blue-500"
        />
      </div>
    </div>
  )
}

export default function Skills() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const [activeTab, setActiveTab] = useState('frontend')

  const activeCategory = SKILL_CATEGORIES.find((c) => c.key === activeTab) || SKILL_CATEGORIES[0]

  return (
    <section id="skills" className="relative py-32 md:py-40">
      {/* 背景装饰 */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-1/3 right-1/4 w-[500px] h-[500px] rounded-full bg-blue-500/[0.02] blur-[100px]" />
      </div>

      <div ref={ref} className="section-container">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="mb-16"
        >
          <span className="inline-block text-cyan-400 text-sm font-semibold tracking-widest uppercase mb-3">
            Skills
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-100">
            我的 <span className="text-gradient">能力</span>
          </h2>
          <p className="mt-4 text-slate-500 text-lg max-w-xl">
            持续学习与积累的技术栈
          </p>
        </motion.div>

        {/* 大卡片 */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="glass-card overflow-hidden"
        >
          <div className="flex flex-col lg:flex-row">
            {/* 左侧：Tab 导航 */}
            <div className="lg:w-72 xl:w-80 flex-shrink-0 border-b lg:border-b-0 lg:border-r border-white/[0.04] p-6 lg:p-8">
              <div className="flex lg:flex-col gap-2">
                {SKILL_CATEGORIES.map((cat) => (
                  <button
                    key={cat.key}
                    onClick={() => setActiveTab(cat.key)}
                    className={`flex items-center gap-3 px-4 py-3 rounded-xl text-left transition-all duration-300 text-sm font-medium ${
                      activeTab === cat.key
                        ? 'bg-cyan-400/[0.06] border border-cyan-400/20 text-cyan-400'
                        : 'border border-transparent text-slate-400 hover:text-slate-200 hover:bg-white/[0.02]'
                    }`}
                  >
                    <cat.icon size={18} />
                    <span className="hidden lg:inline">{cat.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* 右侧：技能详情 */}
            <div className="flex-1 p-8 md:p-10 lg:p-12">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.3 }}
                >
                  {/* 类别标题 */}
                  <div className="flex items-center gap-3 mb-8">
                    <span className="flex items-center justify-center w-10 h-10 rounded-xl bg-cyan-400/[0.06] border border-cyan-400/10 text-cyan-400">
                      {React.createElement(activeCategory.icon, { size: 20 })}
                    </span>
                    <div>
                      <h3 className="text-xl font-bold text-slate-100">{activeCategory.label}</h3>
                      <p className="text-sm text-slate-500">{activeCategory.description}</p>
                    </div>
                  </div>

                  {/* 技能条 */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-1">
                    {activeCategory.items.map((skill, i) => (
                      <SkillBar
                        key={skill.name}
                        name={skill.name}
                        level={skill.level}
                        delay={0.1 + i * 0.08}
                        isInView={isInView}
                      />
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
