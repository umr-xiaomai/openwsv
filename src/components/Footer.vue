<script setup lang="ts">
import { BENCHMARK } from '../data/openwsv';
import SiteLogo from './SiteLogo.vue';
import { UPSTREAM_REPO_LABEL, UPSTREAM_REPO_URL } from './links';
</script>

<template>
  <footer class="mt-20 border-t border-border bg-card/40">
    <div
      class="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-4 py-6 sm:px-6"
    >
      <div class="flex items-center gap-1.5">
        <SiteLogo class="size-6 shrink-0" />
        <span class="text-[15px] font-semibold tracking-tight text-foreground">
          {{ BENCHMARK.name }}
        </span>
      </div>

      <div class="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[11px] text-muted-foreground">
        <span>v{{ BENCHMARK.version }}</span>
        <span>updated {{ BENCHMARK.updated }}</span>
        <a
          :href="UPSTREAM_REPO_URL"
          target="_blank"
          rel="noopener noreferrer"
          class="transition-colors hover:text-foreground"
        >
          {{ UPSTREAM_REPO_LABEL }} ↗
        </a>
      </div>
    </div>
  </footer>
</template>
