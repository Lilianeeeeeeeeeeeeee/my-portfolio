<script setup>
// Formspree receives the message and sends it to my email
const formLink = 'https://formspree.io/f/myejlpep'

// What the visitor typed, and the error for each field (empty = no error)
const form = reactive({ name: '', email: '', message: '' })
const errors = reactive({ name: '', email: '', message: '' })

// ready, sending, sent or failed
const status = ref('ready')

const thanks = useTemplateRef('thanks')

function checkFields() {
  // Something, then @, then something, a dot, and something. No spaces.
  const looksLikeEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())

  errors.name = form.name.trim() ? '' : 'Please enter your name.'
  errors.email = looksLikeEmail ? '' : 'Enter a valid email address.'
  errors.message = form.message.trim() ? '' : 'Please write a short message.'
}

async function sendMessage(event) {
  if (status.value === 'sending') return // stops a double click from sending twice

  checkFields()
  const firstWrongField = ['name', 'email', 'message'].find((field) => errors[field])
  if (firstWrongField) {
    status.value = 'ready'
    event.target.elements[firstWrongField].focus()
    return
  }

  status.value = 'sending'
  try {
    const response = await fetch(formLink, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(form),
      signal: AbortSignal.timeout(15000) // give up after 15 seconds
    })
    // "ok" is only true when Formspree accepted the message
    status.value = response.ok ? 'sent' : 'failed'
  } catch {
    status.value = 'failed' // no internet, or it took too long
  }

  if (status.value === 'sent') {
    Object.assign(form, { name: '', email: '', message: '' })
    await nextTick() // wait until the thank-you message is on the page
    thanks.value.focus()
  }
}

// The same look for all three fields and their labels. A field with an error gets a red border.
const labelStyle = 'block font-ui text-label uppercase text-secondary'
const fieldStyle = 'mt-2 block w-full rounded-input border bg-page px-4 text-body placeholder:text-meta'
const borderStyle = (error) => (error ? 'border-error inset-ring-1 inset-ring-error' : 'border-rule')
</script>

<template>
  <!-- After sending: the thank-you message -->
  <div v-if="status === 'sent'" role="status" class="flex flex-col items-start gap-4">
    <div aria-hidden="true" class="flex size-14 items-center justify-center rounded-pill bg-accent text-on-accent">
      <svg viewBox="0 0 26 26" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" class="size-[26px]">
        <path d="M5.417 13.542 10.292 18.417 20.583 8.125" />
      </svg>
    </div>
    <h3 ref="thanks" tabindex="-1" class="font-serif text-h3 outline-none">Thanks for your message!</h3>
    <p class="text-secondary">I’ll reply to your email within a few days.</p>
    <button
      type="button"
      class="group lift flex items-center gap-2 rounded-pill border border-strong px-6 py-3.5 font-ui text-ui hover:bg-inverse hover:text-on-inverse"
      @click="status = 'ready'"
    >
      Send another
      <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.333" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" class="arrow size-4">
        <path d="M4.667 11.333 11.333 4.667M11.333 10.667V4.667H5.333" />
      </svg>
    </button>
  </div>

  <!-- "novalidate" turns off the browser's own error boxes, so only mine show -->
  <form v-else novalidate :action="formLink" method="POST" class="flex flex-col items-start gap-4 xl:gap-[18px]" @submit.prevent="sendMessage">
    <!-- aria-describedby connects each field to its error, so screen readers read both -->
    <div class="w-full">
      <label for="name" :class="labelStyle">Name</label>
      <input
        id="name"
        v-model="form.name"
        name="name"
        type="text"
        autocomplete="name"
        placeholder="Your name"
        required
        :aria-invalid="Boolean(errors.name)"
        :aria-describedby="errors.name ? 'name-error' : undefined"
        class="h-13"
        :class="[fieldStyle, borderStyle(errors.name)]"
        @input="errors.name = ''"
      >
      <FieldError id="name-error" :message="errors.name" />
    </div>

    <div class="w-full">
      <label for="email" :class="labelStyle">Email</label>
      <input
        id="email"
        v-model="form.email"
        name="email"
        type="email"
        autocomplete="email"
        placeholder="you@example.com"
        required
        :aria-invalid="Boolean(errors.email)"
        :aria-describedby="errors.email ? 'email-error' : undefined"
        class="h-13"
        :class="[fieldStyle, borderStyle(errors.email)]"
        @input="errors.email = ''"
      >
      <FieldError id="email-error" :message="errors.email" />
    </div>

    <div class="w-full">
      <label for="message" :class="labelStyle">Message</label>
      <textarea
        id="message"
        v-model="form.message"
        name="message"
        placeholder="Tell me about your project"
        required
        :aria-invalid="Boolean(errors.message)"
        :aria-describedby="errors.message ? 'message-error' : undefined"
        class="h-[150px] resize-none py-3.5"
        :class="[fieldStyle, borderStyle(errors.message)]"
        @input="errors.message = ''"
      />
      <FieldError id="message-error" :message="errors.message" />
    </div>

    <button
      type="submit"
      class="group lift flex w-full items-center justify-center gap-2 rounded-pill bg-inverse px-6 py-3.5 font-ui text-ui text-on-inverse hover:bg-accent hover:text-on-accent xl:w-auto"
    >
      {{ status === 'sending' ? 'Sending…' : 'Send message' }}
      <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.333" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" class="arrow size-4">
        <path d="M4.667 11.333 11.333 4.667M11.333 10.667V4.667H5.333" />
      </svg>
    </button>

    <!-- role="alert" makes screen readers read this right away. What the visitor typed stays in the form. -->
    <p v-if="status === 'failed'" role="alert" class="text-small text-error">
      Your message was not sent. Please check your internet and try again, or use the Email button.
    </p>
  </form>
</template>
