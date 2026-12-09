import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';

import { cn } from '@/lib/utils';

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-semibold transition-[background-color,border-color,color,transform] duration-[160ms] ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background active:scale-[0.97] disabled:pointer-events-none disabled:bg-iron disabled:text-mist [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 [&_svg]:transition-transform [&_svg]:duration-[160ms] [&_svg]:ease-out',
  {
    variants: {
      variant: {
        default: 'bg-primary text-primary-foreground hover-fine:bg-lamp-hover',
        destructive:
          'bg-destructive text-destructive-foreground hover-fine:bg-destructive/90',
        outline:
          'border border-seam bg-transparent text-paper hover-fine:border-mist hover-fine:bg-iron',
        secondary: 'bg-iron text-paper hover-fine:bg-seam',
        ghost: 'text-paper hover-fine:bg-iron',
        link: 'text-paper underline-offset-4 hover-fine:text-lamp hover-fine:underline',
      },
      size: {
        default: 'h-11 px-6',
        sm: 'h-10 px-4',
        lg: 'h-12 px-7',
        icon: 'h-11 w-11',
      },
    },
    compoundVariants: [
      {
        variant: ['default', 'outline', 'secondary', 'link'],
        size: ['default', 'sm', 'lg'],
        class:
          'hover-fine:[&_svg]:translate-x-0.5',
      },
    ],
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
