import React from 'react'
import { cn } from '../../lib/utils'

export const Label = React.forwardRef(function Label({ className, ...props }, ref) {
  return (
    <label
      ref={ref}
      className={cn('text-sm font-semibold text-slate-700 dark:text-white/60', className)}
      {...props}
    />
  )
})
