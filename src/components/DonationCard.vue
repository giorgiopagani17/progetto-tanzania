<template>
  <section id="dona" class="donation surface-card" aria-labelledby="donation-title">
    <h2 id="donation-title" class="donation__title">Sostieni un progetto</h2>
    <p class="muted donation__lead">Dona con un bonifico bancario, quando e come preferisci.</p>

    <q-btn-toggle v-model="frequency" spread unelevated rounded no-caps class="donation__toggle"
      toggle-color="primary" color="grey-3" text-color="dark" :options="frequencies" />

    <div class="donation__amounts" role="radiogroup" aria-label="Importo suggerito">
      <button v-for="(label, i) in amounts" :key="i" type="button" role="radio"
              :aria-checked="selected === i" class="donation__amount"
              :class="{ 'is-active': selected === i }" @click="selected = i">
        {{ label }}
      </button>
    </div>

    <p class="muted donation__note">
      <template v-if="frequency === 'once'">Importo indicativo: effettua il bonifico dal tuo home banking con questi dati.</template>
      <template v-else>Per donare ogni mese, imposta un bonifico periodico (ordine permanente) con questi dati.</template>
    </p>

    <div class="donation__bank">
      <copy-row label="Intestatario" :value="bank.holder" />
      <copy-row label="IBAN" :value="bank.iban" copyable />
      <copy-row label="Causale" :value="bank.reference" copyable />
      <copy-row label="BIC / Banca" :value="`${bank.bic} · ${bank.bankName}`" />
    </div>

    <q-btn unelevated rounded no-caps color="primary" class="btn-brand full-width donation__cta"
           label="Copia IBAN" @click="copyIban" />
    <p class="muted donation__foot">[Nota su detraibilità / ricevuta della donazione]</p>
  </section>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { copyToClipboard, useQuasar } from 'quasar';
import CopyRow from '@/components/CopyRow.vue';
import { amounts, bank } from '@/data/content';

const $q = useQuasar();
const frequency = ref<'once' | 'monthly'>('once');
const frequencies = [
  { label: 'Una tantum', value: 'once' },
  { label: 'Mensile', value: 'monthly' },
];
const selected = ref(1);

async function copyIban() {
  try {
    await copyToClipboard(bank.iban);
    $q.notify({ type: 'positive', message: 'IBAN copiato', timeout: 1800 });
  } catch {
    $q.notify({ type: 'negative', message: 'Copia non riuscita, selezionalo a mano' });
  }
}
</script>

<style lang="scss" scoped>
.donation {
  padding: 28px; box-shadow: 0 18px 40px rgba($dark, .1);
  &__title { font-size: 1.75rem; margin-bottom: 6px; }
  &__lead { margin: 0 0 18px; font-size: 15px; }
  &__toggle { background: $ivory-deep; border-radius: 999px; padding: 4px; margin-bottom: 18px; }
  &__amounts { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; }
  &__amount {
    min-height: 52px; border: 1.5px solid #d8cfb4; border-radius: 16px; background: $paper;
    color: $dark; font: 600 16px $font-sans; cursor: pointer;
    &.is-active { border-color: $primary; background: $accent; }
  }
  &__note { font-size: 14px; margin: 14px 0; }
  &__bank { background: $ivory; border-radius: 18px; padding: 6px 16px; }
  &__cta { margin-top: 18px; }
  &__foot { font-size: 13px; text-align: center; margin: 14px 0 0; }
}
</style>
