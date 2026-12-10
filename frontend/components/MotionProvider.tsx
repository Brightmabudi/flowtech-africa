'use client'
import { LazyMotion, domAnimation } from 'framer-motion'

// Components use the lightweight `m.*` elements instead of `motion.*`, and the
// animation features are supplied once here. This keeps framer-motion's full
// bundle out of every page (`strict` makes accidental `motion.*` usage an error).
export default function MotionProvider({ children }: { children: React.ReactNode }) {
  return (
    <LazyMotion features={domAnimation} strict>
      {children}
    </LazyMotion>
  )
}
