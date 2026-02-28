import React from 'react'
import { cn } from '../../lib/utils'

export const Button = React.forwardRef(function Button(
  { className, variant = 'default', size = 'default', ...props },
  ref,
) {
  const variants = {
    default: 'btn-primary',
    secondary: 'btn-secondary',
    ghost: 'bg-transparent hover:bg-black/5 dark:hover:bg-white/5',
  }

  const sizes = {
    default: 'px-4 py-2 text-sm',
    lg: 'px-6 py-3 text-base',
    icon: 'p-2',
  }

  return (
    <button
      ref={ref}
      className={cn(
        'inline-flex items-center justify-center rounded-lg transition-colors disabled:opacity-50 disabled:pointer-events-none',
        variants[variant],
        sizes[size],
        className,
      )}
      {...props}
    />
  )
})
