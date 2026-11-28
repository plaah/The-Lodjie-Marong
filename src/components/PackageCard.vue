<template>
  <div 
    v-motion
    :initial="{ opacity: 0, y: 30 }"
    :visibleOnce="{ opacity: 1, y: 0, transition: { duration: 600 } }"
    class="bg-cream border border-warm-stone/20 p-8 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300"
  >
    <h3 class="font-headline text-3xl mb-4 text-deep-forest italic">{{ name }}</h3>
    <p class="text-body font-light text-on-surface-variant mb-4">{{ description }}</p>
    <p class="text-label text-warm-stone uppercase tracking-widest mb-8 border-b border-warm-stone/20 pb-4">{{ capacity }}</p>
    <ul class="space-y-4 font-label text-[11px] tracking-widest uppercase text-deep-forest/70">
      <li v-for="(feature, index) in features" :key="`${name}-${index}`" class="flex items-center gap-3">
        <svg class="w-4 h-4 text-warm-stone flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M5 13l4 4L19 7"></path></svg>
        <span>{{ feature }}</span>
      </li>
    </ul>
    <div class="mt-10">
      <WhatsAppButton :label="ctaText" phone="6282223115231" />
    </div>
  </div>
</template>

<script setup>
import WhatsAppButton from './WhatsAppButton.vue'

defineProps({
  name: { type: String, required: true },
  description: { type: String, required: true },
  capacity: { type: String, required: true },
  features: { type: Array, required: true },
  ctaText: { type: String, default: 'Ask Admin' }
})
</script>
