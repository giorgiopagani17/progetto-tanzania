<template>
  <q-page>
    <!-- Hero + scheda di donazione -->
    <section class="container hero">
      <div>
        <div class="eyebrow">Tanzania · [ZONA / REGIONE]</div>
        <h1>Ogni dono diventa futuro, <span class="hero__accent">in Tanzania.</span></h1>
        <p class="muted hero__lead">
          [Frase di introduzione: chi siete, cosa fate e per chi, in due righe.]
          Il tuo contributo arriva direttamente ai progetti sul campo, con rendiconto chiaro.
        </p>
        <div class="hero__actions">
          <q-btn unelevated rounded no-caps color="primary" class="btn-brand" label="Dona con bonifico" href="#dona" />
          <q-btn outline rounded no-caps color="primary" class="btn-brand" label="Scopri i progetti" href="#progetti" />
        </div>
        <picture-slot ratio="16 / 9" label="Foto principale — [descrizione]" radius="28px" />
      </div>
      <donation-card />
    </section>

    <!-- Impatto -->
    <section class="section section--olive">
      <div class="container">
        <div class="eyebrow">Il nostro impatto</div>
        <h2 class="impact__title">Cosa è cambiato, grazie a te</h2>
        <div class="grid-4">
          <div v-for="(item, i) in impact" :key="i">
            <div class="impact__num">{{ item.value }}</div>
            <p>{{ item.label }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Progetti -->
    <section id="progetti" class="section">
      <div class="container">
        <div class="eyebrow">Progetti sostenuti</div>
        <h2 class="section__title">Dove arrivano le tue donazioni</h2>
        <div class="grid-3">
          <project-card v-for="(p, i) in projects" :key="i" :project="p" />
        </div>
        <div class="text-center section__more">
          <q-btn unelevated rounded no-caps color="primary" class="btn-brand"
                 label="Vedi tutto quello che abbiamo fatto" :to="{ name: 'archive' }" />
        </div>
      </div>
    </section>

    <!-- Trasparenza -->
    <section id="trasparenza" class="section section--sand">
      <div class="container grid-2">
        <div>
          <div class="eyebrow">Trasparenza</div>
          <h2 class="section__title">Sai sempre come usiamo ogni euro</h2>
          <p class="muted">[Breve testo sul vostro impegno alla trasparenza e sulla rendicontazione.]</p>
          <q-btn unelevated rounded no-caps color="primary" class="btn-brand" label="Scarica il bilancio [ANNO] (PDF)" href="#" />
        </div>
        <div class="surface-card funds">
          <h3>Uso dei fondi</h3>
          <div v-for="(f, i) in funds" :key="i" class="funds__row">
            <div class="funds__head"><span>{{ f.label }}</span><span>{{ f.value }}</span></div>
            <q-linear-progress :value="f.progress" rounded size="12px" :color="f.color" track-color="grey-4" />
          </div>
          <p class="muted funds__note">Barre indicative: inserisci i valori reali al posto dei segnaposto.</p>
        </div>
      </div>
    </section>

    <!-- Storia dal campo -->
    <section id="storia" class="section">
      <div class="container grid-2">
        <picture-slot ratio="4 / 5" label="Ritratto — [NOME], [VILLAGGIO]" radius="28px" />
        <div>
          <div class="eyebrow">Una storia dal campo</div>
          <h2 class="section__title">[Titolo della storia]</h2>
          <blockquote class="story__quote">“[Citazione della persona protagonista, in poche righe.]”</blockquote>
          <p class="muted">[Racconto breve: chi è, qual era la situazione prima del progetto, cosa è cambiato dopo.] — [NOME], [VILLAGGIO], [ETÀ]</p>
          <q-btn outline rounded no-caps color="primary" class="btn-brand" label="Leggi tutta la storia" href="#" />
        </div>
      </div>
    </section>

    <!-- Invito finale -->
    <section class="container cta-wrap">
      <div class="cta">
        <h2>Un bonifico, un futuro diverso</h2>
        <p>[Invito finale: ringrazia, ricorda che anche un piccolo importo conta.]</p>
        <q-btn unelevated rounded no-caps color="secondary" text-color="dark" class="btn-brand" label="Vai ai dati per donare" href="#dona" />
      </div>
    </section>
  </q-page>
</template>

<script setup lang="ts">
import DonationCard from '@/components/DonationCard.vue';
import PictureSlot from '@/components/PictureSlot.vue';
import ProjectCard from '@/components/ProjectCard.vue';
import { funds, impact, projects } from '@/data/content';
</script>

<style lang="scss" scoped>
.hero {
  display: grid; grid-template-columns: 1.1fr .9fr; gap: 56px; align-items: start; padding-top: 36px; padding-bottom: 88px;
  @media (max-width: $breakpoint-sm-max) { grid-template-columns: 1fr; gap: 36px; padding-bottom: 56px; }
  h1 { margin: 16px 0 22px; }
  &__accent { color: $primary; }
  &__lead { font-size: 19px; max-width: 34em; margin: 0 0 32px; }
  &__actions { display: flex; flex-wrap: wrap; gap: 14px; margin-bottom: 36px; }
}
.impact { &__title { margin: 12px 0 44px; }
  &__num { font-family: $font-serif; font-size: clamp(2.75rem, 5vw, 3.5rem); line-height: 1; color: $accent; }
  p { margin: 10px 0 0; } }
.section { &__title { margin: 12px 0 40px; max-width: 16em; } &__more { margin-top: 40px; } }
.section--sand .section__title { margin-bottom: 18px; }
.funds { padding: 28px; box-shadow: none; h3 { font-size: 1.4rem; margin-bottom: 22px; }
  &__row { margin-bottom: 20px; }
  &__head { display: flex; justify-content: space-between; font-weight: 600; margin-bottom: 8px; }
  &__note { font-size: 13px; margin: 22px 0 0; } }
.story__quote { font-family: $font-serif; font-size: 1.5rem; line-height: 1.4; color: $primary; margin: 0 0 22px; }
.cta-wrap { padding-bottom: 96px; }
.cta { background: $primary; color: $ivory; border-radius: $radius-xl; padding: 64px 32px; text-align: center;
  h2 { color: $ivory; max-width: 16em; margin: 0 auto 16px; }
  p { max-width: 34em; margin: 0 auto 30px; } }
</style>
