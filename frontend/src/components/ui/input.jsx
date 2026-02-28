import React from 'react'
import { cn } from '../../lib/utils'

export const Input = React.forwardRef(function Input({ className, ...props }, ref) {
  return (
    <input
      ref={ref}
      className={cn(
        'w-full rounded-xl border px-4 py-3 text-sm outline-none transition-colors',
        'bg-white border-slate-200 text-slate-900 placeholder:text-slate-400',
        'dark:bg-white/5 dark:border-white/10 dark:text-white dark:placeholder:text-white/30',
        'focus:ring-2 focus:ring-accent',
        className,
      )}
      {...props}
    />
  )
})
