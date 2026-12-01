import { GithubIcon, ArrowUpRight } from './Icons'
import { EMAIL, WHATSAPP_NUMBER } from '../data'

export default function Footer({ t }) {
  return (
    <footer className="ft">
      <div className="sec-wrap">
        <div className="ft-grid">
          <div>
            <a className="ft-logo" href="#home" aria-label={`AFNAN/DEV — ${t.footer.back}`}>
              AFNAN<span>/DEV</span>
            </a>
            <p>{t.footer.tagline}</p>
          </div>

          <div className="ft-links">
            <a href="https://github.com/afnanfirdauss" target="_blank" rel="noreferrer">
              <GithubIcon /> GitHub <ArrowUpRight />
            </a>
            <a href={`mailto:${EMAIL}`}>
              Email <ArrowUpRight />
            </a>
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}`}
              target="_blank"
              rel="noreferrer"
            >
              WhatsApp <ArrowUpRight />
            </a>
          </div>

          <a className="back-top" href="#home">
            {t.footer.back} <span aria-hidden="true">↑</span>
          </a>
        </div>

        <div className="copy">
          <span>{t.footer.copyright.replace('{year}', new Date().getFullYear())}</span>
          <span>{t.footer.built}</span>
        </div>
      </div>
    </footer>
  )
}
