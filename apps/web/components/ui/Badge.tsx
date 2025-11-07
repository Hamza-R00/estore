import { cva, type VariantProps } from 'class-variance-authority'

const badgeVariants = cva(
  'inline-flex items-center rounded-full font-semibold transition-colors',
  {
    variants: {
      variant: {
        default: 'bg-primary-600 text-white',
        secondary: 'bg-secondary-500 text-white',
        success: 'bg-green-500 text-white',
        warning: 'bg-orange-500 text-white',
        danger: 'bg-red-500 text-white',
        outline: 'border-2 border-primary-600 text-primary-600 bg-transparent',
        ghost: 'bg-gray-100 text-gray-900',
      },
      size: {
        sm: 'px-2 py-0.5 text-xs',
        md: 'px-3 py-1 text-sm',
        lg: 'px-4 py-1.5 text-base',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'md',
    },
  }
)

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {
  children: React.ReactNode
}

export function Badge({
  className,
  variant,
  size,
  children,
  ...props
}: BadgeProps) {
  return (
    <span className={badgeVariants({ variant, size, className })} {...props}>
      {children}
    </span>
  )
}
