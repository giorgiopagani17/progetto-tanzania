<template>
  <q-page>
    <section class="container intro">
      <router-link :to="{ path: '/' }" class="intro__back">← Torna alla home</router-link>
      <div class="eyebrow">Tutto ciò che abbiamo realizzato</div>
      <h1>Dalla prima donazione a oggi, in Tanzania</h1>
      <p class="muted">[Introduzione: l’archivio completo di progetti, tappe e immagini dal [ANNO DI INIZIO] a oggi.]</p>
    </section>

    <section class="section section--olive stats">
      <div class="container grid-4">
        <div v-for="(s, i) in stats" :key="i"><div class="stats__num">{{ s.value }}</div><p>{{ s.label }}</p></div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="eyebrow">Cronologia</div>
        <h2 class="mb">Le tappe del nostro lavoro</h2>
        <div class="filters" role="group" aria-label="Filtra per ambito">
          <q-btn v-for="f in filters" :key="f.value" unelevated rounded no-caps
            :color="filter === f.value ? 'primary' : 'white'"
            :text-color="filter === f.value ? 'white' : 'dark'"
            :label="f.label" :aria-pressed="filter === f.value"
            @click="filter = f.value" />
        </div>
        <div v-for="(t, i) in timeline" :key="i" class="tl">
          <div class="eyebrow">{{ t.date }}</div>
          <article class="surface-card tl__card">
            <h3>{{ t.title }}</h3>
            <p class="muted">{{ t.description }}</p>
            <div class="tl__chips"><span v-for="c in t.chips" :key="c" class="chip">{{ c }}</span></div>
          </article>
        </div>
      </div>
    </section>

    <section class="section section--sand">
      <div class="container">
        <div class="eyebrow">Galleria</div>
        <h2 class="mb">Tutte le foto dal campo</h2>
        <div class="gallery">
          <picture-slot v-for="(g, i) in gallery" :key="i" :ratio="g.ratio" :caption="g.caption" />
        </div>
        <div class="text-center">
          <q-btn outline rounded no-caps color="primary" class="btn-brand" label="Carica altre foto" />
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="cta">
          <h2>Aiutaci a scrivere la prossima tappa</h2>
          <p>[Invito a donare con bonifico.]</p>
          <q-btn unelevated rounded no-caps color="secondary" text-color="dark" class="btn-brand"
                label="Vai ai dati per donare" :to="{ path: '/'}" />
        </div>
      </div>
    </section>
  </q-page>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import PictureSlot from '@/components/PictureSlot.vue';
import { gallery, timeline } from '@/data/content';

const stats = [
  { value: '[N]', label: 'progetti realizzati' },
  { value: '[N]', label: 'persone raggiunte' },
  { value: '[N]', label: 'anni di attività' },
  { value: '€ [XX]', label: 'fondi impiegati' },
];
const filter = ref('all');
const filters = [
  { label: 'Tutti', value: 'all' },
  { label: '[AMBITO 1]', value: '1' },
  { label: '[AMBITO 2]', value: '2' },
  { label: '[AMBITO 3]', value: '3' },
];
</script>

<style lang="scss" scoped>
.intro { padding-top: 28px; padding-bottom: 64px;
  h1 { margin: 14px 0 20px; max-width: 15em; }
  p { font-size: 19px; max-width: 36em; margin: 0; }
  &__back { color: $primary; font-weight: 600; text-decoration: none; display: inline-block; margin-bottom: 28px; } }
.stats { padding: 56px 0; &__num { font-family: $font-serif; font-size: clamp(2.75rem, 5vw, 3.5rem); line-height: 1; color: $accent; } p { margin: 10px 0 0; } }
.mb { margin: 12px 0 32px; }
.filters { 
  margin-bottom: 40px; 
  display: flex;
  flex-wrap: wrap;
  gap: 10px; 
  :deep(.q-btn) {
    min-height: 44px; padding: 0 20px;
    border: 1.5px solid #d8cfb4;
    &.bg-primary { border-color: $primary; }   // il filtro attivo ha il bordo Olive
  }
}
.tl { display: grid; grid-template-columns: 170px 1fr; gap: 28px; margin-bottom: 24px; align-items: start;
  &:last-child { margin-bottom: 0; }
  @media (max-width: $breakpoint-sm-max) { grid-template-columns: 1fr; gap: 10px; }
  &__card { padding: 24px; h3 { margin-bottom: 10px; } p { margin: 0 0 16px; font-size: 16px; } }
  &__chips { display: flex; flex-wrap: wrap; gap: 10px; } }
.chip { padding: 6px 14px; border-radius: 999px; background: $accent; font-size: 14px; font-weight: 600; }
.gallery { column-count: 3; column-gap: 24px; margin-bottom: 16px;
  > * { margin-bottom: 24px; }
  @media (max-width: $breakpoint-sm-max) { column-count: 2; }
  @media (max-width: $breakpoint-xs-max) { column-count: 1; } }
.cta { background: $primary; color: $ivory; border-radius: $radius-xl; padding: 56px 28px; text-align: center;
  h2 { color: $ivory; max-width: 16em; margin: 0 auto 16px; } p { margin: 0 auto 28px; } }
</style>
