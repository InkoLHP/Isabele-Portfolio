import React, { useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion, useSpring, useTransform } from 'motion/react'
import './ChapterRail.css'

const clock = (s) => [Math.floor(s / 60), String(Math.floor(s % 60)).padStart(2, '0')].join(':')
const clamp = (v, lo, hi) => Math.min(Math.max(v, lo), hi)

export default function ChapterRail({ chapters, duration, defaultValue = 0, onCommit, accentColor = '#1657df', surfaceColor = '#182037', inkColor = '#fffdf8', height = 7, gap = 4, thumbSize = 14, previewWidth = 148, step = 1, showPreview = true, showTime = true, snap = true, disabled = false, ariaLabel = 'Navegação por capítulos', className = '' }) {
  const total = Math.max(.001, duration)
  const parts = useMemo(() => {
    const list = chapters.filter(c => c.start >= 0 && c.start < total).sort((a, b) => a.start - b.start)
    return list.filter((c, i) => !i || c.start !== list[i - 1].start)
  }, [chapters, total])
  const [time, setTime] = useState(defaultValue)
  const [hover, setHover] = useState(null)
  const [focus, setFocus] = useState(false)
  const drag = useRef(null)
  const reduced = useReducedMotion()
  const at = s => parts.reduce((current, c, i) => c.start <= s ? i : current, 0)
  const index = at(time), peek = clamp(hover ?? time, 0, total), peekIndex = at(peek), preview = parts[peekIndex]
  const follow = useSpring(0, { stiffness: 580, damping: 39, mass: .72 })
  const left = useTransform(follow, v => `clamp(var(--chapter-half), ${v}%, 100% - var(--chapter-half))`)
  const previewAt = s => { const pct = 100 * s / total; if (reduced || hover === null) follow.jump(pct); else follow.set(pct); setHover(s) }
  const seek = (s, done = false) => { const next = clamp(s, 0, total); setTime(next); if (done) onCommit?.(next) }
  const locate = e => {
    const rect = e.currentTarget.getBoundingClientRect(), x = clamp((e.clientX - rect.left) / rect.width, 0, 1) * total
    if (x === total || x === 0) return x
    const near = snap && parts.find(c => Math.abs(x - c.start) * rect.width / total < 7)
    return near ? near.start : clamp(Math.round(x / step) * step, 0, total)
  }
  const keyDown = e => {
    const keys = { ArrowLeft: time - step, ArrowRight: time + step, ArrowUp: time + step, ArrowDown: time - step, Home: 0, End: total, PageUp: parts[Math.min(parts.length - 1, index + 1)].start, PageDown: parts[Math.max(index - 1, 0)].start }
    if (disabled || !(e.key in keys)) return
    e.preventDefault(); setFocus(true); seek(keys[e.key], true)
  }
  return <div className={`chapter-rail ${className}`} style={{ '--chapter-ink': inkColor, '--chapter-surface': surfaceColor, '--chapter-accent': accentColor, '--chapter-width': `${previewWidth}px`, '--chapter-half': `min(50%, ${previewWidth / 2}px)`, opacity: disabled ? .48 : 1 }}>
    <AnimatePresence>{showPreview && !disabled && (hover !== null || focus) && <motion.div key="preview" aria-hidden="true" className="chapter-preview" initial={{ opacity: 0, y: 6, scale: .95 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 4 }} transition={{ duration: reduced ? 0 : .15 }} style={{ left: hover === null ? `clamp(var(--chapter-half), ${100 * time / total}%, 100% - var(--chapter-half))` : left }}>
      {preview?.thumbnail && <div className="chapter-crop"><img className="chapter-image" alt="" src={preview.thumbnail} /></div>}
      <div className="chapter-preview-line"><span className="chapter-title">{preview?.title}</span><span className="chapter-clock">{clock(peek)}</span></div>
    </motion.div>}</AnimatePresence>
    <div className="chapter-caption"><span className="chapter-number">{String(index + 1).padStart(2, '0')}</span><span className="chapter-title">{parts[index]?.title}</span>{showTime && <span className="chapter-clock">{clock(time)}<span className="chapter-total"> / {clock(total)}</span></span>}</div>
    <div className="chapter-track" role="slider" aria-label={ariaLabel} aria-valuemin={0} aria-valuemax={total} aria-valuenow={time} aria-valuetext={`${parts[index]?.title}, ${clock(time)} de ${clock(total)}`} aria-disabled={disabled} tabIndex={disabled ? -1 : 0}
      onKeyDown={keyDown} onFocus={e => setFocus(e.currentTarget.matches(':focus-visible'))} onBlur={() => setFocus(false)}
      onPointerDown={e => { if (disabled || !e.isPrimary || e.button !== 0) return; drag.current = e.pointerId; e.currentTarget.setPointerCapture(e.pointerId); e.currentTarget.focus({ preventScroll: true }); setFocus(false); const next = locate(e); previewAt(next); seek(next) }}
      onPointerMove={e => { if (disabled || !e.isPrimary) return; const next = locate(e); if (e.pointerType !== 'touch' || drag.current === e.pointerId) previewAt(next); if (drag.current === e.pointerId) seek(next) }}
      onPointerLeave={() => { if (drag.current === null) setHover(null) }} onPointerUp={e => { if (drag.current !== e.pointerId) return; drag.current = null; const next = locate(e); seek(next, true); if (e.pointerType !== 'mouse') setHover(null) }}
      onLostPointerCapture={e => { if (drag.current === e.pointerId) { drag.current = null; setHover(null) } }}>
      <div className="chapter-segments">{parts.map((part, i) => { const span = (parts[i + 1]?.start ?? total) - part.start, hot = !disabled && (hover !== null || focus) && peekIndex === i; return <motion.span className="chapter-section" key={part.start} initial={false} animate={{ height: height + (hot ? 4 : 0) }} transition={{ duration: reduced ? 0 : .14 }} style={{ left: `${100 * part.start / total}%`, width: `${100 * span / total}%`, clipPath: `inset(0 ${i === parts.length - 1 ? 0 : gap / 2}px 0 ${i === 0 ? 0 : gap / 2}px round 99px)` }}><span className="chapter-progress" style={{ width: `${100 * clamp((time - part.start) / span, 0, 1)}%` }} />{hot && <span className="chapter-ghost" style={{ width: `${100 * clamp((peek - part.start) / span, 0, 1)}%` }} />}</motion.span> })}</div>
      <motion.span className="chapter-thumb" style={{ width: thumbSize, height: thumbSize, left: `${100 * time / total}%` }} initial={false} animate={{ scale: !reduced && !disabled && (hover !== null || focus) ? 1.21 : 1 }} transition={{ type: 'spring', stiffness: 470, damping: 27 }} />
      {hover !== null && !disabled && <span className="chapter-marker" style={{ left: `${100 * peek / total}%`, height: height + 5 }} />}
    </div>
  </div>
}
