import { useState, useEffect, useRef } from 'react'

/* ================= ВСТРОЕННЫЕ SVG ================= */

function HoneyIcon() {
  return (
    <svg viewBox="0 0 64 64" width="100%" height="100%">
      <defs>
        <linearGradient id="honeyGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffe066" />
          <stop offset="100%" stopColor="#e6a800" />
        </linearGradient>
      </defs>
      <path d="M32 6 L52 16 L52 40 L32 54 L12 40 L12 16 Z" fill="url(#honeyGrad)" stroke="#7a5200" strokeWidth="2" />
      <path d="M32 14 L44 20 L44 36 L32 44 L20 36 L20 20 Z" fill="#fff3b0" opacity="0.6" />
      <circle cx="26" cy="28" r="3" fill="#7a5200" />
      <circle cx="38" cy="28" r="3" fill="#7a5200" />
      <path d="M26 36 Q32 42 38 36" stroke="#7a5200" strokeWidth="2" fill="none" strokeLinecap="round" />
    </svg>
  )
}

function BeeIcon() {
  return (
    <svg viewBox="0 0 64 64" width="100%" height="100%">
      <ellipse cx="32" cy="34" rx="16" ry="14" fill="#ffd93b" stroke="#5a4000" strokeWidth="2" />
      <path d="M18 28 Q32 20 46 28" stroke="#3a2a00" strokeWidth="3" fill="none" />
      <path d="M18 38 Q32 30 46 38" stroke="#3a2a00" strokeWidth="3" fill="none" />
      <ellipse cx="22" cy="20" rx="6" ry="4" fill="#ffffff" opacity="0.7" transform="rotate(-20 22 20)" />
      <ellipse cx="42" cy="20" rx="6" ry="4" fill="#ffffff" opacity="0.7" transform="rotate(20 42 20)" />
      <circle cx="26" cy="32" r="2" fill="#1a1a1a" />
      <circle cx="38" cy="32" r="2" fill="#1a1a1a" />
    </svg>
  )
}

function DiamondMaskIcon() {
  return (
    <svg viewBox="0 0 64 64" width="100%" height="100%">
      <defs>
        <linearGradient id="diaGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#a0e9ff" />
          <stop offset="50%" stopColor="#4fc3f7" />
          <stop offset="100%" stopColor="#1a7fc1" />
        </linearGradient>
      </defs>
      <path d="M12 22 L32 10 L52 22 L46 44 L32 52 L18 44 Z" fill="url(#diaGrad)" stroke="#0d4a75" strokeWidth="2" />
      <path d="M20 28 Q26 24 32 28 Q38 24 44 28" stroke="#0d4a75" strokeWidth="2" fill="none" />
      <path d="M24 38 Q32 44 40 38" stroke="#0d4a75" strokeWidth="2" fill="none" />
    </svg>
  )
}

function DarkScytheIcon() {
  return (
    <svg viewBox="0 0 64 64" width="100%" height="100%">
      <path d="M18 54 L44 14" stroke="#3b2a5a" strokeWidth="5" strokeLinecap="round" />
      <path d="M44 14 Q56 10 54 24 Q44 22 38 30" fill="#7b4dff" stroke="#2a1a4a" strokeWidth="2" />
      <path d="M20 50 L26 46" stroke="#b388ff" strokeWidth="2" />
    </svg>
  )
}

function PetalWandIcon() {
  return (
    <svg viewBox="0 0 64 64" width="100%" height="100%">
      <path d="M16 52 L40 18" stroke="#7a5200" strokeWidth="4" strokeLinecap="round" />
      <circle cx="44" cy="16" r="10" fill="#ff7eb6" stroke="#a8326e" strokeWidth="2" />
      <circle cx="44" cy="16" r="5" fill="#ffd1e6" />
      <path d="M44 6 Q50 10 48 16" fill="#ffb3d1" />
      <path d="M44 26 Q38 22 40 16" fill="#ffb3d1" />
    </svg>
  )
}

function CrownAmuletIcon() {
  return (
    <svg viewBox="0 0 64 64" width="100%" height="100%">
      <defs>
        <linearGradient id="crownGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fff3a0" />
          <stop offset="100%" stopColor="#d4a000" />
        </linearGradient>
      </defs>
      <path d="M12 44 L14 22 L24 32 L32 14 L40 32 L50 22 L52 44 Z" fill="url(#crownGrad)" stroke="#7a5a00" strokeWidth="2" />
      <circle cx="32" cy="30" r="3" fill="#ff4d6d" />
      <circle cx="20" cy="34" r="2" fill="#4fc3f7" />
      <circle cx="44" cy="34" r="2" fill="#4fc3f7" />
    </svg>
  )
}

const iconTypes = [
  { key: 'honey', Icon: HoneyIcon },
  { key: 'bee', Icon: BeeIcon },
  { key: 'diamond', Icon: DiamondMaskIcon },
  { key: 'scythe', Icon: DarkScytheIcon },
  { key: 'wand', Icon: PetalWandIcon },
  { key: 'crown', Icon: CrownAmuletIcon },
]

function createDeck() {
  const deck = [...iconTypes, ...iconTypes].map((item, index) => ({
    id: index,
    key: item.key,
    Icon: item.Icon,
  }))
  return deck.sort(() => Math.random() - 0.5)
}

export default function App() {
  const [cards, setCards] = useState(createDeck)
  const [flipped, setFlipped] = useState([])
  const [matched, setMatched] = useState([])
  const [moves, setMoves] = useState(0)
  const [locked, setLocked] = useState(false)

  const [roundStart, setRoundStart] = useState(() => Date.now())
  const [elapsed, setElapsed] = useState(0)
  const [reaction, setReaction] = useState(0)
  const [history, setHistory] = useState([])

  const flipTimerRef = useRef(null)
  const tickRef = useRef(null)
  const firstFlipTimeRef = useRef(null)
  const reactionTimesRef = useRef([])
  const savedWinRef = useRef(false)

  const isWon = matched.length === cards.length

  useEffect(() => {
    tickRef.current = setInterval(() => {
      if (!savedWinRef.current) {
        setElapsed((Date.now() - roundStart) / 1000)
      }
    }, 100)
    return () => clearInterval(tickRef.current)
  }, [roundStart])

  useEffect(() => {
    if (!isWon || savedWinRef.current) return
    savedWinRef.current = true

    const finalTime = (Date.now() - roundStart) / 1000
    setElapsed(finalTime)

    const reactions = reactionTimesRef.current
    const avgRoundReaction = reactions.length
      ? reactions.reduce((a, b) => a + b, 0) / reactions.length
      : 0

    setHistory((prev) => [
      {
        moves,
        time: finalTime,
        avgReaction: avgRoundReaction,
      },
      ...prev,
    ])
  }, [isWon, moves, roundStart])

  function handleCardClick(card) {
    if (locked || flipped.includes(card.id) || matched.includes(card.id)) {
      return
    }

    const now = Date.now()

    if (flipped.length === 0) {
      firstFlipTimeRef.current = now
    }

    const nextFlipped = [...flipped, card.id]
    setFlipped(nextFlipped)

    if (nextFlipped.length === 2) {
      const rt = (now - (firstFlipTimeRef.current ?? now)) / 1000
      setReaction(rt)
      reactionTimesRef.current.push(rt)

      setMoves((prev) => prev + 1)
      setLocked(true)

      const first = cards.find((item) => item.id === nextFlipped[0])
      const second = cards.find((item) => item.id === nextFlipped[1])

      if (first.key === second.key) {
        setMatched((prev) => [...prev, first.id, second.id])
        setFlipped([])
        setLocked(false)
      } else {
        flipTimerRef.current = setTimeout(() => {
          setFlipped([])
          setLocked(false)
        }, 800)
      }
    }
  }

  useEffect(() => {
    return () => {
      clearTimeout(flipTimerRef.current)
      clearInterval(tickRef.current)
    }
  }, [])

  function restartGame() {
    clearTimeout(flipTimerRef.current)
    setCards(createDeck())
    setFlipped([])
    setMatched([])
    setMoves(0)
    setLocked(false)
    setReaction(0)
    setRoundStart(Date.now())
    setElapsed(0)
    firstFlipTimeRef.current = null
    reactionTimesRef.current = []
    savedWinRef.current = false
  }

  const bestResult = history.length
    ? history.reduce((best, cur) => (cur.moves < best.moves ? cur : best))
    : null
  const lastResult = history[0] || null
  const avgReactionAll = history.length
    ? history.reduce((sum, r) => sum + r.avgReaction, 0) / history.length
    : 0
  const avgRoundTimeAll = history.length
    ? history.reduce((sum, r) => sum + r.time, 0) / history.length
    : 0

  return (
    <div className="app">
      <header className="header">
        <div className="logo">MEMORY GAME</div>
        <p>ТРЕНАЖЕР ПАМЯТИ</p>
      </header>

      <main className="game">
        <h1>Найди все пары</h1>
        <p className="description">Открывай карточки и запоминай расположение</p>

        <div className="stats">
          <div className="stat">
            <span>ХОДЫ</span>
            <strong>{moves}</strong>
          </div>
          <div className="stat">
            <span>НАЙДЕНО ПАР</span>
            <strong>{matched.length / 2} / 6</strong>
          </div>
          <div className="stat">
            <span>ВРЕМЯ РАУНДА</span>
            <strong>{elapsed.toFixed(1)} с</strong>
          </div>
          <div className="stat">
            <span>ВРЕМЯ РЕАКЦИИ (ХОД)</span>
            <strong>{reaction.toFixed(2)} с</strong>
          </div>
        </div>

        <div className="board">
          {cards.map((card) => {
            const isFlipped = flipped.includes(card.id)
            const isMatched = matched.includes(card.id)
            const Icon = card.Icon
            return (
              <button
                key={card.id}
                className={`card ${isFlipped || isMatched ? 'open' : ''} ${isMatched ? 'matched' : ''}`}
                onClick={() => handleCardClick(card)}
                disabled={isFlipped || isMatched || locked}
              >
                <span>{isFlipped || isMatched ? <Icon /> : '?'}</span>
              </button>
            )
          })}
        </div>

        {isWon && (
          <div className="win-message">
            Поздравляем! Все пары найдены! <br />
            Ты справился за {moves} ходов и {elapsed.toFixed(1)} с!
          </div>
        )}

        <button className="restart" onClick={restartGame}>
          Новая игра
        </button>
      </main>

      <section className="results">
        <h2>СТАТИСТИКА РЕЗУЛЬТАТОВ</h2>

        <div className="results-grid">
          <div className="result-card">
            <span>ЛУЧШИЙ РЕЗУЛЬТАТ</span>
            <strong>
              {bestResult ? `${bestResult.moves} ходов · ${bestResult.time.toFixed(1)} с` : '—'}
            </strong>
          </div>

          <div className="result-card">
            <span>ПОСЛЕДНИЙ РЕЗУЛЬТАТ</span>
            <strong>
              {lastResult ? `${lastResult.moves} ходов · ${lastResult.time.toFixed(1)} с` : '—'}
            </strong>
          </div>

          <div className="result-card">
            <span>СРЕДНЕЕ ВРЕМЯ РЕАКЦИИ</span>
            <strong>{history.length ? `${avgReactionAll.toFixed(2)} с` : '—'}</strong>
            <small>по всем сыгранным раундам ({history.length})</small>
          </div>

          <div className="result-card">
            <span>СРЕДНЕЕ ВРЕМЯ РАУНДА</span>
            <strong>{history.length ? `${avgRoundTimeAll.toFixed(1)} с` : '—'}</strong>
            <small>по всем сыгранным раундам</small>
          </div>
        </div>

        <div className="history">
          <span>СПИСОК ПРЕДЫДУЩИХ РЕЗУЛЬТАТОВ</span>
          {history.length === 0 ? (
            <p>Пока нет сыгранных раундов. Заверши игру, чтобы увидеть результат.</p>
          ) : (
            <ul>
              {history.slice(0, 5).map((r, i) => (
                <li key={i}>
                  <b>#{history.length - i}</b> — {r.moves} ходов · {r.time.toFixed(1)} с · реакция {r.avgReaction.toFixed(2)} с
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      <footer>MADE WITH REACT ®</footer>
    </div>
  )
}