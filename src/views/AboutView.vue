<template>
  <main class="pt-20">
    <section class="py-section px-margin-x-mobile md:px-margin-x max-w-container mx-auto">
      <div class="grid md:grid-cols-12 gap-8 items-center">
        <div 
          v-motion
          :initial="{ opacity: 0, x: -40 }"
          :visibleOnce="{ opacity: 1, x: 0, transition: { duration: 800 } }"
          class="md:col-span-5"
        >
          <span class="font-label text-label text-warm-stone mb-4 block uppercase">{{ locale.t.about.subtitle }}</span>
          <h2 class="font-headline text-headline text-deep-forest mb-8 italic">{{ locale.t.about.title }}</h2>
          <p class="text-body-lg text-on-surface-variant leading-relaxed mb-6 font-light">
            {{ locale.t.about.story }}
          </p>
          <p class="text-body text-on-surface-variant leading-relaxed font-light italic">
            "{{ locale.t.about.quote }}"
          </p>
        </div>
        <div 
          v-motion
          :initial="{ opacity: 0, x: 40 }"
          :visibleOnce="{ opacity: 1, x: 0, transition: { duration: 800, delay: 200 } }"
          class="md:col-span-6 md:col-start-7 relative"
        >
          <div class="aspect-[4/5] bg-sage-wash overflow-hidden border border-warm-stone/20 shadow-xl">
            <img
              src="/images/hero.jpeg"
              alt="The Lodjie Marong heritage hall"
              class="w-full h-full object-cover hover:scale-105 transition-transform duration-1000"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>

    <section class="py-section bg-sage-wash px-margin-x-mobile md:px-margin-x max-w-container mx-auto">
      <h2 
        v-motion
        :initial="{ opacity: 0, y: 30 }"
        :visibleOnce="{ opacity: 1, y: 0, transition: { duration: 600 } }"
        class="font-headline text-headline text-deep-forest mb-12 text-center"
      >
        {{ locale.t.about.facilitiesTitle }}
      </h2>
      <div class="grid md:grid-cols-3 gap-8">
        <div
          v-for="(facility, key, index) in locale.t.about.facilities"
          :key="key"
          v-motion
          :initial="{ opacity: 0, y: 40 }"
          :visibleOnce="{ opacity: 1, y: 0, transition: { duration: 600, delay: index * 150 } }"
          class="bg-cream p-8 border border-warm-stone/10 shadow-sm hover:shadow-md transition-shadow"
        >
          <h3 class="font-headline text-xl text-deep-forest mb-3 italic">{{ facility.title }}</h3>
          <p class="text-body text-on-surface-variant font-light">{{ facility.description }}</p>
        </div>
      </div>
    </section>

    <section class="py-section px-margin-x-mobile md:px-margin-x max-w-container mx-auto">
      <div class="grid md:grid-cols-12 gap-8 items-center">
        <div 
          v-motion
          :initial="{ opacity: 0, x: -30 }"
          :visibleOnce="{ opacity: 1, x: 0, transition: { duration: 600 } }"
          class="md:col-span-4"
        >
          <h2 class="font-headline text-headline text-deep-forest mb-8">{{ locale.t.about.locationTitle }}</h2>
          <p class="text-body text-on-surface-variant font-light mb-8">{{ locale.t.about.locationAddress }}</p>
          <div class="space-y-4">
            <div class="flex items-start gap-4">
              <svg class="w-6 h-6 text-warm-stone flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              <div>
                <p class="font-label text-label text-deep-forest uppercase">{{ locale.t.about.locationLabel }}</p>
                <p class="text-body font-light">{{ locale.t.about.locationAddress }}</p>
              </div>
            </div>
            <div class="flex items-start gap-4">
              <svg class="w-6 h-6 text-warm-stone flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <div>
                <p class="font-label text-label text-deep-forest uppercase">{{ locale.t.about.hoursLabel }}</p>
                <p class="text-body font-light whitespace-pre-line">{{ locale.t.about.locationHours }}</p>
              </div>
            </div>
          </div>
        </div>
        <div 
          v-motion
          :initial="{ opacity: 0, scale: 0.95 }"
          :visibleOnce="{ opacity: 1, scale: 1, transition: { duration: 800, delay: 200 } }"
          class="md:col-span-8 h-[400px] bg-sage-wash overflow-hidden relative rounded-lg shadow-lg border border-warm-stone/20"
        >
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3956.7795320435102!2d109.95482360000001!3d-7.3785882!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e7a9fcff731d669%3A0xd61785579ddbe424!2sThe%20Lodjie%20Marong!5e0!3m2!1sen!2smy!4v1779478991208!5m2!1sen!2smy"
            width="100%"
            height="100%"
            style="border:0;"
            allowfullscreen=""
            loading="lazy"
            referrerpolicy="no-referrer-when-downgrade"
            title="The Lodjie Marong location"
          ></iframe>
        </div>
      </div>
    </section>
  </main>
</template>

<script setup>
import { useLocaleStore } from '../stores/locale'

const locale = useLocaleStore()
</script>
