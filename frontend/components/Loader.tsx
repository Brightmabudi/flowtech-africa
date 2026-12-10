'use client'
import { useEffect, useState } from 'react'
import Image from 'next/image'

export default function Loader() {
  const [out, setOut] = useState(false)
  const [gone, setGone] = useState(false)

  // Remove it from the page once faded out, so nothing keeps animating behind the site.
  useEffect(() => {
    if (!out) return
    const t = setTimeout(() => setGone(true), 450)
    return () => clearTimeout(t)
  }, [out])

  // Show the logo briefly, then get out of the way as soon as the page is ready:
  // at least MIN_MS so it doesn't flash, at most MAX_MS so it never holds the page
  // hostage on a slow connection, and only once per browser session.
  useEffect(() => {
    const MIN_MS = 500
    const MAX_MS = 1500
    let seen = false
    try { seen = sessionStorage.getItem('ft-loader-seen') === '1'; sessionStorage.setItem('ft-loader-seen', '1') } catch {}
    if (seen) { setOut(true); return }

    const start = performance.now()
    const hide = () => setTimeout(() => setOut(true), Math.max(0, MIN_MS - (performance.now() - start)))
    let minTimer: ReturnType<typeof setTimeout> | undefined
    const onLoad = () => { minTimer = hide() }
    if (document.readyState === 'complete') onLoad()
    else window.addEventListener('load', onLoad, { once: true })
    const maxTimer = setTimeout(() => setOut(true), MAX_MS)
    return () => { window.removeEventListener('load', onLoad); clearTimeout(minTimer); clearTimeout(maxTimer) }
  }, [])

  if (gone) return null

  return (
    <div
      id="loader"
      role="status"
      aria-live="polite"
      className={out ? 'out' : ''}
    >
      <span className="sr-only">Loading FlowTech Africa</span>
      <div aria-hidden="true" className="animate-[logoPulse_1.5s_ease-in-out_infinite]">
        <Image
          src="/logo.png"
          alt=""
          width={220}
          height={59}
          priority
          className="h-auto w-[220px] object-contain"
        />
      </div>
      <div aria-hidden="true" className="h-0.5 w-[220px] overflow-hidden rounded-full bg-brand-600/10">
        <div className="h-full animate-[loadBar_1s_cubic-bezier(.4,0,.2,1)_forwards] rounded-full bg-gradient-to-r from-brand-600 to-sky-500" />
      </div>
    </div>
  )
}
