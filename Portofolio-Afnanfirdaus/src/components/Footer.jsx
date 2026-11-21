export default function Footer({ t }) {
  return (
    <footer className="footer section-wrap">
      <a className="brand" href="#home">
        AF<span>.</span>
      </a>

      <div className="social-links">
        <a href="https://github.com/afnanfirdauss" target="_blank" rel="noreferrer">
          GITHUB
        </a>
        <a href="www.linkedin.com/in/afnan-firdaus-884512451" target="_blank" rel="noreferrer">
          LINKEDIN
        </a>
        <a href="https://www.instagram.com/mhmdafnnfrds" target="_blank" rel="noreferrer">
          INSTAGRAM
        </a>
      </div>

      <a className="back-top" href="#home">
        {t.footer.back} ↑
      </a>
    </footer>
  )
}
