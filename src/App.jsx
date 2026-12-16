import React, { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { ArrowDownRight, ArrowUpRight, Code2, Heart, Mail, Moon, Palette, Pause, Play, Sun, X } from 'lucide-react'

const photos = ['/images/isabele-main.png', '/images/isabele-retrato.png', '/images/isabele-selfie.png', '/images/isabele-cafe.png']
const palettes = [
  { name: 'XP Blue', accent: '#1769c2', highlight: '#53b7f3' },
  { name: 'Lagoon', accent: '#087e83', highlight: '#5ad2c8' },
  { name: 'Berry', accent: '#8055b4', highlight: '#c29be9' },
]

const content = {
  pt: {
    nav: ['projetos', 'habilidades', 'sobre', 'contato'], start: 'iniciar', resume: 'currículo',
    heroTag: 'PORTFÓLIO PESSOAL · FORTALEZA, CE', greeting: 'Oi, eu sou', role: 'estudante de computação & criadora de interfaces', intro: 'Gosto de transformar ideias em experiências digitais com personalidade. Meu foco é front-end — com curiosidade por tudo que acontece por trás da tela.',
    explore: 'ver projetos', aboutEyebrow: '01 / SOBRE MIM', aboutTitle: 'Código com curiosidade.\nInterfaces com intenção.', aboutText: 'Sou Isabele Aragão, estudante de Ciência da Computação na Universidade de Fortaleza. Estou entrando no 5º semestre e quero me especializar em desenvolvimento front-end.', aboutText2: 'Gosto de aprender construindo: de jogos 2D a experiências web interativas. Em alguns projetos, uso IA e vibe coding para explorar ideias e prototipar — sempre buscando entender, revisar e dar meu toque ao resultado.',
    projectsEyebrow: '02 / PROJETOS', projectsTitle: 'Meus projetos', openProject: 'abrir projeto no GitHub', projectRoles: ['PROJETO INDIVIDUAL', 'PROJETO DA UNIFOR · EM GRUPO', 'PROJETO DA GAME JAM+'],
    projectNames: ['Dossiê Chase Hudson', 'BiblioUnifor', 'Peleja'], projectDescriptions: ['Um portfólio interativo de personagem com uma experiência 3D que responde ao arraste. Um exercício de narrativa visual e componentes reutilizáveis.', 'Aplicativo de biblioteca feito em grupo na Unifor. Tem login, recuperação de senha, avaliações e comentários, com dados no Supabase e livros da API Google Books.', 'Jogo roguelike de combate por turnos ambientado no sertão. Criei o conceito e as ideias centrais, além de desenvolver o tutorial durante a Game Jam+.'],
    skillsEyebrow: '03 / HABILIDADES', skillsTitle: 'O que estou aprendendo e construindo', skillsGroups: [
      { title: 'LINGUAGENS', items: ['JavaScript', 'TypeScript', 'Java', 'Kotlin', 'Python', 'GDScript'] },
      { title: 'FRONT-END', items: ['React', 'HTML5', 'CSS3', 'Tailwind CSS', 'Vite', 'Three.js'] },
      { title: 'BACK-END & DADOS', items: ['Supabase', 'SQL', 'APIs REST', 'Integração de serviços'] },
      { title: 'FERRAMENTAS', items: ['Git', 'GitHub', 'VS Code', 'IntelliJ IDEA', 'Android Studio', 'Godot'] },
      { title: 'EM EXPLORAÇÃO', items: ['UI & UX', 'Animação web', 'Acessibilidade', 'Design systems'] },
      { title: 'MEU JEITO DE CRIAR', items: ['Vibe coding', 'IA para prototipar', 'Aprender fazendo', 'Revisar e iterar'] },
    ],
    aiTitle: 'IA faz parte do meu processo criativo', aiText: 'Em alguns projetos, uso ferramentas de IA para desbloquear ideias, experimentar caminhos e acelerar protótipos. Depois, reviso o que foi gerado e adapto para que a solução faça sentido para o projeto.',
    contactEyebrow: '04 / CONTATO', contactTitle: 'Vamos criar alguma coisa?', contactText: 'Estou buscando uma oportunidade de estágio em desenvolvimento, com foco em front-end. Também adoro conversar sobre ideias e projetos.', sendEmail: 'me manda um e-mail', footer: 'FEITO COM CURIOSIDADE EM FORTALEZA · 2026',
    playerTitle: 'Windows Media Player', playerMenu: ['Arquivo', 'Exibir', 'Reproduzir', 'Ferramentas', 'Ajuda'], playerSubtitle: 'RETRATO · ISABELE.ARAGAO', playerPlaying: 'apresentação visual', playerPaused: 'pausado', closeHint: 'esta janela insiste em voltar', glitchTitle: 'Erro 404', glitchText: 'A janela não foi encontrada. Tentando restaurar...', glitchBack: 'voltando ao normal...',
    themeLight: 'ativar modo escuro', themeDark: 'ativar modo claro', paletteLabel: 'mudar paleta', languageLabel: 'mudar idioma', status: 'conectada · disponível para estágio', aboutTag: 'CIÊNCIA DA COMPUTAÇÃO · UNIFOR',
  },
  en: {
    nav: ['work', 'skills', 'about', 'contact'], start: 'start', resume: 'resume',
    heroTag: 'PERSONAL PORTFOLIO · FORTALEZA, BRAZIL', greeting: "Hi, I'm", role: 'computer science student & interface maker', intro: 'I like turning ideas into digital experiences with personality. My focus is front-end, with curiosity for everything happening behind the screen.',
    explore: 'see projects', aboutEyebrow: '01 / ABOUT ME', aboutTitle: 'Curious about code.\nIntentional about interfaces.', aboutText: "I'm Isabele Aragão, a Computer Science student at the University of Fortaleza. I'm starting my 5th semester and want to specialize in front-end development.", aboutText2: 'I learn by making things, from 2D games to interactive web experiences. On some projects I use AI and vibe coding to explore ideas and prototype, then review the work and shape the result myself.',
    projectsEyebrow: '02 / PROJECTS', projectsTitle: 'Selected projects', openProject: 'view project on GitHub', projectRoles: ['SOLO PROJECT', 'UNIFOR GROUP PROJECT', 'GAME JAM+ PROJECT'],
    projectNames: ['Chase Hudson Dossier', 'BiblioUnifor', 'Peleja'], projectDescriptions: ['An interactive character portfolio with a 3D experience you can rotate. An exploration of visual storytelling and reusable components.', 'A group library app built at Unifor. It includes login, password recovery, ratings and comments, with Supabase data and books from the Google Books API.', 'A turn-based roguelike set in the Brazilian backlands. I created the core concept and ideas, and built the tutorial during Game Jam+.'],
    skillsEyebrow: '03 / SKILLS', skillsTitle: "Things I'm learning and building", skillsGroups: [
      { title: 'LANGUAGES', items: ['JavaScript', 'TypeScript', 'Java', 'Kotlin', 'Python', 'GDScript'] },
      { title: 'FRONT-END', items: ['React', 'HTML5', 'CSS3', 'Tailwind CSS', 'Vite', 'Three.js'] },
      { title: 'BACK-END & DATA', items: ['Supabase', 'SQL', 'REST APIs', 'Service integration'] },
      { title: 'TOOLS', items: ['Git', 'GitHub', 'VS Code', 'IntelliJ IDEA', 'Android Studio', 'Godot'] },
      { title: 'EXPLORING', items: ['UI & UX', 'Web animation', 'Accessibility', 'Design systems'] },
      { title: 'HOW I CREATE', items: ['Vibe coding', 'AI-assisted prototyping', 'Learning by making', 'Review & iterate'] },
    ],
    aiTitle: 'AI is part of my creative process', aiText: 'On some projects, I use AI tools to get unstuck, explore directions and speed up prototypes. Then I review the generated work and adapt it to fit the project.',
    contactEyebrow: '04 / CONTACT', contactTitle: "Let's make something?", contactText: "I'm looking for a development internship focused on front-end. I'm also happy to chat about ideas and projects.", sendEmail: 'send me an email', footer: 'MADE WITH CURIOSITY IN FORTALEZA · 2026',
    playerTitle: 'Windows Media Player', playerMenu: ['File', 'View', 'Play', 'Tools', 'Help'], playerSubtitle: 'PORTRAIT · ISABELE.ARAGAO', playerPlaying: 'visual introduction', playerPaused: 'paused', closeHint: 'this window keeps coming back', glitchTitle: 'Error 404', glitchText: 'Window not found. Attempting recovery...', glitchBack: 'restoring your desktop...',
    themeLight: 'switch to dark mode', themeDark: 'switch to light mode', paletteLabel: 'change palette', languageLabel: 'change language', status: 'online · open to internships', aboutTag: 'COMPUTER SCIENCE · UNIFOR',
  },
}

const projectImages = ['/images/chase-portfolio.png', '/images/bibliounifor.png', '/images/peleja.png']
const projectLinks = ['https://github.com/InkoLHP/Chase-Portfolio', 'https://github.com/InkoLHP/BibliotecaFAH', 'https://github.com/InkoLHP/Peleja']
const projectStacks = [
  ['React', 'TypeScript', 'Vite', 'Three.js'],
  ['Kotlin', 'Supabase', 'Google Books API'],
  ['Godot 4', 'GDScript', 'Game Jam+'],
]

function Player({ t, onClose, dark }) {
  const [slide, setSlide] = useState(0)
  const [playing, setPlaying] = useState(true)
  useEffect(() => {
    if (!playing) return undefined
    const id = window.setInterval(() => setSlide(value => (value + 1) % photos.length), 3600)
    return () => window.clearInterval(id)
  }, [playing])
  return <motion.section className="xp-player" aria-label={t.playerTitle} initial={{ opacity: 0, y: 22, scale: .94 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 12, scale: .96 }} transition={{ type: 'spring', stiffness: 260, damping: 24 }}>
    <div className="xp-titlebar"><span className="media-app-icon">♫</span><strong>{t.playerTitle}</strong><div className="window-buttons"><button aria-label="minimize" onClick={() => {}} className="minimize">_</button><button aria-label="maximize" onClick={() => {}} className="maximize">□</button><button aria-label="close media player" onClick={onClose} className="close-window"><X size={13}/></button></div></div>
    <div className="player-menubar">{t.playerMenu.map(label => <span key={label}>{label}</span>)}<span className="player-status-lamp">●</span></div>
    <div className={`player-screen ${dark ? 'screen-dark' : ''}`}><AnimatePresence mode="wait"><motion.img key={photos[slide]} src={photos[slide]} alt="Isabele Aragão" initial={{ opacity: 0, filter: 'saturate(.55)' }} animate={{ opacity: 1, filter: 'saturate(.82)' }} exit={{ opacity: 0 }} transition={{ duration: .35 }}/></AnimatePresence><span className="player-screen-tag">{t.playerSubtitle}</span><span className="player-screen-count">0{slide + 1} / 0{photos.length}</span><div className="player-now-playing"><span className="equalizer"><i/><i/><i/><i/></span><span>{playing ? t.playerPlaying : t.playerPaused}</span></div></div>
    <div className="player-controls"><div className="player-progress"><span style={{ width: playing ? '43%' : '19%' }}/></div><div className="controls-row"><button aria-label={playing ? 'pause slideshow' : 'play slideshow'} onClick={() => setPlaying(value => !value)} className="play-control">{playing ? <Pause size={15}/> : <Play size={15}/>}</button><span className="time-display">{playing ? '00:12' : '00:05'} / 00:28</span><span className="volume-mark">◖))</span><button aria-label={t.closeHint} onClick={onClose} className="player-close-text">×</button></div></div>
    <div className="player-statusbar"><span>{playing ? '▶' : 'Ⅱ'} {t.playerTitle}</span><span>● {t.closeHint}</span></div>
  </motion.section>
}

export default function App() {
  const [language, setLanguage] = useState(() => localStorage.getItem('isa-language') === 'en' ? 'en' : 'pt')
  const [dark, setDark] = useState(() => localStorage.getItem('isa-dark') === 'true')
  const [paletteIndex, setPaletteIndex] = useState(() => Number(localStorage.getItem('isa-palette') || 0) % palettes.length)
  const [playerOpen, setPlayerOpen] = useState(true)
  const [closeAttempts, setCloseAttempts] = useState(0)
  const [glitch, setGlitch] = useState(false)
  const [clock, setClock] = useState('')
  const reopenTimer = useRef(null)
  const prefersReducedMotion = useReducedMotion()
  const t = content[language]
  const palette = palettes[paletteIndex]

  useEffect(() => {
    document.documentElement.lang = language === 'pt' ? 'pt-BR' : 'en'
    localStorage.setItem('isa-language', language)
  }, [language])
  useEffect(() => {
    localStorage.setItem('isa-dark', String(dark))
  }, [dark])
  useEffect(() => {
    localStorage.setItem('isa-palette', String(paletteIndex))
  }, [paletteIndex])
  useEffect(() => {
    const update = () => setClock(new Intl.DateTimeFormat(language === 'pt' ? 'pt-BR' : 'en-US', { timeZone: 'America/Fortaleza', hour: '2-digit', minute: '2-digit' }).format(new Date()))
    update()
    const id = window.setInterval(update, 30000)
    return () => window.clearInterval(id)
  }, [language])
  useEffect(() => () => window.clearTimeout(reopenTimer.current), [])

  const closePlayer = () => {
    if (prefersReducedMotion) setPlayerOpen(false)
    else setPlayerOpen(false)
    const count = closeAttempts + 1
    setCloseAttempts(count)
    window.clearTimeout(reopenTimer.current)
    if (count >= 5) {
      setGlitch(true)
      reopenTimer.current = window.setTimeout(() => {
        setGlitch(false)
        setCloseAttempts(0)
        setPlayerOpen(true)
      }, 2000)
    } else {
      reopenTimer.current = window.setTimeout(() => setPlayerOpen(true), 750)
    }
  }

  const changePalette = () => setPaletteIndex(index => (index + 1) % palettes.length)
  return <div className={`xp-site ${dark ? 'theme-dark' : 'theme-light'} ${glitch ? 'is-glitching' : ''}`} style={{ '--xp-accent': palette.accent, '--xp-highlight': palette.highlight }}>
    <div className="desktop-sky" aria-hidden="true"><span className="sky-cloud cloud-a"/><span className="sky-cloud cloud-b"/><span className="xp-hill hill-back"/><span className="xp-hill hill-front"/></div>
    <header className="xp-taskbar"><a href="#inicio" className="start-button" aria-label={t.start}><span className="windows-flag"><i/><i/><i/><i/></span><b>{t.start}</b></a><div className="taskbar-separator"/><a href="#inicio" className="task-app active-app"><span className="tiny-ie">e</span> Isabele - Portfolio</a><nav className="xp-nav" aria-label="Main navigation">{t.nav.map((label, index) => <a href={['#projetos', '#habilidades', '#sobre', '#contato'][index]} key={label}>{label}</a>)}</nav><div className="taskbar-tools"><a className="resume-shortcut" href="/curriculo-isabele-aragao.pdf" target="_blank" rel="noreferrer"><span>↓</span> {t.resume}</a><button onClick={() => setLanguage(value => value === 'pt' ? 'en' : 'pt')} aria-label={t.languageLabel} className="toolbar-button lang-button">{language === 'pt' ? 'EN' : 'PT'}</button><button onClick={() => setDark(value => !value)} aria-label={dark ? t.themeDark : t.themeLight} title={dark ? t.themeDark : t.themeLight} className="toolbar-button">{dark ? <Sun size={15}/> : <Moon size={15}/>}</button><button onClick={changePalette} aria-label={t.paletteLabel} title={`${t.paletteLabel}: ${palette.name}`} className="toolbar-button palette-button"><Palette size={15}/><i style={{ background: palette.accent }}/></button><div className="system-tray"><span className="tray-network">◉</span><span className="tray-volume">◖))</span><time>{clock}</time></div></div></header>

    <main>
      <section className="hero-desktop" id="inicio"><div className="desktop-icons"><a href="#projetos"><span className="desktop-icon icon-folder">📁</span><small>{language === 'pt' ? 'Meus projetos' : 'My projects'}</small></a><a href="/curriculo-isabele-aragao.pdf" target="_blank" rel="noreferrer"><span className="desktop-icon icon-doc">▤</span><small>{t.resume}.pdf</small></a></div>
        <div className="hero-copy-window"><div className="classic-titlebar"><span className="title-app-icon">✳</span><strong>{language === 'pt' ? 'Bem-vinda ao meu cantinho' : 'Welcome to my little corner'}</strong><span className="window-title-meta">{language === 'pt' ? 'página inicial' : 'home page'}</span></div><div className="hero-copy-content"><div className="hero-label"><span className="online-light"/> {t.heroTag}</div><h1>{t.greeting}<br/><span>Isabele<span className="name-period">.</span></span></h1><p className="hero-role">{t.role}</p><p className="hero-intro">{t.intro}</p><div className="hero-actions"><a className="xp-button primary-button" href="#projetos">{t.explore}<ArrowDownRight size={15}/></a><a className="xp-button soft-button" href="/curriculo-isabele-aragao.pdf" target="_blank" rel="noreferrer">{t.resume} <ArrowUpRight size={14}/></a></div><div className="hero-signoff"><span>✦ {t.status}</span><span>{t.aboutTag}</span></div></div><div className="window-statusbar"><span>Done</span><span>Internet zone · 100%</span></div></div>
        <div className="hero-sticky-note"><span>✎</span>{language === 'pt' ? 'feito com curiosidade' : 'made with curiosity'}<b>♡</b></div>
        <AnimatePresence>{playerOpen && <Player t={t} onClose={closePlayer} dark={dark}/>}</AnimatePresence>
        <div className="hero-bottom-label">01 — {language === 'pt' ? 'DESKTOP PESSOAL' : 'PERSONAL DESKTOP'} <span>⌄</span></div>
      </section>

      <section className="xp-section about-section" id="sobre"><div className="section-heading"><span className="section-index">{t.aboutEyebrow}</span><span className="section-rule"/><span className="section-coordinate">FORTALEZA, BR · 2026</span></div><div className="about-window xp-window"><div className="classic-titlebar"><span className="title-app-icon">i</span><strong>{language === 'pt' ? 'Sobre Isabele' : 'About Isabele'}</strong><span className="window-title-meta">about_me.txt</span></div><div className="about-layout"><div className="about-copy"><h2>{t.aboutTitle.split('\n').map((line, i) => <React.Fragment key={line}>{i > 0 && <br/>}{line}</React.Fragment>)}</h2><p>{t.aboutText}</p><p>{t.aboutText2}</p><div className="about-tags"><span>UNIFOR · 5º SEMESTRE</span><span>FORTALEZA, CE</span><span>PT · EN</span></div></div><div className="about-photo-frame"><div className="photo-frame-top"><span>IMG_2026.JPG</span><span>●●●</span></div><img src="/images/isabele-main.png" alt="Isabele sorrindo"/><div className="photo-caption">{language === 'pt' ? 'eu, por aí ✷' : 'me, out there ✷'}</div></div></div><div className="window-statusbar"><span>TXT · UTF-8</span><span>1,024 bytes</span></div></div></section>

      <section className="xp-section projects-section" id="projetos"><div className="section-heading"><span className="section-index">{t.projectsEyebrow}</span><span className="section-rule"/><span className="section-coordinate">C:\PORTFOLIO\PROJECTS</span></div><h2 className="section-title">{t.projectsTitle}<span> .</span></h2><div className="project-grid">{t.projectNames.map((name, index) => <article className="project-window xp-window" key={name}><div className="classic-titlebar"><span className={`project-file-icon file-${index}`}>{['CH', 'B', 'P'][index]}</span><strong>{name}</strong><span className="window-title-meta">project_{index + 1}.exe</span><span className="mini-window-controls"><i>_</i><i>□</i></span></div><a className="project-shot" href={projectLinks[index]} target="_blank" rel="noreferrer" aria-label={`${t.openProject}: ${name}`}><img src={projectImages[index]} alt={`${name} screenshot`}/><span className="shot-open">↗</span></a><div className="project-details"><span className="project-type">{t.projectRoles[index]}</span><h3>{name}</h3><p>{t.projectDescriptions[index]}</p><div className="project-stack">{projectStacks[index].map(item => <span key={item}>{item}</span>)}</div><a className="project-visit" href={projectLinks[index]} target="_blank" rel="noreferrer">{t.openProject}<ArrowUpRight size={14}/></a></div><div className="window-statusbar"><span>● {language === 'pt' ? 'arquivo seguro' : 'safe file'}</span><span>#{String(index + 1).padStart(2, '0')}</span></div></article>)}</div></section>

      <section className="xp-section skills-section" id="habilidades"><div className="section-heading"><span className="section-index">{t.skillsEyebrow}</span><span className="section-rule"/><span className="section-coordinate">STACK · EXPLORING</span></div><div className="skills-header"><h2 className="section-title">{t.skillsTitle}<span> .</span></h2><span className="skills-status"><i/> {language === 'pt' ? 'aprendendo sempre' : 'always learning'}</span></div><div className="skills-grid">{t.skillsGroups.map((group, index) => <article className={`skill-window xp-window skill-${index}`} key={group.title}><div className="skill-topline"/><div className="skill-title-row"><span className="skill-number">0{index + 1}</span><h3>{group.title}</h3></div><div className="skill-tags">{group.items.map(item => <span key={item}>{item}</span>)}</div></article>)}</div><div className="ai-note xp-window"><div className="ai-note-icon">AI</div><div><span className="ai-kicker">{language === 'pt' ? 'NO MEU PROCESSO' : 'IN MY PROCESS'}</span><h3>{t.aiTitle}</h3><p>{t.aiText}</p></div><span className="ai-spark">✳</span></div></section>

      <section className="xp-section contact-section" id="contato"><div className="section-heading"><span className="section-index">{t.contactEyebrow}</span><span className="section-rule"/><span className="section-coordinate">SEND MESSAGE.EXE</span></div><div className="contact-layout"><div><h2>{t.contactTitle}<span> .</span></h2><p>{t.contactText}</p></div><div className="contact-actions"><a className="xp-button primary-button" href="mailto:isabelearagao102@gmail.com"><Mail size={16}/>{t.sendEmail}<ArrowUpRight size={14}/></a><a className="contact-social" href="https://github.com/InkoLHP" target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={14}/></a><a className="contact-social" href="https://www.linkedin.com/in/isabele-arag%C3%A3o-guerra-42b81435a/" target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={14}/></a></div></div><footer className="xp-footer"><span>IA.EXE</span><span>{t.footer}</span><a href="#inicio">↑ {language === 'pt' ? 'voltar ao topo' : 'back to top'}</a></footer></section>
    </main>

    <AnimatePresence>{glitch && <motion.div className="blue-screen" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: prefersReducedMotion ? 0 : .08 }} aria-live="assertive"><div className="bsod-content"><img src="/images/isabele-main.png" alt=""/><div className="bsod-error"><div className="classic-titlebar error-title"><strong>{t.glitchTitle}</strong><span>×</span></div><p><b>:(</b> {t.glitchText}</p><small>{t.glitchBack}</small><div className="fake-progress"><span/></div></div></div><div className="bsod-code">STOP: 0x00000404 · ISABELE.EXE · {language === 'pt' ? 'VOLTANDO JÁ' : 'BACK IN A MOMENT'}</div></motion.div>}</AnimatePresence>
    <div className="toast-notice" aria-live="polite">{closeAttempts > 0 && !glitch && !playerOpen ? t.closeHint : ''}</div>
  </div>
}
