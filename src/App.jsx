import React, { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { ArrowDownRight, ArrowUpRight, Braces, Code2, Database, GitBranch, Lightbulb, Mail, Moon, Palette, Pause, Play, Sun, Wrench, X } from 'lucide-react'

const portrait = '/images/isabele-retrato-principal.png'
const palettes = [
  { name: 'XP Blue', accent: '#1769c2', highlight: '#53b7f3' },
  { name: 'Lagoon', accent: '#087e83', highlight: '#5ad2c8' },
  { name: 'Berry', accent: '#8055b4', highlight: '#c29be9' },
]

const content = {
  pt: {
    nav: ['projetos', 'habilidades', 'sobre', 'contato'], start: 'iniciar', resume: 'currículo',
    heroTag: 'PORTFÓLIO PESSOAL · FORTALEZA, CE', greeting: 'Oi, eu sou', role: 'estudante de Ciência da Computação na Unifor', intro: 'Tenho me dedicado ao front-end e gosto de cuidar tanto do visual quanto do que acontece por trás da tela. Estou sempre aprendendo com projetos novos.',
    explore: 'ver projetos', aboutEyebrow: '01 / SOBRE MIM', aboutTitle: 'Gosto de entender como as coisas funcionam.', aboutText: 'Sou Isabele Aragão, estudante de Ciência da Computação na Universidade de Fortaleza. Estou no 5º semestre e venho explorando principalmente desenvolvimento front-end.', aboutText2: 'Gosto de aprender fazendo: já trabalhei em um app de biblioteca, em um jogo para a Game Jam+ e em projetos web. Em alguns deles, uso vibe coding e ferramentas de IA para testar caminhos; depois reviso o código e ajusto tudo com cuidado.',
    projectsEyebrow: '02 / PROJETOS', projectsTitle: 'Coisas que fiz', openProject: 'ver no GitHub', more: 'mais sobre o projeto', less: 'mostrar menos', projectRoles: ['PROJETO INDIVIDUAL', 'PROJETO DA UNIFOR · EM GRUPO', 'PROJETO DA GAME JAM+'],
    projectNames: ['Dossiê Chase Hudson', 'BiblioUnifor', 'Peleja'], projectDescriptions: ['Um portfólio interativo de personagem, com uma apresentação 3D que responde ao movimento do mouse.', 'Aplicativo de biblioteca desenvolvido em grupo na Unifor, com busca de livros, avaliações e comentários.', 'Jogo roguelike de combate por turnos ambientado no sertão, criado durante a Game Jam+.'], projectDetails: [
      'Projeto individual de front-end. A proposta mistura narrativa visual com uma interface inspirada em um arquivo de personagem. Explorei componentes reutilizáveis e uma cena 3D interativa.',
      'Projeto acadêmico feito em equipe na Unifor. O app inclui login e recuperação de senha, busca com a API Google Books, avaliações e comentários, com dados armazenados no Supabase.',
      'Projeto desenvolvido para a Game Jam+. Contribuí com o conceito e as ideias centrais do jogo, além de criar o tutorial para apresentar as mecânicas ao jogador.',
    ],
    skillsEyebrow: '03 / HABILIDADES', skillsTitle: 'O que uso e estou aprendendo', skillsGroups: [
      { title: 'LINGUAGENS', icon: Braces, items: [['JavaScript', 'JS'], ['TypeScript', 'TS'], ['Java', 'Ja'], ['Kotlin', 'Kt'], ['Python', 'Py'], ['GDScript', 'GD']] },
      { title: 'FRONT-END', icon: Code2, items: [['React', 'Re'], ['HTML5', '5'], ['CSS3', '3'], ['Tailwind CSS', 'Tw'], ['Vite', 'V'], ['Three.js', '3D']] },
      { title: 'BACK-END & DADOS', icon: Database, items: [['Supabase', 'Sb'], ['SQL', 'SQL'], ['APIs REST', 'API'], ['Integração de serviços', '↔']] },
      { title: 'FERRAMENTAS', icon: Wrench, items: [['Git', 'Git'], ['GitHub', 'GH'], ['VS Code', 'VS'], ['IntelliJ IDEA', 'IJ'], ['Android Studio', 'AS'], ['Godot', 'G']] },
      { title: 'EM EXPLORAÇÃO', icon: Lightbulb, items: [['UI & UX', 'UI'], ['Animação web', 'Fx'], ['Acessibilidade', 'A11y'], ['Design systems', 'DS']] },
      { title: 'MEU JEITO DE CRIAR', icon: GitBranch, items: [['Vibe coding', '</>'], ['Aprender fazendo', '↗'], ['Revisar e iterar', '⟳'], ['IA em alguns projetos', '✳']] },
    ],
    contactEyebrow: '04 / CONTATO', contactTitle: 'Vamos conversar?', contactText: 'Estou procurando uma oportunidade de estágio em desenvolvimento front-end. Também gosto de trocar ideias sobre projetos e sobre o que estou aprendendo.', sendEmail: 'me manda um e-mail', footer: 'FEITO EM FORTALEZA · 2026',
    playerTitle: 'Windows Media Player', playerMenu: ['Arquivo', 'Exibir', 'Reproduzir', 'Ferramentas', 'Ajuda'], playerSubtitle: 'ISABELE ARAGÃO · FORTALEZA', playerPlaying: 'apresentação visual', playerPaused: 'pausado', closeHint: 'esta janela insiste em voltar', glitchTitle: 'Opa, essa janela piscou', glitchText: 'O player está voltando para a área de trabalho.',
    themeLight: 'ativar modo escuro', themeDark: 'ativar modo claro', paletteLabel: 'mudar paleta', languageLabel: 'mudar idioma', status: 'aberta a oportunidades de estágio', aboutTag: 'CIÊNCIA DA COMPUTAÇÃO · UNIFOR',
  },
  en: {
    nav: ['work', 'skills', 'about', 'contact'], start: 'start', resume: 'résumé',
    heroTag: 'PERSONAL PORTFOLIO · FORTALEZA, BRAZIL', greeting: "Hi, I'm", role: 'Computer Science student at Unifor', intro: "I've been focusing on front-end and enjoy caring about both the visuals and what happens behind the screen. I'm always learning through new projects.",
    explore: 'see projects', aboutEyebrow: '01 / ABOUT ME', aboutTitle: 'I like understanding how things work.', aboutText: "I'm Isabele Aragão, a Computer Science student at the University of Fortaleza. I'm in my 5th semester and have been exploring front-end development in particular.", aboutText2: "I learn by making things: I've worked on a library app, a game for Game Jam+, and web projects. I use vibe coding and AI tools in some of them to try out ideas, then review the code and make the result my own.",
    projectsEyebrow: '02 / PROJECTS', projectsTitle: 'Things I have made', openProject: 'view on GitHub', more: 'more about this project', less: 'show less', projectRoles: ['SOLO PROJECT', 'UNIFOR GROUP PROJECT', 'GAME JAM+ PROJECT'],
    projectNames: ['Chase Hudson Dossier', 'BiblioUnifor', 'Peleja'], projectDescriptions: ['An interactive character portfolio with a 3D presentation that responds to mouse movement.', 'A library app built in a team at Unifor, with book search, ratings, and comments.', 'A turn-based roguelike set in the Brazilian backlands, made during Game Jam+.'], projectDetails: [
      'An individual front-end project. The concept combines visual storytelling with an interface inspired by a character dossier. I explored reusable components and an interactive 3D scene.',
      'A team project at Unifor. The app includes login and password recovery, Google Books API search, ratings, and comments, with data stored in Supabase.',
      'A project made for Game Jam+. I contributed the core concept and ideas, and built the tutorial to introduce the game mechanics.',
    ],
    skillsEyebrow: '03 / SKILLS', skillsTitle: "What I use and I'm learning", skillsGroups: [
      { title: 'LANGUAGES', icon: Braces, items: [['JavaScript', 'JS'], ['TypeScript', 'TS'], ['Java', 'Ja'], ['Kotlin', 'Kt'], ['Python', 'Py'], ['GDScript', 'GD']] },
      { title: 'FRONT-END', icon: Code2, items: [['React', 'Re'], ['HTML5', '5'], ['CSS3', '3'], ['Tailwind CSS', 'Tw'], ['Vite', 'V'], ['Three.js', '3D']] },
      { title: 'BACK-END & DATA', icon: Database, items: [['Supabase', 'Sb'], ['SQL', 'SQL'], ['REST APIs', 'API'], ['Service integration', '↔']] },
      { title: 'TOOLS', icon: Wrench, items: [['Git', 'Git'], ['GitHub', 'GH'], ['VS Code', 'VS'], ['IntelliJ IDEA', 'IJ'], ['Android Studio', 'AS'], ['Godot', 'G']] },
      { title: 'EXPLORING', icon: Lightbulb, items: [['UI & UX', 'UI'], ['Web animation', 'Fx'], ['Accessibility', 'A11y'], ['Design systems', 'DS']] },
      { title: 'HOW I CREATE', icon: GitBranch, items: [['Vibe coding', '</>'], ['Learning by making', '↗'], ['Review & iterate', '⟳'], ['AI in some projects', '✳']] },
    ],
    contactEyebrow: '04 / CONTACT', contactTitle: "Let's talk?", contactText: "I'm looking for a front-end development internship. I also enjoy talking about projects and what I'm learning.", sendEmail: 'send me an email', footer: 'MADE IN FORTALEZA · 2026',
    playerTitle: 'Windows Media Player', playerMenu: ['File', 'View', 'Play', 'Tools', 'Help'], playerSubtitle: 'ISABELE ARAGÃO · FORTALEZA', playerPlaying: 'visual introduction', playerPaused: 'paused', closeHint: 'this window keeps coming back', glitchTitle: 'That window flickered', glitchText: 'The player is finding its way back to the desktop.',
    themeLight: 'switch to dark mode', themeDark: 'switch to light mode', paletteLabel: 'change palette', languageLabel: 'change language', status: 'open to internship opportunities', aboutTag: 'COMPUTER SCIENCE · UNIFOR',
  },
}

const projectImages = ['/images/chase-portfolio.png', '/images/bibliounifor.png', '/images/peleja.png']
const projectLinks = ['https://github.com/InkoLHP/Chase-Portfolio', 'https://github.com/InkoLHP/BibliotecaFAH', 'https://github.com/InkoLHP/Peleja']
const projectStacks = [['React', 'TypeScript', 'Vite', 'Three.js'], ['Kotlin', 'Supabase', 'Google Books API'], ['Godot 4', 'GDScript', 'Game Jam+']]

function Player({ t, onClose, dark, glitch }) {
  const [playing, setPlaying] = useState(true)
  const [position, setPosition] = useState(null)
  const drag = useRef(null)
  const playerRef = useRef(null)
  const startDrag = event => {
    if (event.target.closest('button')) return
    const rect = playerRef.current.getBoundingClientRect()
    drag.current = { id: event.pointerId, offsetX: event.clientX - rect.left, offsetY: event.clientY - rect.top }
    setPosition({ x: rect.left, y: rect.top })
    event.currentTarget.setPointerCapture(event.pointerId)
  }
  const moveDrag = event => {
    if (drag.current?.id !== event.pointerId) return
    const maxX = Math.max(0, window.innerWidth - playerRef.current.offsetWidth)
    const maxY = Math.max(0, window.innerHeight - 42)
    setPosition({ x: Math.min(maxX, Math.max(0, event.clientX - drag.current.offsetX)), y: Math.min(maxY, Math.max(0, event.clientY - drag.current.offsetY)) })
  }
  return <motion.section ref={playerRef} className={`xp-player ${glitch ? 'player-glitch' : ''}`} style={position ? { position: 'fixed', left: position.x, top: position.y, right: 'auto' } : undefined} aria-label={t.playerTitle} initial={{ opacity: 0, y: 22, scale: .94 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 12, scale: .96 }} transition={{ type: 'spring', stiffness: 260, damping: 24 }}>
    <div className="xp-titlebar player-dragbar" onPointerDown={startDrag} onPointerMove={moveDrag} onPointerUp={() => { drag.current = null }} onPointerCancel={() => { drag.current = null }}><span className="media-app-icon">♫</span><strong>{t.playerTitle}</strong><div className="window-buttons"><button aria-label="minimize" onClick={() => {}} className="minimize">_</button><button aria-label="maximize" onClick={() => {}} className="maximize">□</button><button aria-label="close media player" onClick={onClose} className="close-window"><X size={13}/></button></div></div>
    <div className="player-menubar">{t.playerMenu.map(label => <span key={label}>{label}</span>)}<span className="player-status-lamp">●</span></div>
    <div className={`player-screen ${dark ? 'screen-dark' : ''}`}><img src={portrait} alt="Isabele Aragão sorrindo"/><span className="player-screen-tag">{t.playerSubtitle}</span><div className="player-now-playing"><span className="equalizer"><i/><i/><i/><i/></span><span>{playing ? t.playerPlaying : t.playerPaused}</span></div></div>
    <div className="player-controls"><div className="player-progress"><span style={{ width: playing ? '43%' : '19%' }}/></div><div className="controls-row"><button aria-label={playing ? 'pause animation' : 'play animation'} onClick={() => setPlaying(value => !value)} className="play-control">{playing ? <Pause size={15}/> : <Play size={15}/>}</button><span className="time-display">{playing ? '00:12' : '00:05'} / 00:28</span><span className="volume-mark">◖))</span><button aria-label={t.closeHint} onClick={onClose} className="player-close-text">×</button></div></div>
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
  const [expandedProject, setExpandedProject] = useState(null)
  const reopenTimer = useRef(null)
  const prefersReducedMotion = useReducedMotion()
  const t = content[language]
  const palette = palettes[paletteIndex]

  useEffect(() => { document.documentElement.lang = language === 'pt' ? 'pt-BR' : 'en'; localStorage.setItem('isa-language', language) }, [language])
  useEffect(() => { localStorage.setItem('isa-dark', String(dark)) }, [dark])
  useEffect(() => { localStorage.setItem('isa-palette', String(paletteIndex)) }, [paletteIndex])
  useEffect(() => {
    const update = () => setClock(new Intl.DateTimeFormat(language === 'pt' ? 'pt-BR' : 'en-US', { timeZone: 'America/Fortaleza', hour: '2-digit', minute: '2-digit' }).format(new Date()))
    update(); const id = window.setInterval(update, 30000); return () => window.clearInterval(id)
  }, [language])
  useEffect(() => () => window.clearTimeout(reopenTimer.current), [])

  const closePlayer = () => {
    setPlayerOpen(false)
    const count = closeAttempts + 1
    setCloseAttempts(count)
    window.clearTimeout(reopenTimer.current)
    if (count >= 5) {
      setGlitch(true)
      reopenTimer.current = window.setTimeout(() => { setGlitch(false); setCloseAttempts(0); setPlayerOpen(true) }, prefersReducedMotion ? 900 : 1800)
    } else reopenTimer.current = window.setTimeout(() => setPlayerOpen(true), 650)
  }
  const changePalette = () => setPaletteIndex(index => (index + 1) % palettes.length)
  return <div className={`xp-site ${dark ? 'theme-dark' : 'theme-light'} ${glitch ? 'is-glitching' : ''}`} style={{ '--xp-accent': palette.accent, '--xp-highlight': palette.highlight }}>
    <div className="desktop-sky" aria-hidden="true"><span className="sky-cloud cloud-a"/><span className="sky-cloud cloud-b"/><span className="xp-hill hill-back"/><span className="xp-hill hill-front"/></div>
    <header className="xp-taskbar"><a href="#inicio" className="start-button" aria-label={t.start}><span className="windows-flag"><i/><i/><i/><i/></span><b>{t.start}</b></a><div className="taskbar-separator"/><a href="#inicio" className="task-app active-app"><span className="tiny-ie">e</span> Isabele Aragão · Portfolio</a><nav className="xp-nav" aria-label="Main navigation">{t.nav.map((label, index) => <a href={['#projetos', '#habilidades', '#sobre', '#contato'][index]} key={label}>{label}</a>)}</nav><div className="taskbar-tools"><a className="resume-shortcut" href="/curriculo-isabele-aragao.pdf" target="_blank" rel="noreferrer"><span>↓</span> {t.resume}</a><button onClick={() => setLanguage(value => value === 'pt' ? 'en' : 'pt')} aria-label={t.languageLabel} className="toolbar-button lang-button">{language === 'pt' ? 'EN' : 'PT'}</button><button onClick={() => setDark(value => !value)} aria-label={dark ? t.themeDark : t.themeLight} title={dark ? t.themeDark : t.themeLight} className="toolbar-button">{dark ? <Sun size={15}/> : <Moon size={15}/>}</button><button onClick={changePalette} aria-label={t.paletteLabel} title={`${t.paletteLabel}: ${palette.name}`} className="toolbar-button palette-button"><Palette size={15}/><i style={{ background: palette.accent }}/></button><div className="system-tray"><span className="tray-network">◉</span><span className="tray-volume">◖))</span><time>{clock}</time></div></div></header>

    <main>
      <section className="hero-desktop" id="inicio"><div className="desktop-icons"><a href="#projetos"><span className="desktop-icon icon-folder">📁</span><small>{language === 'pt' ? 'Meus projetos' : 'My projects'}</small></a><a href="/curriculo-isabele-aragao.pdf" target="_blank" rel="noreferrer"><span className="desktop-icon icon-doc">▤</span><small>{t.resume}.pdf</small></a></div>
        <div className="hero-copy-window"><div className="classic-titlebar"><span className="title-app-icon">✳</span><strong>{language === 'pt' ? 'Bem-vinda ao meu cantinho' : 'Welcome to my little corner'}</strong><span className="window-title-meta">{language === 'pt' ? 'página inicial' : 'home page'}</span></div><div className="hero-copy-content"><div className="hero-label"><span className="online-light"/> {t.heroTag}</div><h1>{t.greeting}<br/><span>Isabele Aragão<span className="name-period">.</span></span></h1><p className="hero-role">{t.role}</p><p className="hero-intro">{t.intro}</p><div className="hero-actions"><a className="xp-button primary-button" href="#projetos">{t.explore}<ArrowDownRight size={15}/></a><a className="xp-button soft-button" href="/curriculo-isabele-aragao.pdf" target="_blank" rel="noreferrer">{t.resume} <ArrowUpRight size={14}/></a></div><div className="hero-signoff"><span>✦ {t.status}</span><span>{t.aboutTag}</span></div></div><div className="window-statusbar"><span>Done</span><span>Internet zone · 100%</span></div></div>
        <AnimatePresence>{playerOpen && <Player t={t} onClose={closePlayer} dark={dark} glitch={glitch}/>}</AnimatePresence>
        <div className="hero-bottom-label">01 — {language === 'pt' ? 'DESKTOP PESSOAL' : 'PERSONAL DESKTOP'} <span>⌄</span></div>
      </section>

      <section className="xp-section about-section" id="sobre"><div className="section-heading"><span className="section-index">{t.aboutEyebrow}</span><span className="section-rule"/><span className="section-coordinate">FORTALEZA, BR · 2026</span></div><div className="about-window xp-window"><div className="classic-titlebar"><span className="title-app-icon">i</span><strong>{language === 'pt' ? 'Sobre Isabele Aragão' : 'About Isabele Aragão'}</strong><span className="window-title-meta">about_me.txt</span></div><div className="about-layout"><div className="about-copy"><h2>{t.aboutTitle}</h2><p>{t.aboutText}</p><p>{t.aboutText2}</p><div className="about-tags"><span>UNIFOR · 5º SEMESTRE</span><span>FORTALEZA, CE</span><span>PT · EN</span></div></div><div className="about-photo-frame"><div className="photo-frame-top"><span>IMG_2026.JPG</span><span>•••</span></div><img src={portrait} alt="Isabele Aragão sorrindo em Fortaleza"/></div></div><div className="window-statusbar"><span>TXT · UTF-8</span><span>1,024 bytes</span></div></div></section>

      <section className="xp-section projects-section" id="projetos"><div className="section-heading"><span className="section-index">{t.projectsEyebrow}</span><span className="section-rule"/><span className="section-coordinate">C:\PORTFOLIO\PROJECTS</span></div><h2 className="section-title">{t.projectsTitle}<span> .</span></h2><div className="project-grid">{t.projectNames.map((name, index) => { const expanded = expandedProject === index; return <article className={`project-window xp-window ${expanded ? 'project-expanded' : ''}`} key={name}><div className="classic-titlebar"><span className={`project-file-icon file-${index}`}>{['CH', 'B', 'P'][index]}</span><strong>{name}</strong><span className="window-title-meta">project_{index + 1}.exe</span><span className="mini-window-controls"><i>_</i><i>□</i></span></div><a className="project-shot" href={projectLinks[index]} target="_blank" rel="noreferrer" aria-label={`${t.openProject}: ${name}`}><img src={projectImages[index]} alt={`${name} screenshot`}/><span className="shot-open">↗</span></a><div className="project-details"><span className="project-type">{t.projectRoles[index]}</span><h3>{name}</h3><p>{t.projectDescriptions[index]}</p><div className="project-stack">{projectStacks[index].map(item => <span key={item}>{item}</span>)}</div><button className="project-expand-button" type="button" aria-expanded={expanded} onClick={() => setExpandedProject(expanded ? null : index)}>{expanded ? t.less : t.more}<span>{expanded ? '−' : '+'}</span></button><AnimatePresence initial={false}>{expanded && <motion.div className="project-extra" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: prefersReducedMotion ? 0 : .22 }}><p>{t.projectDetails[index]}</p></motion.div>}</AnimatePresence><a className="project-visit" href={projectLinks[index]} target="_blank" rel="noreferrer">{t.openProject}<ArrowUpRight size={14}/></a></div><div className="window-statusbar"><span>● {language === 'pt' ? 'arquivo seguro' : 'safe file'}</span><span>#{String(index + 1).padStart(2, '0')}</span></div></article> })}</div></section>

      <section className="xp-section skills-section" id="habilidades"><div className="section-heading"><span className="section-index">{t.skillsEyebrow}</span><span className="section-rule"/><span className="section-coordinate">STACK · EXPLORING</span></div><div className="skills-header"><h2 className="section-title">{t.skillsTitle}<span> .</span></h2><span className="skills-status"><i/> {language === 'pt' ? 'aprendendo sempre' : 'always learning'}</span></div><div className="skills-grid">{t.skillsGroups.map((group, index) => { const Icon = group.icon; return <article className={`skill-window xp-window skill-${index}`} key={group.title}><div className="skill-topline"/><div className="skill-title-row"><span className="skill-number">0{index + 1}</span><Icon size={15} className="skill-category-icon"/><h3>{group.title}</h3></div><div className="skill-tags">{group.items.map(([item, mark]) => <span className="skill-tag" key={item}><i aria-hidden="true">{mark}</i>{item}</span>)}</div></article> })}</div></section>

      <section className="xp-section contact-section" id="contato"><div className="section-heading"><span className="section-index">{t.contactEyebrow}</span><span className="section-rule"/><span className="section-coordinate">SEND MESSAGE.EXE</span></div><div className="contact-layout"><div><h2>{t.contactTitle}<span> .</span></h2><p>{t.contactText}</p></div><div className="contact-actions"><a className="xp-button primary-button" href="mailto:isabelearagao102@gmail.com"><Mail size={16}/>{t.sendEmail}<ArrowUpRight size={14}/></a><a className="contact-social" href="https://github.com/InkoLHP" target="_blank" rel="noreferrer"><GitBranch size={15}/>GitHub <ArrowUpRight size={14}/></a><a className="contact-social" href="https://www.linkedin.com/in/isabele-arag%C3%A3o-guerra-42b81435a/" target="_blank" rel="noreferrer"><span className="linkedin-mark">in</span>LinkedIn <ArrowUpRight size={14}/></a></div></div><footer className="xp-footer"><span>IA.EXE</span><span>{t.footer}</span><a href="#inicio">↑ {language === 'pt' ? 'voltar ao topo' : 'back to top'}</a></footer></section>
    </main>

    <AnimatePresence>{glitch && <motion.div className="close-glitch" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: prefersReducedMotion ? .15 : .07 }} aria-live="polite"><div className="glitch-alert"><div className="classic-titlebar"><span className="title-app-icon">!</span><strong>{t.glitchTitle}</strong></div><p>{t.glitchText}</p></div></motion.div>}</AnimatePresence>
  </div>
}
