export function ArrowUpRight({ className = "w-4 h-4" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="7" y1="17" x2="17" y2="7" />
      <polyline points="7 7 17 7 17 17" />
    </svg>
  )
}

export function CopyIcon({ className = "w-4 h-4" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
    </svg>
  )
}

export function CheckIcon({ className = "w-4 h-4" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  )
}

export function CloseIcon({ className = "w-5 h-5" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  )
}

export function ExternalIcon({ className = "w-4 h-4" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
      <polyline points="15 3 21 3 21 9" />
      <line x1="10" y1="14" x2="21" y2="3" />
    </svg>
  )
}

export function GithubIcon({ className = "w-5 h-5" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  )
}

// Service Icons matching the minimal wireframe aesthetic
export function UxUiIcon({ className = "w-6 h-6" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="18" height="18" rx="3" />
      <path d="M3 9h18" />
      <path d="M9 21V9" />
      <circle cx="6" cy="6" r="0.8" fill="currentColor" />
    </svg>
  )
}

export function MobileAppIcon({ className = "w-6 h-6" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="5" y="2" width="14" height="20" rx="3" />
      <path d="M10 5h4" />
      <circle cx="12" cy="18" r="1" fill="currentColor" />
      <path d="M2 13h2" />
      <path d="M20 13h2" />
    </svg>
  )
}

export function CreativeIcon({ className = "w-6 h-6" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="m12 19 7-7 3 3-7 7-3-3z" />
      <path d="m18 13-1.5-7.5L2 2l3.5 14.5L13 18l5-5z" />
      <path d="m2 2 7.586 7.586" />
      <circle cx="11" cy="11" r="2" />
    </svg>
  )
}

export function DevelopmentIcon({ className = "w-6 h-6" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="16 18 22 12 16 6" />
      <polyline points="8 6 2 12 8 18" />
      <line x1="14" y1="4" x2="10" y2="20" />
    </svg>
  )
}

export function HandshakeIcon({ className = "w-7 h-7" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 11V6a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v0" />
      <path d="M14 10V4a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v2" />
      <path d="M10 10.5V6a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v8" />
      <path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15" />
    </svg>
  )
}

// Brand Logos from the reference image
export function BrandNational({ className = "h-5 sm:h-6" }) {
  return (
    <div className={`flex items-center gap-1.5 font-bold tracking-tight text-zinc-800 ${className}`}>
      <div className="w-5 h-5 bg-zinc-900 rounded-sm flex items-center justify-center text-white text-[10px] font-black">
        N
      </div>
      <span className="text-xs uppercase font-extrabold tracking-wider">National</span>
    </div>
  )
}

export function BrandMotherbird({ className = "h-5 sm:h-6" }) {
  return (
    <div className={`flex items-center gap-0.5 font-semibold text-zinc-800 tracking-tight text-sm sm:text-base ${className}`}>
      <span>motherbird</span>
      <span className="text-zinc-500 font-bold text-xs">*</span>
    </div>
  )
}

export function BrandCocaCola({ className = "h-5 sm:h-6" }) {
  return (
    <div className={`font-serif italic text-lg sm:text-xl font-bold tracking-wide text-zinc-900 ${className}`} style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
      Coca-Cola
    </div>
  )
}

export function BrandAdobe({ className = "h-5 sm:h-6" }) {
  return (
    <div className={`flex items-center gap-1.5 font-bold text-zinc-900 tracking-tight text-sm sm:text-base ${className}`}>
      <svg className="w-4 h-4 fill-zinc-900" viewBox="0 0 24 24">
        <path d="M13.96 4h4.94L14.7 17.5h-3.69L13.96 4zm-3.92 0L5.1 17.5H1.41L6.35 4h3.69zm1.96 8.35l2.42 6.65h-2.18l-1.07-3.05h-1.63l2.46-3.6z" />
      </svg>
      <span>Adobe</span>
    </div>
  )
}

export function BrandSubway({ className = "h-5 sm:h-6" }) {
  return (
    <div className={`font-black italic tracking-tighter text-sm sm:text-base text-zinc-900 ${className}`}>
      <span>SUBWAY</span>
    </div>
  )
}

export function BrandCodecademy({ className = "h-5 sm:h-6" }) {
  return (
    <div className={`flex items-center gap-1 font-semibold text-xs sm:text-sm text-zinc-900 tracking-tight ${className}`}>
      <span className="font-mono bg-zinc-100 text-zinc-800 border border-zinc-300 px-1 py-0.5 rounded text-[10px] font-bold">[c]</span>
      <span>codecademy</span>
    </div>
  )
}
