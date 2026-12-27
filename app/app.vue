<script setup>
// This site is one page, so any other address gets a real "404 not found" instead of a copy of Home
if (useRequestURL().pathname !== '/') {
  throw createError({ status: 404, statusText: 'Page not found', fatal: true })
}

// iPhones only show the tap effect if the page listens for touches, so this listens and does nothing else
onMounted(() => document.addEventListener('touchstart', () => {}, { passive: true }))
</script>

<template>
  <div>
    <NuxtRouteAnnouncer />
    <SiteHeader />
    <main>
      <HomeSection />
      <AboutSection />
      <ProjectsSection />
      <CertificationsSection />
      <SkillsSection />
      <ContactSection />
    </main>
    <SiteFooter />
  </div>
</template>
