import { referenceIcons } from '../referenceIcons'

const TECH_SLUGS = {
  TypeScript: 'ts',
  JavaScript: 'js',
  React: 'react',
  'Next.js': 'next',
  'Tailwind CSS': 'tailwind',
  'Node.js': 'node',
  Express: 'express',
  Laravel: 'laravel',
  PHP: 'php',
  'PHP / Laravel': 'php',
  Python: 'python',
  PostgreSQL: 'postgres',
  MySQL: 'mysql',
  Docker: 'docker',
  AWS: 'aws',
  OpenAI: 'openai',
  Gemini: 'gemini',
  n8n: 'n8n',
  'Three.js': 'three',
}

export default function TechIcon({ tech, size = 16, className = '' }) {
  const slug = TECH_SLUGS[tech]
  const icon = slug && referenceIcons[slug]

  if (!icon) {
    return (
      <i
        className={`tech-icon tech-icon-fallback ${className}`.trim()}
        style={{ width: size, height: size }}
        aria-hidden="true"
      />
    )
  }

  const dimension = Math.max(size, icon.min ?? 0)
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${icon.vb ?? '0 0 24 24'}">${icon.d
    .map((path) => `<path d="${path}"/>`)
    .join('')}</svg>`
  const mask = `url("data:image/svg+xml,${encodeURIComponent(svg)}")`

  return (
    <i
      className={`tech-icon ${className}`.trim()}
      style={{
        WebkitMaskImage: mask,
        maskImage: mask,
        width: dimension,
        height: dimension,
      }}
      title={icon.t ?? tech}
      aria-hidden="true"
    />
  )
}
