'use client'

import { useEffect, useRef } from 'react'
import katex from 'katex'
import 'katex/dist/katex.min.css'

interface MathProps {
  children: string
  display?: boolean
  className?: string
  animated?: boolean
}

export function Math({ children, display = true, className = '', animated = false }: MathProps) {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (containerRef.current) {
      katex.render(children, containerRef.current, {
        displayMode: display,
        throwOnError: false,
        trust: true,
      })
    }
  }, [children, display])

  return (
    <div
      ref={containerRef}
      className={`${className} ${animated ? 'animate-fade-in' : ''}`}
    />
  )
}

export function InlineMath({ children, className = '' }: { children: string; className?: string }) {
  return <Math display={false} className={className}>{children}</Math>
}

export function DisplayMath({ children, className = '', animated = false }: { children: string; className?: string; animated?: boolean }) {
  return <Math display={true} className={className} animated={animated}>{children}</Math>
}
