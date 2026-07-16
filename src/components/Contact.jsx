import React, { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import {
  Mail,
  Phone,
  MapPin,
  Github,
  Send,
  ArrowUpRight,
  Linkedin,
  MessageCircle,
} from 'lucide-react'

const CONTACT_METHODS = [
  {
    icon: Mail,
    label: '邮箱',
    value: '18211362962@163.com',
    href: 'mailto:18211362962@163.com',
    color: 'from-cyan-400/20 to-cyan-400/5 border-cyan-400/20 hover:border-cyan-400/40 text-cyan-400',
  },
  {
    icon: Phone,
    label: '电话',
    value: '182-1136-2962',
    href: 'tel:18211362962',
    color: 'from-blue-400/20 to-blue-400/5 border-blue-400/20 hover:border-blue-400/40 text-blue-400',
  },
  {
    icon: MapPin,
    label: '所在地',
    value: '广东省广州市',
    href: null,
    color: 'from-purple-400/20 to-purple-400/5 border-purple-400/20 hover:border-purple-400/40 text-purple-400',
  },
]

const SOCIAL_LINKS = [
  { icon: Github, label: 'GitHub', href: '#' },
  { icon: Linkedin, label: 'LinkedIn', href: '#' },
  { icon: MessageCircle, label: '微信', href: '#' },
]

export default function Contact() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const [formState, setFormState] = useState({ name: '', email: '', message: '' })

  const handleSubmit = (e) => {
    e.preventDefault()
    // 预留表单提交逻辑
    alert('感谢您的留言！我会尽快回复。')
    setFormState({ name: '', email: '', message: '' })
  }

  return (
    <section id="contact" className="relative min-h-screen flex items-center justify-center py-32 md:py-40">
      {/* 背景 */}
      <div className="absolute inset-0 pointer-events-none">
        {/* 底光 */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[900px] h-[600px] rounded-full bg-gradient-to-t from-cyan-500/[0.04] via-blue-500/[0.02] to-transparent blur-[120px]" />
        {/* 角落光 */}
        <div className="absolute top-1/4 right-0 w-[400px] h-[400px] rounded-full bg-purple-500/[0.02] blur-[100px]" />
        <div className="absolute bottom-1/4 left-0 w-[350px] h-[350px] rounded-full bg-cyan-500/[0.02] blur-[80px]" />
      </div>

      {/* 网格线 */}
      <div
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      <div ref={ref} className="section-container relative z-10 w-full">
        <div className="max-w-5xl mx-auto">
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="text-center mb-20"
          >
            <span className="inline-block text-cyan-400 text-sm font-semibold tracking-widest uppercase mb-3">
              Contact
            </span>
            <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold text-slate-100 mb-4">
              与我 <span className="text-gradient">联系</span>
            </h2>
            <p className="text-slate-500 text-lg max-w-md mx-auto">
              期待与您的交流与合作
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
            {/* 左侧：联系方式 */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="lg:col-span-2 space-y-4"
            >
              {CONTACT_METHODS.map((method, i) => (
                <motion.a
                  key={method.label}
                  href={method.href || '#'}
                  target={method.href?.startsWith('mailto') || method.href?.startsWith('tel') ? undefined : '_blank'}
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.3 + i * 0.1 }}
                  whileHover={{ x: 4 }}
                  className={`flex items-center gap-4 p-5 rounded-2xl border bg-gradient-to-r transition-all duration-300 cursor-pointer ${method.color}`}
                >
                  <span className="flex items-center justify-center w-11 h-11 rounded-xl bg-white/[0.03] border border-white/[0.04]">
                    <method.icon size={20} />
                  </span>
                  <div>
                    <p className="text-xs text-slate-500 uppercase tracking-wide">{method.label}</p>
                    <p className="text-slate-200 font-semibold text-sm">{method.value}</p>
                  </div>
                  {method.href && (
                    <ArrowUpRight size={14} className="ml-auto text-slate-600" />
                  )}
                </motion.a>
              ))}

              {/* 社交链接 */}
              <div className="flex items-center gap-3 pt-6 px-2">
                <span className="text-xs text-slate-600 tracking-widest uppercase">Social</span>
                <div className="h-px flex-1 bg-white/[0.04]" />
              </div>
              <div className="flex items-center gap-3 px-2">
                {SOCIAL_LINKS.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center w-10 h-10 rounded-xl border border-white/[0.04] bg-white/[0.01] text-slate-500 hover:text-cyan-400 hover:border-cyan-400/30 hover:bg-cyan-400/[0.04] transition-all"
                  >
                    <social.icon size={18} />
                  </a>
                ))}
              </div>
            </motion.div>

            {/* 右侧：联系表单 */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="lg:col-span-3"
            >
              <form onSubmit={handleSubmit} className="glass-card p-8 md:p-10 space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                      姓名
                    </label>
                    <input
                      type="text"
                      value={formState.name}
                      onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                      required
                      placeholder="你的名字"
                      className="w-full px-4 py-3 rounded-xl bg-[#0a0a0f] border border-white/[0.06] text-slate-200 placeholder:text-slate-600 focus:outline-none focus:border-cyan-400/30 focus:ring-1 focus:ring-cyan-400/10 transition-all text-sm"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                      邮箱
                    </label>
                    <input
                      type="email"
                      value={formState.email}
                      onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                      required
                      placeholder="your@email.com"
                      className="w-full px-4 py-3 rounded-xl bg-[#0a0a0f] border border-white/[0.06] text-slate-200 placeholder:text-slate-600 focus:outline-none focus:border-cyan-400/30 focus:ring-1 focus:ring-cyan-400/10 transition-all text-sm"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                    留言
                  </label>
                  <textarea
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    required
                    rows={5}
                    placeholder="写下你想说的话..."
                    className="w-full px-4 py-3 rounded-xl bg-[#0a0a0f] border border-white/[0.06] text-slate-200 placeholder:text-slate-600 focus:outline-none focus:border-cyan-400/30 focus:ring-1 focus:ring-cyan-400/10 transition-all text-sm resize-none"
                  />
                </div>

                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="flex items-center gap-2 px-8 py-3.5 rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-semibold shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40 transition-shadow"
                >
                  <Send size={18} />
                  发送消息
                </motion.button>
              </form>
            </motion.div>
          </div>

          {/* 底部版权 */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.7, delay: 0.8 }}
            className="mt-24 text-center"
          >
            <p className="text-slate-600 text-sm">
              © 2025 欧建豪 · 广州华立科技职业学院 · Designed with passion
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
