import React, { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { User2, MapPin, GraduationCap, Mail, Phone, Github, Calendar } from 'lucide-react'

const INFO_ITEMS = [
  { icon: GraduationCap, label: '毕业院校', value: '广州华立科技职业学院' },
  { icon: Calendar, label: '毕业时间', value: '2027年6月' },
  { icon: MapPin, label: '所在地', value: '广东省广州市' },
  { icon: Mail, label: '邮箱', value: '18211362962@163.com' },
  { icon: Phone, label: '电话', value: '18211362962' },
  { icon: Github, label: 'GitHub', value: 'https://github.com/ClearOO' },
]

export default function About() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="about" className="relative py-32 md:py-40">
      {/* 背景装饰 */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/3 right-0 w-[500px] h-[500px] rounded-full bg-cyan-500/[0.02] blur-[100px]" />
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
            About Me
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-100">
            关于 <span className="text-gradient">我</span>
          </h2>
        </motion.div>

        {/* 大卡片 */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="glass-card overflow-hidden"
        >
          <div className="flex flex-col lg:flex-row">
            {/* 左侧：头像区域 */}
            <div className="relative lg:w-5/12 xl:w-4/12 flex-shrink-0">
              <div className="aspect-[4/3] lg:aspect-auto lg:h-full min-h-[280px] bg-gradient-to-br from-cyan-500/10 via-blue-500/5 to-purple-500/10 flex items-center justify-center relative overflow-hidden">
                {/* 装饰几何图形 */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-48 h-48 md:w-64 md:h-64 rounded-full bg-gradient-to-br from-cyan-400/10 to-blue-500/10 blur-2xl" />
                </div>

                {/* 头像 */}
                <div className="relative z-10 flex flex-col items-center gap-4">
                  <div className="w-28 h-28 md:w-36 md:h-36 rounded-2xl bg-gradient-to-br from-cyan-400 to-blue-500 p-[3px] shadow-2xl shadow-cyan-500/20">
                    <div className="w-full h-full rounded-2xl bg-[#111118] flex items-center justify-center overflow-hidden">
                      <img
                        src="/avatar.jpg"
                        alt="欧建豪"
                        className="w-full h-full object-cover rounded-2xl"
                        onError={(e) => {
                          e.target.style.display = 'none'
                          e.target.nextSibling.style.display = 'flex'
                        }}
                      />
                      <User2 size={56} className="text-cyan-400/60" style={{ display: 'none' }} />
                    </div>
                  </div>
                  <div className="text-center">
                    <h3 className="text-2xl font-bold text-slate-100">欧建豪</h3>
                    <p className="text-cyan-400/80 text-sm font-medium mt-1">Software Developer</p>
                  </div>
                </div>

                {/* 角落装饰线 */}
                <div className="absolute top-8 left-8 w-12 h-12 border-t border-l border-cyan-400/20 rounded-tl-xl" />
                <div className="absolute bottom-8 right-8 w-12 h-12 border-b border-r border-blue-400/20 rounded-br-xl" />
              </div>
            </div>

            {/* 右侧：介绍内容 */}
            <div className="flex-1 p-8 md:p-12 lg:p-16 flex flex-col justify-center">
              <h3 className="text-2xl md:text-3xl font-bold text-slate-100 mb-6">
                热爱技术，<span className="text-gradient">追求卓越</span>
              </h3>

              <p className="text-slate-400 leading-relaxed mb-3 text-base md:text-lg">
                我是广州华立科技职业学院的一名应届毕业生，主修计算机相关专业。
                在校期间系统学习了人工智能基础、UI设计原理、前端开发技术、AI设计应用技术、数字图像设计、
                智能场景创新设计等。系统掌握AI设计核心理论、界面设计规范与前端基础技术,构建了完整的AI设
                计知识体系,并积极参与各类技术竞赛与项目实战。
              </p>
              <p className="text-slate-500 leading-relaxed mb-8 text-base md:text-lg">
                我擅长使用midjourney、comfyUI等AI设计工具，
                同时对 Node.js、Python 等后端技术也有深入实践。
                始终保持对新技术的热情与好奇心，追求编写优雅、可维护的代码。
              </p>

              {/* 信息网格 */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {INFO_ITEMS.map((item, i) => (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, x: -10 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 0.4 + i * 0.08, duration: 0.5 }}
                    className="flex items-center gap-3 group"
                  >
                    <span className="flex items-center justify-center w-9 h-9 rounded-lg bg-cyan-400/[0.06] border border-cyan-400/10 text-cyan-400/70 group-hover:text-cyan-400 group-hover:border-cyan-400/30 transition-all">
                      <item.icon size={16} />
                    </span>
                    <div>
                      <p className="text-xs text-slate-500 uppercase tracking-wide">{item.label}</p>
                      <p className="text-sm text-slate-300 font-medium">{item.value}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
