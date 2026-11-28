import { clsx } from 'clsx'
import { extendTailwindMerge } from 'tailwind-merge'

const twMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      'font-size': [{ text: ['display', 'display-mobile', 'headline', 'body-lg', 'body', 'label'] }]
    }
  }
})

export function cn(...inputs) {
  return twMerge(clsx(inputs))
}
