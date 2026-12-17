'use client'

import { usePathname } from 'next/navigation'
import type { ReactNode } from 'react'

export function HideOnPaths({ paths, children }: { paths: string[]; children: ReactNode }) {
  let pathname = usePathname()
  if (paths.includes(pathname)) return null
  return <>{children}</>
}
