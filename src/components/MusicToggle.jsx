export default function MusicToggle({ playing, onToggle }) {
  return (
    <button
      type="button"
      className={`music-btn${playing ? ' is-playing' : ''}`}
      onClick={onToggle}
      aria-pressed={playing}
      aria-label="গান চালু / বন্ধ"
    >
      <span className="music-bars" aria-hidden="true">
        <i />
        <i />
        <i />
        <i />
      </span>
    </button>
  )
}
