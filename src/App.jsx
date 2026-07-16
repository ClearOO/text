import React, { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Projects from './components/Projects'
import Skills from './components/Skills'
import Contact from './components/Contact'
import PlasmaWave from './components/PlasmaWave'

function App() {
  const [activeSection, setActiveSection] = useState('hero')

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['hero', 'about', 'projects', 'skills', 'contact']
      const scrollPos = window.scrollY + 200

      for (const id of sections) {
        const el = document.getElementById(id)
        if (el && el.offsetTop <= scrollPos && el.offsetTop + el.offsetHeight > scrollPos) {
          setActiveSection(id)
          break
        }
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div className="relative min-h-screen bg-[#0a0a0f] text-slate-200">
      {/* 全局 WebGL 等离子波背景 */}
      <div className="fixed inset-0 z-0">
        <PlasmaWave
          colors={['#A855F7', '#06B6D4']}
          speed1={0.05}
          speed2={0.05}
          dir2={1.0}
          bend1={1.0}
          bend2={0.5}
          focalLength={0.8}
          rotationDeg={0}
          xOffset={0}
          yOffset={0}
          interactivity={0.6}
        />
        {/* 暗色渐变遮罩 — 中心更暗，边缘透出等离子波 */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(10,10,15,0.65) 0%, rgba(10,10,15,0.40) 50%, rgba(10,10,15,0.18) 100%)',
          }}
        />
      </div>

      <Navbar activeSection={activeSection} />
      <main className="relative z-[1]">
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Contact />
      </main>
    </div>
  )
}

export default App
