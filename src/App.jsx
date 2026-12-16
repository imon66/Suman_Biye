import { useCallback, useEffect, useRef, useState } from 'react'
import { card } from './data'
import { useReveal } from './hooks/useReveal'
import Envelope from './components/Envelope'
import Hero from './components/Hero'
import Couple from './components/Couple'
import ScratchDate from './components/ScratchDate'
import Letter from './components/Letter'
import Gallery from './components/Gallery'
import Venue from './components/Venue'
import Closing from './components/Closing'
import Petals from './components/Petals'
import MusicToggle from './components/MusicToggle'
import { AlponaBand } from './components/Ornaments'
import FlowerConfetti, { burst } from './components/FlowerConfetti'

const MUSIC = Array.isArray(card.music) ? card.music.filter(Boolean) : card.music ? [card.music] : []
const MIME = { m4a: 'audio/mp4', mp3: 'audio/mpeg', ogg: 'audio/ogg', wav: 'audio/wav' }
const mimeOf = (src) => MIME[src.split('.').pop().toLowerCase()]

const preload = (src) =>
  new Promise((resolve) => {
    const img = new Image()
    img.onload = resolve
    img.onerror = resolve
    img.src = src
  })

export default function App() {
  const [ready, setReady] = useState(false)
  const [opened, setOpened] = useState(false)
  const [envelopeGone, setEnvelopeGone] = useState(false)
  const [playing, setPlaying] = useState(false)
  const audioRef = useRef(null)
  const userPaused = useRef(false)
  const resumeOnReturn = useRef(false)

  useReveal(opened)

  useEffect(() => {
    document.title = card.pageTitle
    let cancelled = false
    const fonts = document.fonts ? document.fonts.ready : Promise.resolve()
    const work = Promise.all([fonts, preload(card.hero.photo)])
    const timeout = new Promise((r) => setTimeout(r, 3500))
    Promise.race([work, timeout]).then(() => {
      if (!cancelled) setReady(true)
    })
    return () => {
      cancelled = true
    }
  }, [])

  useEffect(() => {
    document.documentElement.classList.toggle('is-locked', !envelopeGone)
  }, [envelopeGone])

  const playMusic = useCallback(() => {
    const a = audioRef.current
    if (!a) return Promise.resolve(false)
    a.loop = true
    const p = a.play()
    if (!p || typeof p.then !== 'function') return Promise.resolve(!a.paused)
    return p.then(
      () => true,
      () => false,
    )
  }, [])

  // গানের অবস্থা (চলছে / থেমে আছে) বোতামের সঙ্গে মিলিয়ে রাখা
  useEffect(() => {
    const a = audioRef.current
    if (!a) return undefined
    const onPlay = () => setPlaying(true)
    const onPause = () => setPlaying(false)
    a.addEventListener('playing', onPlay)
    a.addEventListener('pause', onPause)
    return () => {
      a.removeEventListener('playing', onPlay)
      a.removeEventListener('pause', onPause)
    }
  }, [])

  // কিছু ব্রাউজারে পাতা খুললেই গান চালু হতে দেয়; না দিলে খাম খোলার সময় চালু হবে
  useEffect(() => {
    if (MUSIC.length) playMusic()
  }, [playMusic])

  // ফোন যদি প্রথমবার গান আটকে দেয়, তাহলে পরের যেকোনো ছোঁয়ায় আবার চেষ্টা করা
  useEffect(() => {
    if (!MUSIC.length || !opened) return undefined
    const retry = (e) => {
      const a = audioRef.current
      if (!a || !a.paused || userPaused.current || document.hidden) return
      // গানের বোতামে ছোঁয়া হলে বোতামই সিদ্ধান্ত নেবে
      if (e.target instanceof Element && e.target.closest('.music-btn')) return
      playMusic()
    }
    const events = ['pointerdown', 'touchend', 'keydown', 'click']
    events.forEach((e) => window.addEventListener(e, retry, { passive: true }))
    return () => events.forEach((e) => window.removeEventListener(e, retry))
  }, [opened, playMusic])

  // অন্য অ্যাপে গেলে গান থামবে, ফিরে এলে আবার চলবে
  useEffect(() => {
    if (!MUSIC.length) return undefined
    const onVis = () => {
      const a = audioRef.current
      if (!a) return
      if (document.hidden) {
        resumeOnReturn.current = !a.paused
        a.pause()
      } else if (resumeOnReturn.current && !userPaused.current) {
        playMusic()
      }
    }
    document.addEventListener('visibilitychange', onVis)
    return () => document.removeEventListener('visibilitychange', onVis)
  }, [playMusic])

  const handleOpen = () => {
    // খাম ছোঁয়াটাই "user gesture" — এখানেই গান চালু করলে iPhone/Android সবেতেই বাজে
    if (MUSIC.length) {
      userPaused.current = false
      playMusic()
    }
    window.scrollTo(0, 0)
    setOpened(true)
    // খাম খোলার আনন্দে বড় করে ফুল আর প্রজাপতি
    setTimeout(() => burst(window.innerWidth / 2, window.innerHeight * 0.5, { flowers: 44, butterflies: 6, power: 1.5 }), 450)
  }

  const toggleMusic = () => {
    const a = audioRef.current
    if (!a) return
    if (a.paused) {
      userPaused.current = false
      playMusic()
    } else {
      userPaused.current = true
      a.pause()
    }
  }

  return (
    <>
      {!envelopeGone && (
        <Envelope ready={ready} opening={opened} onOpen={handleOpen} onDone={() => setEnvelopeGone(true)} />
      )}

      <main className={`card${opened ? ' is-open' : ''}`} aria-hidden={!opened}>
        <Hero />
        <AlponaBand className="alpona" />
        <Couple />
        <AlponaBand className="alpona" />
        <ScratchDate />
        <AlponaBand className="alpona" />
        <Letter />
        <AlponaBand className="alpona" />
        <Gallery />
        <AlponaBand className="alpona" />
        <Venue />
        <AlponaBand className="alpona" />
        <Closing />
      </main>

      {opened && <Petals />}
      <FlowerConfetti />

      {MUSIC.length > 0 && (
        <>
          <audio ref={audioRef} loop preload="auto" playsInline>
            {MUSIC.map((src) => (
              <source key={src} src={src} type={mimeOf(src)} />
            ))}
          </audio>
          {opened && <MusicToggle playing={playing} onToggle={toggleMusic} />}
        </>
      )}
    </>
  )
}
