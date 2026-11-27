import { referenceIcons } from '../referenceIcons'

const techMap = {
  TypeScript: 'ts',
  JavaScript: 'js',
  React: 'react',
  'Next.js': 'next',
  'Tailwind CSS': 'tailwind',
  'Node.js': 'node',
  Express: 'express',
  Laravel: 'laravel',
  PHP: 'php',
  'PHP / Laravel': 'laravel',
  Python: 'python',
  PostgreSQL: 'postgres',
  MySQL: 'mysql',
  Docker: 'docker',
  AWS: 'aws',
  OpenAI: 'openai',
  Gemini: 'gemini',
  'Google Gemini': 'gemini',
  n8n: 'n8n',
  'Three.js': 'three',
}

const escapeXmlChar = (character) =>
  ({
    '<': '%3C',
    '>': '%3E',
    '"': '%22',
    '#': '%23',
    '%': '%25',
  }[character] || character)

function maskFor(key) {
  const icon = referenceIcons[key]
  const viewBox = icon.vb || '0 0 24 24'
  const svg =
    `<svg xmlns='http://www.w3.org/2000/svg' viewBox='${viewBox}'>` +
    icon.d.map((path) => `<path d="${path}"/>`).join('') +
    '</svg>'

  return `url("data:image/svg+xml,${svg.replace(/[<>"#%]/g, escapeXmlChar)}")`
}

export default function TechIcon({ tech, size = 16, className = '' }) {
  const key = techMap[tech]
  const icon = key ? referenceIcons[key] : null

  if (!icon) {
    return (
      <svg
        className={`sk-lg sk-gen ${className}`.trim()}
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="4.5" y="4.5" width="15" height="15" rx="4" strokeDasharray="3 2.6" />
      </svg>
    )
  }

  const dimension = Math.max(size, icon.min || 0)
  const mask = maskFor(key)

  return (
    <i
      className={`sk-lg ${className}`.trim()}
      style={{
        WebkitMaskImage: mask,
        maskImage: mask,
        width: dimension,
        height: dimension,
      }}
      title={icon.t}
      aria-hidden="true"
    />
  )
}
