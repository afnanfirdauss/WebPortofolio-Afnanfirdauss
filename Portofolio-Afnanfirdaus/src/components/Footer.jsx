import { GithubIcon, ArrowUpRight } from './Icons'
import { EMAIL, WHATSAPP_NUMBER } from '../data'

export default function Footer({ lang }) {
  return (
    <footer className="ft">
      <div className="sec-wrap">
        <div className="ft-grid">
          <div>
            <h2>Muhamad Afnan Firdaus</h2>
            <p>
              {lang === 'id'
                ? 'Membangun pengalaman web yang rapi, cepat, dan bermakna.'
                : 'Building web experiences that are polished, fast, and meaningful.'}
            </p>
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
            {lang === 'id' ? 'KEMBALI KE ATAS' : 'BACK TO TOP'} <span aria-hidden="true">↑</span>
          </a>
        </div>

        <div className="copy">
          <span>© {new Date().getFullYear()} Muhamad Afnan Firdaus</span>
          <span>{lang === 'id' ? 'DIBUAT DENGAN REACT & TAILWIND' : 'BUILT WITH REACT & TAILWIND'}</span>
        </div>
      </div>
    </footer>
  )
}
