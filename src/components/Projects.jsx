import React, { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { ExternalLink, Trophy, Code, Users, Star } from 'lucide-react'

const PROJECTS = [
  {
    title: '“链上职教”——基于区块链的职业技能证书存证与共享平台',
    category: '省级职业院校学生专业技能大赛三等奖',
    description:
      '面向职业院校技能培训与认证场景，利用区块链不可篡改特性，实现学生技能证书、竞赛获奖、实训经历的可信存证、一键验真与跨校互认。',
    tags: ['Node.js', 'Fabric', 'MySQL', 'React', 'Docker'],
    highlights: ['省级三等奖', '团队负责人', '获“区块链技术应用”赛项创新奖'],
    color: 'cyan',
  },
  {
    title: 'AI 视觉应用助手',
    category: '全国计算机设计大赛 · 省二等奖',
    description:
      '集成大语言模型 API 的智能学习助手，支持知识问答、智能笔记生成、个性化学习路径推荐，运用 RAG 技术提升回答准确度。',
    tags: ['Vue.js', 'Python FastAPI', 'LangChain', 'PostgreSQL', 'WebSocket'],
    highlights: ['省赛二等奖', 'AI 集成', '团队协作'],
    color: 'blue',
  },
  {
    title: '“智绘未来”——AIGC辅助非遗文化创新设计平台',
    category: '中国国际大学生设计大赛全国银奖',
    description:
      '面向非遗传承与文创设计领域，融合生成式AI与三维交互技术，为设计师和非遗工坊提供智能纹样生成、3D模型转换、AR虚拟展示及一键式文创产品设计服务。',
    tags: ['React', 'Python', 'Three.js', 'Nginx', 'Midjourney'],
    highlights: ['全国银奖', '团队核心成员', '实时监控'],
    color: 'purple',
  },
]

const colorMap = {
  cyan: {
    border: 'border-cyan-400/20 hover:border-cyan-400/40',
    glow: 'shadow-cyan-500/10 hover:shadow-cyan-500/20',
    badge: 'bg-cyan-400/10 text-cyan-400 border-cyan-400/20',
    tag: 'bg-cyan-400/[0.04] text-cyan-300 border-cyan-400/10',
    icon: 'text-cyan-400',
    line: 'from-cyan-400 to-transparent',
  },
  blue: {
    border: 'border-blue-400/20 hover:border-blue-400/40',
    glow: 'shadow-blue-500/10 hover:shadow-blue-500/20',
    badge: 'bg-blue-400/10 text-blue-400 border-blue-400/20',
    tag: 'bg-blue-400/[0.04] text-blue-300 border-blue-400/10',
    icon: 'text-blue-400',
    line: 'from-blue-400 to-transparent',
  },
  purple: {
    border: 'border-purple-400/20 hover:border-purple-400/40',
    glow: 'shadow-purple-500/10 hover:shadow-purple-500/20',
    badge: 'bg-purple-400/10 text-purple-400 border-purple-400/20',
    tag: 'bg-purple-400/[0.04] text-purple-300 border-purple-400/10',
    icon: 'text-purple-400',
    line: 'from-purple-400 to-transparent',
  },
}

export default function Projects() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="projects" className="relative py-32 md:py-40">
      {/* 背景装饰 */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-0 w-[400px] h-[400px] rounded-full bg-purple-500/[0.02] blur-[100px]" />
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
            Projects
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-100">
            精选 <span className="text-gradient">项目</span>
          </h2>
          <p className="mt-4 text-slate-500 text-lg max-w-xl">
            在校期间参与的竞赛项目与实践作品
          </p>
        </motion.div>

        {/* 项目卡片网格 */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
          {PROJECTS.map((project, i) => {
            const colors = colorMap[project.color]
            return (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 60 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{
                  duration: 0.7,
                  delay: 0.2 + i * 0.15,
                  ease: [0.25, 0.46, 0.45, 0.94],
                }}
                whileHover={{ y: -6 }}
                className={`glass-card p-8 flex flex-col transition-all duration-500 border ${colors.border} ${colors.glow} group`}
              >
                {/* 顶部区域：类别 + 图标 */}
                <div className="flex items-start justify-between mb-6">
                  <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium border ${colors.badge}`}>
                    <Trophy size={12} />
                    {project.category}
                  </span>
                  <span className={`${colors.icon} opacity-40 group-hover:opacity-100 transition-opacity`}>
                    <Code size={24} />
                  </span>
                </div>

                {/* 标题 */}
                <h3 className="text-xl font-bold text-slate-100 mb-3 group-hover:text-white transition-colors">
                  {project.title}
                </h3>

                {/* 描述 */}
                <p className="text-slate-400 text-sm leading-relaxed mb-6 flex-1">
                  {project.description}
                </p>

                {/* 亮点标签 */}
                <div className="flex flex-wrap gap-2 mb-5">
                  {project.highlights.map((h) => (
                    <span
                      key={h}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-medium bg-[#0a0a0f] border border-white/[0.04] text-slate-400"
                    >
                      <Star size={10} className={colors.icon} />
                      {h}
                    </span>
                  ))}
                </div>

                {/* 分割线 */}
                <div className={`h-px w-full bg-gradient-to-r ${colors.line} opacity-30 mb-5`} />

                {/* 技术标签 */}
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className={`px-2.5 py-1 rounded-md text-xs font-medium border ${colors.tag}`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
