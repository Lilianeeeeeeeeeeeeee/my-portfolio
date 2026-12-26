<script setup>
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
