'use client'
import { useEffect, useState } from 'react'
import Image from 'next/image'

export default function Loader() {
  const [out, setOut] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setOut(true), 2200)
    return () => clearTimeout(t)
  }, [])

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
        <div className="h-full animate-[loadBar_2s_cubic-bezier(.4,0,.2,1)_forwards] rounded-full bg-gradient-to-r from-brand-600 to-accent-500" />
      </div>
    </div>
  )
}
