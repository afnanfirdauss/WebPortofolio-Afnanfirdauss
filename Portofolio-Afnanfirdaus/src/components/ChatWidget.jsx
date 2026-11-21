import { useEffect, useState } from 'react'

export default function ChatWidget({ t, phone, lang }) {
  const [open, setOpen] = useState(false)
  const [message, setMessage] = useState('')

  useEffect(() => {
    if (!open) return undefined
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open])

  const send = (text) => {
    const clean = text.trim()
    if (!clean) return
    const url = `https://wa.me/${phone}?text=${encodeURIComponent(clean)}`
    window.open(url, '_blank', 'noopener,noreferrer')
    setMessage('')
    setOpen(false)
  }

  const quickMessage = (reply) =>
    lang === 'id'
      ? `Halo Afnan, saya ingin ${reply.toLowerCase()}.`
      : `Hi Afnan, I would like to ${reply.toLowerCase()}.`

  return (
    <div className={`chat-widget${open ? ' is-open' : ''}`}>
      {open && (
        <div className="chat-panel" role="dialog" aria-label={t.chat.title}>
          <div className="chat-head">
            <div>
              <strong>{t.chat.title}</strong>
              <small>
                <i /> {t.chat.status}
              </small>
            </div>
            <button
              className="chat-close"
              type="button"
              onClick={() => setOpen(false)}
              aria-label={t.chat.close}
            >
              ×
            </button>
          </div>

          <div className="chat-body">
            <p className="chat-bubble">{t.chat.intro}</p>
            <div className="chat-quick">
              {t.chat.quickReplies.map((reply) => (
                <button key={reply} type="button" onClick={() => send(quickMessage(reply))}>
                  {reply}
                </button>
              ))}
            </div>
          </div>

          <form
            className="chat-form"
            onSubmit={(event) => {
              event.preventDefault()
              send(message)
            }}
          >
            <input
              type="text"
              value={message}
              placeholder={t.chat.placeholder}
              aria-label={t.chat.placeholder}
              onChange={(event) => setMessage(event.target.value)}
            />
            <button type="submit" aria-label={t.chat.send}>
              ↗
            </button>
          </form>
        </div>
      )}

      <button
        className="chat-fab"
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-label={open ? t.chat.close : t.chat.open}
        aria-expanded={open}
      >
        {open ? '×' : '✆'}
      </button>
    </div>
  )
}
