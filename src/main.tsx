import React from 'react'
import { createRoot } from 'react-dom/client'
import { profile, type Project, type SiteLink, type SocialLink } from './profile'
import './styles.css'

const externalTarget = (href: string) => href.startsWith('http') ? '_blank' : undefined

function Header() {
  return (
    <header className="topbar">
      <a className="top-avatar" href="#top" aria-label="回到首页">
        <span>{profile.person.avatarText}</span>
      </a>
      <nav className="dock" aria-label="主导航">
        <a className="active" href="#top">Home</a>
        <a href="#writing">Links</a>
        <a href="#projects">Projects</a>
        <a href="#now">Now</a>
        <a href="#contact">More</a>
      </nav>
    </header>
  )
}

function SocialNote({ item }: { item: SocialLink }) {
  return (
    <a className="social-note" href={item.href} target={externalTarget(item.href)} rel="noreferrer">
      <span>{item.label}</span>
    </a>
  )
}

function Hero() {
  return (
    <section className="home-hero" id="top" aria-labelledby="hero-title">
      <div className="confetti" aria-hidden="true">
        <i style={{'--x': '7%', '--y': '18%', '--c': '#e8b5c2'} as React.CSSProperties} />
        <i style={{'--x': '15%', '--y': '72%', '--c': '#d8c875'} as React.CSSProperties} />
        <i style={{'--x': '89%', '--y': '24%', '--c': '#9ebd94'} as React.CSSProperties} />
        <i style={{'--x': '82%', '--y': '78%', '--c': '#94aac7'} as React.CSSProperties} />
        <i style={{'--x': '94%', '--y': '55%', '--c': '#d8b08b'} as React.CSSProperties} />
      </div>

      <div className="hero-avatar" aria-hidden="true">
        <span>{profile.person.avatarText}</span>
      </div>
      <h1 id="hero-title">Hi, I'm {profile.person.name}🤗。</h1>
      <p className="hero-subtitle">A novice who loves to fiddle around. ૮ ・ﻌ・ა</p>
      <p className="hero-line">希望在这个世界上可以留下属于我的痕迹</p>
      <p className="hero-quote">Stay hungry. Stay foolish.</p>
      <div className="tiny-stats" aria-label="个人主页统计">
        <span>{profile.socials.length}</span><span>socials</span><b>·</b>
        <span>{profile.projects.length}</span><span>projects</span><b>·</b>
        <span>{profile.sites.length}</span><span>sites</span>
      </div>
      <div className="social-notes">
        {profile.socials.slice(0, 4).map((item) => <SocialNote key={item.label} item={item} />)}
      </div>
    </section>
  )
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return <h2 className="section-label">{children}</h2>
}

function WritingItem({ item }: { item: SiteLink }) {
  return (
    <article className="writing-row">
      <a href={item.href} target={externalTarget(item.href)} rel="noreferrer">
        <span className="item-meta">Website · {item.type}</span>
        <strong>{item.title}</strong>
        <p>{item.description}</p>
      </a>
    </article>
  )
}

function ProjectItem({ item }: { item: Project }) {
  return (
    <article className="writing-row project-row">
      <a href={item.href} target={externalTarget(item.href)} rel="noreferrer">
        <span className="item-meta">Project · {item.type}</span>
        <strong>{item.title}</strong>
        <p>{item.description}</p>
        <span className="inline-tags">{item.tags.join(' · ')}</span>
      </a>
    </article>
  )
}

function Letters() {
  return (
    <section className="letters" id="now">
      <SectionLabel>Letters</SectionLabel>
      <div className="letter-card">
        <div>
          <span className="item-meta">Midsummer greetings</span>
          <strong>Welcome to write</strong>
          <p>{profile.now.quote}</p>
        </div>
        <div className="letter-actions">
          <a className="soft-button" href="mailto:9033306@gmail.com">Leave a mark ♥</a>
          <a className="soft-button secondary" href="https://gloriar.com/feed" target="_blank" rel="noreferrer">RSS Feed</a>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="site-footer" id="contact">
      <div className="footer-main">
        <div className="footer-brand">
          <a href="#top">{profile.person.name}</a>
          <p>{profile.person.bio}</p>
          <small>© 2023-{new Date().getFullYear()} · Powered by a quiet personal homepage.</small>
        </div>
        <div className="footer-col">
          <h3>关于</h3>
          <a href="https://gloriar.com/about" target="_blank" rel="noreferrer">关于我 ↗</a>
          <a href="https://gloriar.com" target="_blank" rel="noreferrer">个人博客 ↗</a>
        </div>
        <div className="footer-col">
          <h3>更多</h3>
          <a href="#projects">项目</a>
          <a href="https://gloriar.com/bangumi" target="_blank" rel="noreferrer">追番 ↗</a>
        </div>
        <div className="footer-col">
          <h3>联系</h3>
          {profile.socials.map((item) => (
            <a key={item.label} href={item.href} target={externalTarget(item.href)} rel="noreferrer">{item.label} ↗</a>
          ))}
        </div>
      </div>
      <div className="footer-bottom">
        <span>RSS Feed · Sitemap · Subscribe</span>
        <span>Light · <b>System</b> · Dark</span>
      </div>
    </footer>
  )
}

function App() {
  return (
    <>
      <a className="skip" href="#content">跳到内容</a>
      <Header />
      <main id="content" className="page-shell">
        <Hero />

        <section id="writing" className="content-section">
          <SectionLabel>Recent Links</SectionLabel>
          <div className="writing-list">
            {profile.sites.map((item) => <WritingItem key={item.title} item={item} />)}
          </div>
        </section>

        <section id="projects" className="content-section">
          <SectionLabel>Projects</SectionLabel>
          <div className="writing-list">
            {profile.projects.map((item) => <ProjectItem key={item.title} item={item} />)}
          </div>
        </section>

        <Letters />
      </main>
      <Footer />
    </>
  )
}

createRoot(document.getElementById('root')!).render(<App />)
