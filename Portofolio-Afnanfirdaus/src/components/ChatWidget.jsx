import { WHATSAPP_NUMBER } from '../data'
import { ArrowUpRight } from './Icons'

export default function ChatWidget({ lang }) {
  const text = lang === 'id'
    ? 'Halo Afnan, saya ingin mendiskusikan sebuah proyek.'
    : 'Hi Afnan, I would like to discuss a project.'

  return (
    <a
      className="chat-fab"
      href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`}
      target="_blank"
      rel="noreferrer"
      aria-label={lang === 'id' ? 'Chat WhatsApp' : 'Chat on WhatsApp'}
      title={lang === 'id' ? 'Chat WhatsApp' : 'Chat on WhatsApp'}
    >
      <span>WA</span>
      <ArrowUpRight />
    </a>
  )
}
