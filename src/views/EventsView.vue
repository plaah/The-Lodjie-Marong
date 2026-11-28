<template>
  <main class="pt-20">
    <section class="py-section bg-sage-wash px-margin-x-mobile md:px-margin-x max-w-container mx-auto text-center border-b border-warm-stone/10">
      <span 
        v-motion
        :initial="{ opacity: 0, y: 20 }"
        :visibleOnce="{ opacity: 1, y: 0, transition: { duration: 600 } }"
        class="font-label text-label text-deep-forest/70 mb-4 block uppercase tracking-widest"
      >
        {{ locale.t.events.subtitle }}
      </span>
      <h2 
        v-motion
        :initial="{ opacity: 0, y: 30 }"
        :visibleOnce="{ opacity: 1, y: 0, transition: { duration: 800, delay: 100 } }"
        class="font-headline text-headline text-deep-forest mb-16 italic"
      >
        {{ locale.t.events.title }}
      </h2>
      <div class="grid md:grid-cols-3 gap-12 text-left">
        <PackageCard
          :name="locale.t.events.packages.intimate.name"
          :description="locale.t.events.packages.intimate.description"
          :capacity="locale.t.events.packages.intimate.capacity"
          :features="locale.t.events.packages.intimate.features"
          :cta-text="locale.t.events.packages.intimate.cta"
        />
        <PackageCard
          :name="locale.t.events.packages.signature.name"
          :description="locale.t.events.packages.signature.description"
          :capacity="locale.t.events.packages.signature.capacity"
          :features="locale.t.events.packages.signature.features"
          :cta-text="locale.t.events.packages.signature.cta"
        />
        <PackageCard
          :name="locale.t.events.packages.estate.name"
          :description="locale.t.events.packages.estate.description"
          :capacity="locale.t.events.packages.estate.capacity"
          :features="locale.t.events.packages.estate.features"
          :cta-text="locale.t.events.packages.estate.cta"
        />
      </div>
    </section>

    <section class="py-section px-margin-x-mobile md:px-margin-x max-w-container mx-auto">
      <div 
        v-motion
        :initial="{ opacity: 0, y: 30 }"
        :visibleOnce="{ opacity: 1, y: 0, transition: { duration: 600 } }"
        class="text-center mb-16"
      >
        <h2 class="font-headline text-headline text-deep-forest mb-4">{{ locale.t.events.galleryTitle }}</h2>
        <p class="text-body-lg text-on-surface-variant max-w-2xl mx-auto font-light">{{ locale.t.events.gallerySubtitle }}</p>
      </div>
      <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div
          v-for="i in 6"
          :key="i"
          v-motion
          :initial="{ opacity: 0, scale: 0.9, y: 40 }"
          :visibleOnce="{ opacity: 1, scale: 1, y: 0, transition: { duration: 600, delay: (i % 3) * 150 } }"
          class="aspect-[4/3] bg-cream p-2 border border-warm-stone/20 shadow-md group relative overflow-hidden"
        >
          <div class="w-full h-full overflow-hidden relative">
            <img
              :src="`/images/wa-${((i - 1) % 6) + 1}.jpeg`"
              :alt="`Event photo ${i}`"
              class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              loading="lazy"
            />
            <div class="absolute inset-0 bg-deep-forest/0 group-hover:bg-deep-forest/20 transition-colors duration-500 flex items-center justify-center">
              <div class="opacity-0 group-hover:opacity-100 scale-95 group-hover:scale-100 transition-all duration-500 ease-out p-4 bg-cream/95 backdrop-blur-sm shadow-xl">
                 <p class="font-label text-label text-deep-forest uppercase tracking-widest">Lodjie Moment</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section 
      v-motion
      :initial="{ opacity: 0, scale: 0.95 }"
      :visibleOnce="{ opacity: 1, scale: 1, transition: { duration: 600 } }"
      class="py-section bg-deep-forest text-center px-margin-x-mobile md:px-margin-x max-w-container mx-auto my-16 shadow-2xl"
    >
      <router-link
        to="/contact"
        class="inline-block px-12 py-5 bg-cream text-deep-forest font-label text-label tracking-[0.2em] uppercase hover:bg-sage-wash transition-all active:scale-95"
      >
        {{ locale.t.events.cta }}
      </router-link>
    </section>
  </main>
</template>

<script setup>
import { useLocaleStore } from '../stores/locale'
import PackageCard from '../components/PackageCard.vue'

const locale = useLocaleStore()
</script>
