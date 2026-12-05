<script setup lang="ts">
import { computed } from 'vue';
import { X } from 'lucide-vue-next';
import { fmtCi, fmtCoverage, fmtPct, getModelSuiteScores, modelColor, modelProvider, type BoardRow } from '../data/openwsv';
import ModalShell from './ModalShell.vue';

const props = defineProps<{ models: BoardRow[]; isOpen: boolean }>();
const emit = defineEmits<{ close: []; removeModel: [modelId: string] }>();

const suites = [
  { id: 'overall', label: 'Overall Composite' },
  { id: 't4', label: 'T4 Spatial Change' },
  { id: 't5', label: 'T5 Relation Change' },
  { id: 't6', label: 'T6 State Replay' },
  { id: 't7', label: 'T7 Cross-frame' },
  { id: 't1', label: 'T1 Single Image' },
  { id: 't1_relation', label: 'T1 Relation Subset' },
];

const columns = computed(() => props.models.map((model) => ({
  model,
  provider: modelProvider(model.id),
  color: modelColor(model.id),
  scores: new Map(getModelSuiteScores(model.id).map((score) => [score.boardId, score])),
})));

const comparisons = computed(() => suites.map((suite) => {
  const scores = columns.value.map((column) => column.scores.get(suite.id));
  const delta = scores.length === 2 && scores[0] && scores[1] ? (scores[0].value - scores[1].value) * 100 : null;
  return { suite, scores, delta };
}));
</script>

<template>
  <ModalShell :open="isOpen" title="Model Comparison" wide @close="emit('close')">
    <template #subtitle>Cross-suite benchmarking under the frozen openwsv-1 protocol</template>

    <div class="min-h-0 overflow-auto" tabindex="0" role="region" aria-label="Cross-suite comparison table">
      <table class="w-full table-fixed border-separate border-spacing-0 text-left text-[13px] tabular-nums" :style="{ minWidth: `${130 + 170 * columns.length}px` }">
        <thead class="sticky top-0 z-20 bg-muted">
          <tr>
            <th scope="col" class="suite-header sticky left-0 z-10 w-32 border-b border-r border-border bg-muted p-3 align-bottom text-[12px] text-muted-foreground">Suite</th>
            <th v-for="column in columns" :key="column.model.id" scope="col" class="border-b border-border p-3 align-top">
              <div class="flex items-start gap-1.5">
                <span class="mt-1.5 size-2 shrink-0" :style="{ background: column.color }" aria-hidden="true" />
                <span class="min-w-0 flex-1 break-words">{{ column.model.label }}</span>
                <button v-if="models.length > 2" type="button" class="flex size-6 shrink-0 items-center justify-center rounded hover:bg-accent" :aria-label="`Remove ${column.model.label} from comparison`" title="Remove model" @click="emit('removeModel', column.model.id)"><X class="size-3.5" /></button>
              </div>
              <div class="mt-1 text-[11px] font-normal text-muted-foreground">{{ column.provider }} &middot; {{ column.model.usesHarnessBoxes ? 'Structured' : 'Text VLM' }}</div>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="{ suite, scores, delta } in comparisons" :key="suite.id">
            <th scope="row" class="sticky left-0 z-10 border-b border-r border-border bg-card p-3 align-top font-semibold">{{ suite.label }}</th>
            <td v-for="(score, index) in scores" :key="columns[index].model.id" class="border-b border-border p-3 align-top">
              <template v-if="score">
                <div class="flex flex-wrap items-baseline justify-between gap-1">
                  <span class="font-semibold">{{ fmtPct(score.value) }}</span>
                  <span v-if="index === 0 && delta != null" class="text-[11px] text-brand">{{ delta >= 0 ? '+' : '' }}{{ delta.toFixed(2) }} pp</span>
                </div>
                <div class="mt-1.5 h-1 overflow-hidden rounded-full bg-muted" aria-hidden="true">
                  <div class="h-full" :style="{ width: `${score.value * 100}%`, background: columns[index].color }" />
                </div>
                <div class="mt-1.5 text-[11px] text-muted-foreground">CI: {{ fmtCi(score.ci) }}</div>
                <div class="text-[11px] text-muted-foreground">Coverage: {{ fmtCoverage(score.coverage) }}</div>
              </template>
              <span v-else class="text-[12px] text-muted-foreground">Not measured</span>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <div class="flex shrink-0 items-center justify-between gap-3 border-t border-border px-4 py-3 sm:px-5">
      <p class="text-[12px] text-muted-foreground">Frozen GroundingDINO detector and deterministic scoring.</p>
      <button type="button" class="h-8 rounded-md border border-border px-3 text-[12px] hover:bg-muted" @click="emit('close')">Close</button>
    </div>
  </ModalShell>
</template>
