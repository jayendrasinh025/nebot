import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/src/lib/utils';

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2.5 whitespace-nowrap shrink-0 rounded-full text-sm font-medium transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 focus-visible:ring-offset-2 focus-visible:ring-offset-[#002b42] disabled:pointer-events-none disabled:opacity-50 hover:scale-[1.03] active:scale-[0.99] cursor-pointer select-none',
  {
    variants: {
      variant: {
        default:
          'bg-white text-[#0a0a0a] hover:bg-white/92 shadow-[0_10px_30px_-10px_rgba(255,255,255,0.35)]',
        glass:
          'liquid-glass liquid-glass-interactive text-white rounded-full',
        outline:
          'border border-white/20 bg-white/[0.02] text-white hover:bg-white/[0.08] hover:border-white/35',
        ghost:
          'text-white/80 hover:text-white hover:bg-white/[0.06]',
        link:
          'text-white underline-offset-4 hover:underline p-0 h-auto hover:scale-100',
      },
      size: {
        default: 'h-12 px-7 py-3 text-sm',
        sm: 'h-10 px-5 py-2 text-xs tracking-wide',
        lg: 'h-14 px-8 py-4 text-base',
        icon: 'h-11 w-11',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : 'button';
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = 'Button';

export { Button, buttonVariants };
