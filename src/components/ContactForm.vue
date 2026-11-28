<template>
  <form @submit.prevent="handleSubmit" class="space-y-6" novalidate>
    <div>
      <Label :for="nameId" class="text-label text-deep-forest uppercase tracking-widest mb-2">
        {{ locale.t.contact.form.name }} <span class="text-red-500">*</span>
      </Label>
      <Input
        :id="nameId"
        v-model="form.name"
        type="text"
        required
        :aria-invalid="errors.name ? 'true' : 'false'"
        :aria-describedby="errors.name ? `${nameId}-error` : undefined"
        class="w-full px-4 py-3 border bg-sage-wash text-deep-forest font-body outline-none transition-all"
        :class="errors.name ? 'border-red-500 shadow-[0_0_0_2px_rgba(239,68,68,0.2)]' : 'border-warm-stone/20 focus:border-deep-forest focus:shadow-[0_0_0_2px_rgba(42,59,44,0.1)]'"
        @blur="validateField('name')"
      />
      <p v-if="errors.name" :id="`${nameId}-error`" class="mt-1 text-sm text-red-500">{{ errors.name }}</p>
    </div>

    <div>
      <Label :for="emailId" class="text-label text-deep-forest uppercase tracking-widest mb-2">
        {{ locale.t.contact.form.email }} <span class="text-red-500">*</span>
      </Label>
      <Input
        :id="emailId"
        v-model="form.email"
        type="email"
        required
        :aria-invalid="errors.email ? 'true' : 'false'"
        :aria-describedby="errors.email ? `${emailId}-error` : undefined"
        class="w-full px-4 py-3 border bg-sage-wash text-deep-forest font-body outline-none transition-all"
        :class="errors.email ? 'border-red-500 shadow-[0_0_0_2px_rgba(239,68,68,0.2)]' : 'border-warm-stone/20 focus:border-deep-forest focus:shadow-[0_0_0_2px_rgba(42,59,44,0.1)]'"
        @blur="validateField('email')"
      />
      <p v-if="errors.email" :id="`${emailId}-error`" class="mt-1 text-sm text-red-500">{{ errors.email }}</p>
    </div>

    <div>
      <Label :for="phoneId" class="text-label text-deep-forest uppercase tracking-widest mb-2">
        {{ locale.t.contact.form.phone }} <span class="text-red-500">*</span>
      </Label>
      <Input
        :id="phoneId"
        v-model="form.phone"
        type="tel"
        required
        :aria-invalid="errors.phone ? 'true' : 'false'"
        :aria-describedby="errors.phone ? `${phoneId}-error` : undefined"
        class="w-full px-4 py-3 border bg-sage-wash text-deep-forest font-body outline-none transition-all"
        :class="errors.phone ? 'border-red-500 shadow-[0_0_0_2px_rgba(239,68,68,0.2)]' : 'border-warm-stone/20 focus:border-deep-forest focus:shadow-[0_0_0_2px_rgba(42,59,44,0.1)]'"
        @blur="validateField('phone')"
      />
      <p v-if="errors.phone" :id="`${phoneId}-error`" class="mt-1 text-sm text-red-500">{{ errors.phone }}</p>
    </div>

    <div>
      <Label :for="dateId" class="text-label text-deep-forest uppercase tracking-widest mb-2">
        {{ locale.t.contact.form.date }}
      </Label>
      <Input
        :id="dateId"
        v-model="form.date"
        type="date"
        class="w-full px-4 py-3 border border-warm-stone/20 bg-sage-wash text-deep-forest font-body outline-none transition-all focus:border-deep-forest focus:shadow-[0_0_0_2px_rgba(42,59,44,0.1)]"
      />
    </div>

    <div>
      <Label :for="messageId" class="text-label text-deep-forest uppercase tracking-widest mb-2">
        {{ locale.t.contact.form.message }}
      </Label>
      <Textarea
        :id="messageId"
        v-model="form.message"
        rows="5"
        class="w-full px-4 py-3 border border-warm-stone/20 bg-sage-wash text-deep-forest font-body outline-none transition-all focus:border-deep-forest focus:shadow-[0_0_0_2px_rgba(42,59,44,0.1)] resize-vertical"
      ></Textarea>
    </div>

    <div v-if="submitStatus" :class="['p-4 text-center font-body', submitStatus === 'success' ? 'bg-sage-wash text-deep-forest border border-deep-forest/30' : 'bg-red-50 text-red-800 border border-red-200']">
      {{ submitStatus === 'success' ? locale.t.contact.form.success : locale.t.contact.form.error }}
    </div>

    <Button
      type="submit"
      :disabled="isSubmitting"
      variant="brand"
      class="w-full"
    >
      {{ isSubmitting ? locale.t.contact.form.submitting : locale.t.contact.form.submit }}
    </Button>
  </form>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { useLocaleStore } from '../stores/locale'
import Input from '@/components/ui/input/Input.vue'
import Label from '@/components/ui/label/Label.vue'
import Textarea from '@/components/ui/textarea/Textarea.vue'
import Button from '@/components/ui/button/Button.vue'

const locale = useLocaleStore()
const nameId = `name-${Math.random().toString(36).slice(2)}`
const emailId = `email-${Math.random().toString(36).slice(2)}`
const phoneId = `phone-${Math.random().toString(36).slice(2)}`
const dateId = `date-${Math.random().toString(36).slice(2)}`
const messageId = `message-${Math.random().toString(36).slice(2)}`

const form = reactive({
  name: '',
  email: '',
  phone: '',
  date: '',
  message: ''
})

const errors = reactive({})
const isSubmitting = ref(false)
const submitStatus = ref(null)

function validateField(field) {
  delete errors[field]

  if (field === 'name' && !form.name.trim()) {
    errors.name = locale.t.contact.form.required
  }

  if (field === 'email') {
    if (!form.email.trim()) {
      errors.email = locale.t.contact.form.required
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      errors.email = locale.t.contact.form.invalidEmail
    }
  }

  if (field === 'phone') {
    if (!form.phone.trim()) {
      errors.phone = locale.t.contact.form.required
    } else if (!/^[\d\s\-\+\(\)]{8,}$/.test(form.phone)) {
      errors.phone = locale.t.contact.form.invalidPhone
    }
  }
}

function validateAll() {
  validateField('name')
  validateField('email')
  validateField('phone')
  return Object.keys(errors).length === 0
}

async function handleSubmit() {
  if (!validateAll()) return

  isSubmitting.value = true
  submitStatus.value = null

  try {
    const message = `Halo, saya tertarik dengan The Lodjie Marong.

Nama: ${form.name}
Email: ${form.email}
Telepon: ${form.phone}
Tanggal Acara: ${form.date || 'Belum ditentukan'}
Pesan: ${form.message || '-'}`

    const whatsappUrl = `https://wa.me/6282223115231?text=${encodeURIComponent(message)}`
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer')

    submitStatus.value = 'success'
    form.name = ''
    form.email = ''
    form.phone = ''
    form.date = ''
    form.message = ''
  } catch {
    submitStatus.value = 'error'
  } finally {
    isSubmitting.value = false
  }
}
</script>
