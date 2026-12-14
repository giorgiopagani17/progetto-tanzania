<template>
  <figure class="slot">
    <div class="slot__box" :style="{ aspectRatio: ratio, borderRadius: radius }">
      <img v-if="src" :src="src" :alt="alt" class="slot__img" />
      <span v-else>{{ label }}</span>
    </div>
    <figcaption v-if="caption" class="slot__caption muted">{{ caption }}</figcaption>
  </figure>
</template>

<script setup lang="ts">
// Riquadro segnaposto: passa `src` per mostrare la foto vera.
withDefaults(defineProps<{
  ratio?: string; label?: string; caption?: string; src?: string; alt?: string; radius?: string;
}>(), { ratio: '4 / 3', label: 'Foto', caption: '', src: '', alt: '', radius: '20px' });
</script>

<style lang="scss" scoped>
.slot { margin: 0; break-inside: avoid;
  &__box { width: 100%; background: $accent; display: flex; align-items: center; justify-content: center; color: $dark; font-weight: 500; overflow: hidden; }
  &__img { width: 100%; height: 100%; object-fit: cover; }
  &__caption { font-size: 14px; margin-top: 8px; }
}
</style>
