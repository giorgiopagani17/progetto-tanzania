<template>
  <div class="copy-row">
    <div class="copy-row__text">
      <small>{{ label }}</small>
      <b>{{ value }}</b>
    </div>
    <q-btn v-if="copyable" flat round no-caps icon="content_copy" class="copy-row__btn"
           :aria-label="`Copia ${label}`" @click="copy" />
  </div>
</template>

<script setup lang="ts">
import { copyToClipboard, useQuasar } from 'quasar';

const props = defineProps<{ label: string; value: string; copyable?: boolean }>();
const $q = useQuasar();

async function copy() {
  try {
    await copyToClipboard(props.value);
    $q.notify({ type: 'positive', message: `${props.label} copiato`, timeout: 1800 });
  } catch {
    $q.notify({ type: 'negative', message: 'Copia non riuscita, selezionalo a mano' });
  }
}
</script>

<style lang="scss" scoped>
.copy-row {
  display: flex; align-items: center; justify-content: space-between; gap: 12px;
  padding: 12px 0; border-bottom: 1px solid $line;
  &:last-child { border-bottom: 0; }
  &__text { min-width: 0; }
  small { display: block; font-size: 12px; font-weight: 600; letter-spacing: .08em; text-transform: uppercase; color: $muted; }
  b { font-weight: 600; word-break: break-all; }
  &__btn { flex: none; color: $primary; border: 1.5px solid $primary; border-radius: $radius-sm; width: 44px; height: 44px; }
}
</style>
