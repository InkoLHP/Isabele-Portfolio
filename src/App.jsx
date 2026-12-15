import React, { useState } from 'react'
import { ArrowDownRight, ArrowUpRight, Code2, Heart, Mail, Sparkles } from 'lucide-react'
import ChapterRail from './components/ChapterRail.jsx'

const chapters = [
  { start: 0, title: 'Início', thumbnail: '/images/isabele-retrato.png', target: 'inicio' },
  { start: 24, title: 'Projetos', thumbnail: '/images/isabele-cafe.png', target: 'projetos' },
  { start: 49, title: 'Meu kit', thumbnail: '/images/isabele-unifor.png', target: 'kit' },
  { start: 74, title: 'Contato', thumbnail: '/images/isabele-selfie.png', target: 'contato' },
]

const projects = [
  { number: '01', title: 'Dossiê Chase Hudson', kind: 'WEB EXPERIENCE', tech: 'React · TypeScript · Three.js', text: 'Um dossiê interativo de fã com um modelo 3D que você pode girar. Uma página que mistura código, movimento e narrativa visual.', visual: 'dossier', image: '/images/isabele-retrato.png', url: 'https://github.com/InkoLHP' },
  { number: '02', title: 'BiblioUnifor', kind: 'APP ANDROID · EQUIPE', tech: 'Kotlin · Supabase · Google Books API', text: 'Um cantinho digital para leitores: login, avaliações e comentários, com os livros chegando direto da API do Google Books.', visual: 'library', image: '/images/isabele-cafe.png', url: 'https://github.com/InkoLHP/BibliotecaFAH' },
  { number: '03', title: 'Peleja', kind: 'GAME JAM+', tech: 'Godot 4 · GDScript', text: 'Um roguelike de combate por turnos ambientado no sertão. Conceito original e tutorial feitos durante a Game Jam+.', visual: 'game', image: '/images/isabele-unifor.png', url: 'https://github.com/InkoLHP/Jogo-Golden-Godot' },
]

const stacks = ['React', 'TypeScript', 'JavaScript', 'HTML & CSS', 'Tailwind', 'Vite', 'Three.js', 'Kotlin', 'Supabase', 'Godot']

function ProjectVisual({ project }) {
  return <div className={`project-visual ${project.visual}`}>
    <div className="visual-window"><div className="window-top"><span /><span /><span /><small>arquivo_{project.number}.exe</small></div>
      {project.visual === 'dossier' && <><div className="dossier-label">CHASE<br />HUDSON<br /><i>— DOSSIÊ 01</i></div><img src={project.image} alt="" /><span className="round-stamp">OPEN<br />DOSSIER ↗</span></>}
      {project.visual === 'library' && <><div className="book-stack"><span>LEIA<br/>O MUNDO</span><b>✳</b></div><div className="library-note">BIBLIO<br/><strong>UNIFOR</strong><small>um livro de cada vez</small></div><img src={project.image} alt="" /></>}
      {project.visual === 'game' && <><div className="pixel-sun">✳</div><div className="game-copy">PELEJA<small>um jogo de coragem</small><span>▶ JOGAR</span></div><img src={project.image} alt="" /></>}
    </div><span className="visual-caption">FIG. {project.number} — PROJETO AUTORAL / UNIVERSITÁRIO</span>
  </div>
}

function App() {
  const [copied, setCopied] = useState(false)
  const navigateChapter = seconds => {
    const chapter = [...chapters].reverse().find(item => item.start <= seconds) ?? chapters[0]
    document.getElementById(chapter.target)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
  const copyEmail = async () => {
    await navigator.clipboard?.writeText('isabelearagao102@gmail.com')
    setCopied(true)
    window.setTimeout(() => setCopied(false), 1800)
  }

  return <div className="portfolio-shell">
    <div className="ticker"><div className="ticker-track">✳ ESTUDANTE DE CIÊNCIA DA COMPUTAÇÃO <span>✳</span> FRONT-END EM CONSTRUÇÃO <span>✳</span> FORTALEZA, BRASIL <span>✳</span> ESTUDANTE DE CIÊNCIA DA COMPUTAÇÃO <span>✳</span> FRONT-END EM CONSTRUÇÃO <span>✳</span> FORTALEZA, BRASIL <span>✳</span></div></div>
    <header className="topbar"><a className="brand" href="#inicio" aria-label="Isabele Aragão — início">IA<span>®</span></a><nav aria-label="Navegação principal"><a href="#projetos">projetos <sup>03</sup></a><a href="#sobre">sobre</a><a href="#kit">kit de criação</a></nav><a className="contact-pill" href="#contato">vamos conversar <ArrowUpRight size={15}/></a></header>

    <main>
      <section className="hero section-wrap" id="inicio">
        <div className="hero-copy"><div className="eyebrow"><span className="status-light"/> PORTFÓLIO DIGITAL · 2026 <span className="eyebrow-star">✳</span></div>
          <h1>Oi, eu sou<br/>a <span>Isabele.</span></h1>
          <div className="hero-sub"><span className="hand-arrow">↘</span><p>Construo experiências digitais com <em>curiosidade, código</em> e atenção aos detalhes.</p></div>
          <div className="hero-actions"><a className="blue-button" href="#projetos">explorar meu trabalho <ArrowDownRight size={17}/></a><a className="text-link" href="/curriculo-isabele-aragao.pdf" target="_blank" rel="noreferrer">currículo ↗</a></div>
          <div className="hero-foot"><span>ESTUDANTE DE COMPUTAÇÃO<br/>UNIFOR · FORTALEZA, CE</span><span>DESLIZE PARA<br/>EXPLORAR ↓</span></div>
        </div>
        <div className="hero-art"><div className="art-orbit orbit-one"/><div className="art-orbit orbit-two"/><div className="hero-photo"><img src="/images/isabele-retrato.png" alt="Isabele usando boné e camisa listrada"/><div className="photo-corner">ISA<br/>ARAGÃO<br/><span>2026</span></div></div>
          <div className="sticker sticker-blue">PIXEL<br/>DREAMER <span>✳</span></div><div className="sticker sticker-yellow">HTML<br/>HEART ♡</div><div className="sparkle sparkle-a">✳</div><div className="sparkle sparkle-b">✴</div><div className="photo-label">FRONT-END DEV<br/><span>LOADING...</span></div>
        </div>
        <div className="hero-bottomline"><span>INDEPENDENT MIND / OPEN TO COLLABORATIONS</span><span>SCROLL TO START&nbsp; ↓</span></div>
      </section>

      <section className="intro section-wrap" id="sobre"><div className="section-kicker"><span>01 / UM POUCO SOBRE MIM</span><span>F-03 · FORTALEZA</span></div><div className="intro-grid"><h2>Mais do que fazer funcionar,<br/><i>quero fazer sentir.</i></h2><div className="intro-text"><p>Sou estudante de Ciência da Computação na Universidade de Fortaleza e estou descobrindo meu lugar favorito na tecnologia: <strong>o encontro entre design e desenvolvimento front-end.</strong></p><p>Gosto de interfaces com personalidade, de aprender fazendo e de transformar uma ideia em algo que dá vontade de explorar. Atualmente, estudo React, TypeScript e tudo que deixa a web mais interessante.</p><div className="mini-signature">feito com curiosidade <Heart size={14} fill="currentColor"/></div></div></div><div className="intro-scribble" aria-hidden="true">✳</div></section>

      <section className="projects section-wrap" id="projetos"><div className="section-kicker"><span>02 / COISAS QUE FIZ</span><span>SELEÇÃO 2024—26</span></div><div className="projects-heading"><h2>Projetos com<br/><i>vida própria.</i></h2><p>Experimentos, trabalhos e ideias<br/>que saíram da minha cabeça<br/>e ganharam forma.</p></div>
        <div className="project-list">{projects.map((project, i) => <article className={`project-card project-${i + 1}`} key={project.number}><ProjectVisual project={project}/><div className="project-info"><div className="project-meta"><span>{project.kind}</span><span>0{Number(project.number)} / 03</span></div><h3>{project.title}</h3><p className="project-text">{project.text}</p><div className="project-tech">{project.tech.split(' · ').map(tag => <span key={tag}>{tag}</span>)}</div><a className="project-link" href={project.url} target="_blank" rel="noreferrer">ver código no GitHub <ArrowUpRight size={16}/></a></div></article>)}</div>
      </section>

      <section className="toolkit section-wrap" id="kit"><div className="section-kicker"><span>03 / MINHA CAIXA DE FERRAMENTAS</span><span>SEMPRE APRENDENDO ↗</span></div><div className="toolkit-grid"><div><h2>Pequenas<br/>ferramentas,<br/><i>grandes ideias.</i></h2><p className="toolkit-copy">Meu foco está no front-end, mas adoro entender como as peças conversam por trás da tela.</p></div><div className="toolkit-content"><div className="sticker-label">CURRENTLY PLAYING <span>▶</span></div><div className="stack-cloud">{stacks.map((item, i) => <span className={`stack-chip chip-${i + 1}`} key={item}>{item}</span>)}</div><div className="toolkit-note">// aprendendo, testando,<br/>&nbsp;&nbsp;fazendo de novo :)</div><div className="learning-card"><span className="learning-icon"><Code2 size={18}/></span><div><small>FOCO AGORA</small><strong>Interfaces front-end<br/>com carinho nos detalhes</strong></div><span className="learning-blink">●</span></div></div></div></section>

      <section className="contact section-wrap" id="contato"><div className="contact-bg-star" aria-hidden="true">✳</div><div className="section-kicker"><span>04 / SUA VEZ</span><span>CAIXA DE ENTRADA ABERTA</span></div><div className="contact-layout"><div><span className="contact-overline">TEM UMA IDEIA, UM ESTÁGIO OU UM OI?</span><h2>Vamos fazer<br/><i>algo legal?</i></h2><p>Estou buscando minha próxima oportunidade para aprender, colaborar e criar boas experiências na web.</p></div><div className="contact-card"><span className="contact-card-label">MANDE UM SINAL ♡</span><button className="email-button" onClick={copyEmail}><Mail size={18}/><span>{copied ? 'e-mail copiado!' : 'isabelearagao102@gmail.com'}</span><ArrowUpRight size={17}/></button><a href="https://github.com/InkoLHP" target="_blank" rel="noreferrer" className="social-link"><span className="linkedin-mark">GH</span><span>github.com/InkoLHP</span><ArrowUpRight size={16}/></a><a href="https://www.linkedin.com/in/isabele-arag%C3%A3o-guerra-42b81435a/" target="_blank" rel="noreferrer" className="social-link"><span className="linkedin-mark">in</span><span>LinkedIn · Isabele Aragão</span><ArrowUpRight size={16}/></a><div className="availability"><span className="status-light"/> DISPONÍVEL PARA ESTÁGIO</div></div></div>
        <footer><a className="brand footer-brand" href="#inicio">IA<span>®</span></a><span>FEITO À MÃO, EM FORTALEZA <Sparkles size={13}/></span><span>© ISABELE ARAGÃO · 2026</span><a href="#inicio">VOLTAR AO TOPO ↑</a></footer>
      </section>
    </main>
    <div className="rail-dock"><span>NAVEGUE PELA PÁGINA</span><ChapterRail chapters={chapters} duration={100} defaultValue={0} onCommit={navigateChapter} accentColor="#74d6ff" surfaceColor="#182037" inkColor="#fffdf8" step={1}/></div>
  </div>
}

export default App
