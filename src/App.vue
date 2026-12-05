<script setup lang="ts">
import { onMounted } from 'vue';
import Header from './components/Header.vue';
import Hero from './components/Hero.vue';
import LeaderboardSection from './components/LeaderboardSection.vue';
import ProtocolSection from './components/ProtocolSection.vue';
import DatasetsSection from './components/DatasetsSection.vue';
import ReproSection from './components/ReproSection.vue';
import Footer from './components/Footer.vue';
import { useTheme } from './composables/useTheme';

defineProps<{ initialBoardId: string }>();

const { initTheme } = useTheme();

onMounted(() => {
  initTheme();
});
</script>

<template>
  <div class="flex min-h-screen flex-col bg-background text-foreground transition-colors duration-150">
    <Header />

    <main class="flex-1">
      <Hero />

      <div class="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <LeaderboardSection :initial-board-id="initialBoardId" />
        <ProtocolSection />
        <DatasetsSection />
        <ReproSection />
      </div>
    </main>

    <Footer />
  </div>
</template>
