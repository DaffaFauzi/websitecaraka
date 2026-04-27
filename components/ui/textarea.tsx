import * as React from 'react'

import { cn } from '@/lib/utils'

function Textarea({ className, ...props }: React.ComponentProps<'textarea'>) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        'border-input placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-primary/25 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive dark:bg-input/30 flex field-sizing-content min-h-16 w-full rounded-xl border bg-background/50 px-3 py-2 text-base shadow-xs outline-none backdrop-blur-sm transition-[border-color,box-shadow,background-color] duration-[420ms] ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:ring-[3px] focus-visible:shadow-[0_0_0_6px_rgba(59,130,246,0.08)] disabled:cursor-not-allowed disabled:opacity-50 md:text-sm',
        className,
      )}
      {...props}
    />
  )
}

export { Textarea }
