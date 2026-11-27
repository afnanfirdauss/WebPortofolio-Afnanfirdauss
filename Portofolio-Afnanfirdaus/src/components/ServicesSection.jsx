import {
  UxUiIcon,
  MobileAppIcon,
  CreativeIcon,
  DevelopmentIcon,
} from './Icons'

export default function ServicesSection({ lang }) {
  const isId = lang === 'id'

  const services = [
    {
      id: 'ux-ui',
      number: '01',
      title: 'UX & UI',
      icon: <UxUiIcon />,
      desc: isId
        ? 'Merancang antarmuka yang intuitif, efisien, dan menyenangkan untuk digunakan pengguna.'
        : 'Designing interfaces that are intuitive, efficient, and enjoyable to use.',
    },
    {
      id: 'web-mobile',
      number: '02',
      title: 'Web & Mobile App',
      icon: <MobileAppIcon />,
      desc: isId
        ? 'Mengubah ide menjadi pengalaman digital yang mulus di berbagai perangkat dan ukuran layar.'
        : 'Transforming ideas into seamless digital experiences across all devices.',
    },
    {
      id: 'design-creative',
      number: '03',
      title: 'Design & Creative',
      icon: <CreativeIcon />,
      desc: isId
        ? 'Membangun identitas visual dan aset kreatif yang memperkuat persona produk.'
        : 'Crafting visual identities and digital assets that elevate brand presence.',
    },
    {
      id: 'development',
      number: '04',
      title: 'Development',
      icon: <DevelopmentIcon />,
      desc: isId
        ? 'Mewujudkan konsep dengan kode yang bersih, cepat, dan mudah dirawat.'
        : 'Bringing concepts to life with clean, efficient, and maintainable code.',
    },
  ]

  return (
    <section className="sec services" id="services">
      <div className="sec-wrap">
        <div className="section-kicker" data-reveal>
          <span>02</span> / {isId ? 'LAYANAN' : 'SERVICES'}
        </div>

        <div className="section-heading" data-reveal>
          <h2>
            {isId
              ? 'Berkolaborasi untuk hasil yang berdampak.'
              : 'Collaborating for impactful results.'}
          </h2>
          <p>
            {isId
              ? 'Dari riset dan desain hingga kode produksi — satu alur kerja yang jelas.'
              : 'From research and design to production code — one clear workflow.'}
          </p>
        </div>

        <div className="service-grid">
          {services.map((item, index) => (
            <article
              className="service-card"
              key={item.id}
              data-reveal
              style={{ '--delay': `${index * 80}ms` }}
            >
              <div className="service-top">
                <span className="service-icon">{item.icon}</span>
                <span className="service-no">{item.number}</span>
              </div>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
