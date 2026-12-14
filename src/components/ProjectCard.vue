<template>
  <article class="project">
    <picture-slot ratio="4 / 3" label="Foto progetto" radius="0" />
    <div class="project__body">
      <div class="eyebrow muted">{{ project.topic }}</div>
      <h3>{{ project.title }}</h3>
      <p class="muted">{{ project.description }}</p>
      <q-linear-progress :value="project.progress" rounded size="12px" color="primary" track-color="grey-4"
                         aria-label="Avanzamento raccolta fondi" />
      <p class="project__meta">{{ project.raisedLabel }}</p>
    </div>
  </article>
</template>

<script setup lang="ts">
import PictureSlot from '@/components/PictureSlot.vue';
import type { Project } from '@/data/content';

defineProps<{ project: Project }>();
</script>

<style lang="scss" scoped>
.project {
  background: $paper; border: 1px solid $line; border-radius: $radius-lg; overflow: hidden;
  &__body { padding: 24px; h3 { margin: 8px 0 10px; } p { margin: 0 0 18px; font-size: 16px; } }
  &__meta { margin: 10px 0 0 !important; font-size: 14px !important; font-weight: 600; color: $dark; }
}
</style>
