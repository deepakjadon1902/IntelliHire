import React from 'react'
import { cn } from '@/lib/utils'

export function Marquee({ children, reverse = false, pauseOnHover = false, className = '' }) {
  return (
    <div className={cn('flex w-full overflow-hidden', pauseOnHover && 'marquee-pause')}>
      <div className={cn('marquee flex min-w-full shrink-0 gap-4 py-2', reverse && 'marquee-reverse', className)}>
        {children}
        {children}
      </div>
    </div>
  )
}
