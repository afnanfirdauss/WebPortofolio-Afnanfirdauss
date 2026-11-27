import { useState } from 'react'
import { ArrowUpRight, CheckIcon, CopyIcon } from './Icons'
import { CV_URL, EMAIL, WHATSAPP_NUMBER } from '../data'

export default function ContactSection({ lang, t }) {
  const isId = lang === 'id'
  const [form, setForm] = useState({ name: '', message: '' })
  const [copied, setCopied] = useState(false)
  const [sent, setSent] = useState(false)

  const greeting = isId
    ? 'Halo Afnan, saya ingin mendiskusikan sebuah proyek.'
    : 'Hi Afnan, I would like to discuss a project.'

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL)
      setCopied(true)
      setTimeout(() => setCopied(false), 2400)
    } catch {
      window.location.href = `mailto:${EMAIL}`
    }
  }

  const submit = (event) => {
    event.preventDefault()
    const text = t.contact.form.template
      .replace('{name}', form.name.trim() || '-')
      .replace('{message}', form.message.trim() || '-')
    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`,
      '_blank',
      'noopener,noreferrer',
    )
    setSent(true)
  }

  return (
    <section className="sec contact" id="contact">
      <div className="contact-glow" aria-hidden="true" />
      <div className="sec-wrap">
        <div className="section-kicker" data-reveal>
          <span>08</span> / {t.contact.kicker}
        </div>

        <div className="contact-hero" data-reveal>
          <p className="contact-overline">{t.contact.overline}</p>
          <h2>
            {t.contact.h2a}
            <br />
            <em>{t.contact.h2em}</em>
          </h2>
          <p className="contact-lead">
            {isId
              ? 'Ceritakan idemu. Saya akan membantu merangkai kebutuhan, desain, dan kode menjadi produk yang siap dipakai.'
              : 'Tell me your idea. I will help turn requirements, design, and code into a product that is ready to use.'}
          </p>
        </div>

        <div className="ch-primary" data-reveal>
          <span className="ic" aria-hidden="true">WA</span>
          <div className="ch-tx">
            <small>
              <span className="dot" aria-hidden="true" />
              {isId ? 'BALAS CEPAT VIA WHATSAPP' : 'QUICK REPLY ON WHATSAPP'}
            </small>
            <b>{WHATSAPP_NUMBER.replace(/^62/, '+62 ')}</b>
            <span className="ch-note">{t.chat.status}</span>
          </div>
          <a
            className="ch-go"
            href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(greeting)}`}
            target="_blank"
            rel="noreferrer"
          >
            {t.contact.whatsapp} <ArrowUpRight />
          </a>
        </div>

        <div className="contact-cols">
          <form className="fm" onSubmit={submit} data-reveal>
            <div className="form-head">
              <h3>{t.contact.form.title}</h3>
              <span>AF / CONTACT</span>
            </div>

            <div className="form-row">
              <label className="field">
                <span>{t.contact.form.name}</span>
                <input
                  type="text"
                  value={form.name}
                  placeholder={t.contact.form.namePlaceholder}
                  onChange={(event) => setForm({ ...form, name: event.target.value })}
                />
              </label>
              <label className="field">
                <span>{t.contact.form.message}</span>
                <input
                  type="text"
                  value={form.message}
                  placeholder={t.contact.form.messagePlaceholder}
                  onChange={(event) => setForm({ ...form, message: event.target.value })}
                />
              </label>
            </div>

            <button className="btn-w" type="submit">
              {t.contact.form.submit} <ArrowUpRight />
            </button>
            <p className={`form-hint${sent ? ' ok' : ''}`}>
              {sent ? `✓ ${t.contact.form.note}` : t.contact.form.note}
            </p>
          </form>

          <div className="contact-links" data-reveal>
            <button type="button" className="btn-o" onClick={copyEmail}>
              {copied ? <CheckIcon /> : <CopyIcon />}
              {copied ? (isId ? 'Email disalin' : 'Email copied') : EMAIL}
            </button>
            <a className="btn-o" href={`mailto:${EMAIL}`}>
              {t.contact.email} <ArrowUpRight />
            </a>
            <a className="btn-o" href={CV_URL} download="CV-Muhamad-Afnan-Firdaus.pdf">
              {t.contact.downloadCv} <ArrowUpRight />
            </a>
          </div>
        </div>

        <div className="contact-bottom">
          <span>{t.contact.bottom1}</span>
          <span>{t.contact.bottom2}</span>
        </div>
      </div>
    </section>
  )
}
