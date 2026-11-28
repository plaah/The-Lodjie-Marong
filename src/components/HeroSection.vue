<template>
  <section class="relative h-screen w-full overflow-hidden flex items-center justify-center snap-start">
    <div class="absolute inset-0 z-0">
      <img
        :src="imageSrc"
        :alt="altText"
        class="w-full h-full object-cover hero-zoom"
        loading="eager"
      />
      <div class="absolute inset-0 bg-deep-forest/40"></div>
    </div>
    <div class="relative z-10 text-center px-margin-x-mobile">
      <span 
        v-motion
        :initial="{ opacity: 0, y: 20 }"
        :enter="{ opacity: 1, y: 0, transition: { duration: 1000, delay: 300 } }"
        class="block font-label text-label text-sage-wash mb-6 tracking-[0.3em] uppercase"
      >
        {{ subtitle }}
      </span>
      <h1 
        v-motion
        :initial="{ opacity: 0, y: 30 }"
        :enter="{ opacity: 1, y: 0, transition: { duration: 1000, delay: 500 } }"
        class="font-headline text-display-mobile md:text-display text-cream italic drop-shadow-lg"
      >
        {{ title }}
      </h1>
      <div 
        v-motion
        :initial="{ opacity: 0, y: 20 }"
        :enter="{ opacity: 1, y: 0, transition: { duration: 1000, delay: 700 } }"
        class="mt-12"
      >
        <router-link
          :to="ctaLink"
          class="px-10 py-4 border border-sage-wash text-sage-wash font-label text-label tracking-[0.2em] uppercase hover:bg-sage-wash hover:text-deep-forest transition-all"
        >
          {{ ctaText }}
        </router-link>
      </div>
    </div>
  </section>
</template>

<script setup>
defineProps({
  imageSrc: { type: String, default: '/images/hero.jpeg' },
  altText: { type: String, default: 'The Lodjie Marong venue' },
  subtitle: { type: String, required: true },
  title: { type: String, required: true },
  ctaText: { type: String, required: true },
  ctaLink: { type: String, default: '/about' }
})
</script>

<style scoped>
.hero-zoom {
  transition: transform 20s linear;
}
</style>
