import { cva } from "class-variance-authority";

export { default as Button } from "./Button.vue";

export const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary/90",
        destructive:
          "bg-destructive text-destructive-foreground hover:bg-destructive/90",
        outline:
          "border-2 border-deep-forest text-deep-forest bg-transparent font-label text-label tracking-[0.2em] uppercase hover:bg-deep-forest hover:text-cream transition-all active:scale-95",
        secondary:
          "bg-secondary text-secondary-foreground hover:bg-secondary/80",
        ghost: "hover:bg-accent hover:text-accent-foreground",
        link: "text-primary underline-offset-4 hover:underline",
        brand:
          "bg-deep-forest text-cream font-label text-label tracking-[0.2em] uppercase hover:bg-opacity-90 transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed",
        light:
          "bg-cream text-deep-forest font-label text-label tracking-[0.2em] uppercase hover:bg-sage-wash transition-all active:scale-95",
        hero:
          "border border-sage-wash text-sage-wash bg-transparent font-label text-label tracking-[0.2em] uppercase hover:bg-sage-wash hover:text-deep-forest transition-all active:scale-95",
      },
      size: {
        sm: "px-6 py-2 text-[10px]",
        default: "px-10 py-4",
        lg: "px-12 py-5",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
  },
);
