export default function ProjectVisual({ type, image, alt }) {
  if (image) {
    return (
      <div className="project-art project-art-shot">
        <img src={image} alt={alt ?? 'Project screenshot'} loading="lazy" />
      </div>
    )
  }

  if (type === 'wallet') {
    return (
      <div className="project-art art-wallet">
        <div className="art-grid" />
        <div className="wallet-card">
          <div className="wallet-card-top">
            <span>DUITFLOW</span>
            <span>◉</span>
          </div>
          <small>TOTAL BALANCE</small>
          <strong>Rp 12.840.000</strong>
          <svg className="mini-chart" viewBox="0 0 200 48" preserveAspectRatio="none">
            <polygon
              className="fill"
              points="0,42 18,36 36,39 54,24 72,30 90,14 108,22 126,10 144,18 162,6 180,12 200,2 200,48 0,48"
            />
            <polyline points="0,42 18,36 36,39 54,24 72,30 90,14 108,22 126,10 144,18 162,6 180,12 200,2" />
          </svg>
        </div>
        <span className="floating-tick tick-a">+12.4%</span>
        <span className="floating-tick tick-b">LIVE DATA</span>
      </div>
    )
  }

  if (type === 'travel') {
    return (
      <div className="project-art art-travel">
        <div className="art-grid" />
        <div className="travel-sun" />
        <div className="travel-hill hill-one" />
        <div className="travel-hill hill-two" />
        <div className="travel-label">
          EXPLORE
          <br />
          THE UNKNOWN
        </div>
        <span className="travel-coord">06° 12' S — 106° 49' E</span>
      </div>
    )
  }

  return (
    <div className="project-art art-health">
      <div className="art-grid" />
      <div className="health-cross">+</div>
      <div className="health-panel">
        <span>MEDIQUEUE / PATIENT OVERVIEW</span>
        <strong>Good morning!</strong>
        <div className="health-row">
          <i /> Appointment confirmed
        </div>
        <div className="health-row">
          <i /> Registration complete
        </div>
        <div className="health-stat">
          <b>128</b>
          <small>Patients today</small>
        </div>
      </div>
    </div>
  )
}
