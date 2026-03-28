import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
import { ButtonHTMLAttributes, forwardRef } from "react";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 font-sans font-semibold rounded-r8 cursor-pointer transition-all duration-150 select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed disabled:pointer-events-none",
  {
    variants: {
      variant: {
        primary:
          "bg-accent text-white hover:bg-accent3 hover:-translate-y-px active:translate-y-0",
        ghost:
          "bg-transparent border border-border2 text-ink2 hover:bg-surface hover:text-ink",
        "ghost-dark":
          "bg-white/10 text-white/80 border border-white/20 hover:bg-white/15",
        danger:
          "bg-danger text-white hover:opacity-90 hover:-translate-y-px active:translate-y-0",
        outline:
          "bg-transparent border border-ink2 text-ink hover:bg-surface",
      },
      size: {
        sm: "py-1.5 px-3 text-xs",
        md: "py-2.5 px-5 text-sm",
        lg: "py-4 px-6 text-sm",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  }
);

export interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  children: React.ReactNode;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(buttonVariants({ variant, size }), className)}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";

export { Button, buttonVariants };
