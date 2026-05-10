'use client'

import { motion, HTMLMotionProps } from 'framer-motion'
import { cva, type VariantProps } from 'class-variance-authority'

const buttonVariants = cva(
  'relative inline-flex items-center justify-center gap-2 font-sans text-xs tracking-[0.2em] uppercase transition-all duration-300 disabled:opacity-40 disabled:pointer-events-none',
  {
    variants: {
      variant: {
        gold: 'border border-[#D4AF37] text-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#0A0A0A] px-8 py-3',
        ghost: 'border border-[#2A2A2A] text-[#A0A0A0] hover:border-[#D4AF37] hover:text-[#D4AF37] px-8 py-3',
        cyan: 'border border-[#00FFFF] text-[#00FFFF] hover:bg-[#00FFFF] hover:text-[#0A0A0A] px-8 py-3',
        text: 'text-[#A0A0A0] hover:text-[#D4AF37] underline-offset-4 hover:underline px-0 py-0',
      },
      size: {
        sm: 'text-[10px] px-5 py-2',
        md: 'text-xs px-8 py-3',
        lg: 'text-sm px-12 py-4',
      },
    },
    defaultVariants: { variant: 'gold', size: 'md' },
  }
)

type ButtonProps = HTMLMotionProps<'button'> &
  VariantProps<typeof buttonVariants>

export function Button({ variant, size, className = '', children, ...props }: ButtonProps) {
  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={buttonVariants({ variant, size, className })}
      {...props}
    >
      {children}
    </motion.button>
  )
}
