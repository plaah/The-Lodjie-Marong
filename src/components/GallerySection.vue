<template>
  <section class="py-section bg-sage-wash overflow-hidden min-h-screen snap-start flex flex-col justify-center">
    <div 
      v-motion
      :initial="{ opacity: 0, x: -50 }"
      :visibleOnce="{ opacity: 1, x: 0, transition: { duration: 800 } }"
      class="px-margin-x-mobile md:px-margin-x max-w-container mx-auto mb-16"
    >
      <h2 class="font-headline text-headline text-deep-forest">{{ title }}</h2>
      <p class="mt-4 text-body-lg text-on-surface-variant max-w-2xl font-light">{{ subtitle }}</p>
    </div>
    <div class="flex overflow-x-auto gap-8 px-margin-x-mobile md:px-margin-x custom-scrollbar pb-10">
      <div
        v-for="(item, index) in items"
        :key="item.image"
        v-motion
        :initial="{ opacity: 0, scale: 0.9, y: 50 }"
        :visibleOnce="{ opacity: 1, scale: 1, y: 0, transition: { duration: 800, delay: index * 150 } }"
        class="flex-shrink-0 w-[350px] md:w-[400px] h-[500px] md:h-[550px] bg-cream p-4 border border-warm-stone/20 shadow-lg"
      >
        <div class="w-full h-full overflow-hidden relative group">
          <img
            :src="item.image"
            :alt="item.alt"
            class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            loading="lazy"
          />
          <div class="absolute inset-0 bg-deep-forest/0 group-hover:bg-deep-forest/20 transition-colors duration-500 flex items-end">
            <div class="w-full bg-cream/95 backdrop-blur p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out">
              <p class="font-label text-label text-deep-forest uppercase tracking-widest text-center">{{ item.label }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
defineProps({
  title: { type: String, required: true },
  subtitle: { type: String, required: true },
  items: { type: Array, required: true }
})
</script>

<style scoped>
.custom-scrollbar::-webkit-scrollbar {
  height: 2px;
}
.custom-scrollbar::-webkit-scrollbar-track {
  background: #E9EDDE; /* sage-wash */
}
.custom-scrollbar::-webkit-scrollbar-thumb {
  background: #2A3B2C; /* deep-forest */
}
</style>
