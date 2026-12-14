<template>
  <q-page>
    <!-- Intestazione della storia -->
    <section class="container story-head">
      <router-link to="/" class="story-head__back">← Torna alla home</router-link>
      <div class="eyebrow">Una storia dal campo</div>
      <h1>[Titolo della storia]</h1>
      <p class="muted story-head__lead">
        [Sommario in due righe: chi è la protagonista o il protagonista e cosa è cambiato grazie al progetto.]
      </p>
      <ul class="story-head__meta" aria-label="Dettagli della storia">
        <li><small>Protagonista</small><b>[NOME], [ETÀ]</b></li>
        <li><small>Luogo</small><b>[VILLAGGIO], [REGIONE]</b></li>
        <li><small>Progetto</small><b>[NOME PROGETTO]</b></li>
        <li><small>Data</small><b>[MESE ANNO]</b></li>
      </ul>
    </section>

    <!-- Foto principale -->
    <div class="container">
      <picture-slot ratio="21 / 9" label="Foto principale — [descrizione]" radius="28px"
                    caption="[Didascalia] · [LUOGO], [DATA]" />
    </div>

    <!-- Racconto -->
    <section class="container section story-body">
      <article class="prose">
        <p class="prose__intro">[Paragrafo di apertura: la scena iniziale, un dettaglio concreto che fa entrare nella storia.]</p>
        <p>[Racconto: chi è, com’era la vita prima del progetto, quali difficoltà affrontava ogni giorno.]</p>

        <blockquote>“[Citazione della persona protagonista, in poche righe.]”
          <cite>— [NOME], [VILLAGGIO]</cite>
        </blockquote>

        <h2>[Sottotitolo: l’arrivo del progetto]</h2>
        <p>[Racconto: come il progetto è arrivato nel villaggio, chi ha lavorato, cosa è stato realizzato.]</p>

        <picture-slot ratio="16 / 9" label="Foto — [descrizione]" caption="[Didascalia] · [LUOGO], [DATA]" />

        <h2>[Sottotitolo: cosa è cambiato]</h2>
        <p>[Racconto: i cambiamenti visibili oggi, nella vita della persona e della comunità.]</p>
      </article>

      <!-- Prima / dopo -->
      <div class="beforeafter">
        <div class="surface-card beforeafter__card">
          <div class="eyebrow muted">Prima</div>
          <p>[Situazione iniziale in una frase.]</p>
        </div>
        <div class="surface-card beforeafter__card beforeafter__card--after">
          <div class="eyebrow">Dopo</div>
          <p>[Situazione attuale in una frase.]</p>
        </div>
      </div>
    </section>

    <!-- Galleria della storia -->
    <section class="section section--sand">
      <div class="container">
        <div class="eyebrow">Le immagini</div>
        <h2 class="story-title">Altre foto da [VILLAGGIO]</h2>
        <div class="grid-3">
          <picture-slot v-for="i in 3" :key="i" ratio="4 / 3" caption="[Didascalia] · [LUOGO], [DATA]" />
        </div>
      </div>
    </section>

    <!-- Il progetto collegato -->
    <section class="container section">
      <div class="surface-card linked">
        <picture-slot ratio="4 / 3" label="Foto progetto" radius="20px" />
        <div>
          <div class="eyebrow">Il progetto dietro la storia</div>
          <h3>[NOME PROGETTO]</h3>
          <p class="muted">[Descrizione breve del progetto e di chi ne beneficia.]</p>
          <q-linear-progress :value="0.55" rounded size="12px" color="primary" track-color="grey-4"
                             aria-label="Avanzamento raccolta fondi" />
          <p class="linked__meta">[XX]% raccolto · obiettivo € [XX]</p>
          <q-btn unelevated rounded no-caps color="primary" class="btn-brand"
                 label="Sostieni questo progetto" :to="{ path: '/', hash: '#dona' }" />
        </div>
      </div>
    </section>

    <!-- Altre storie -->
    <section class="section section--sand">
      <div class="container">
        <div class="eyebrow">Continua a leggere</div>
        <h2 class="story-title">Altre storie dal campo</h2>
        <div class="grid-3">
          <article v-for="i in 3" :key="i" class="surface-card more">
            <picture-slot ratio="4 / 3" label="Foto" radius="0" />
            <div class="more__body">
              <div class="eyebrow muted">[NOME], [VILLAGGIO]</div>
              <h3>[Titolo della storia {{ i }}]</h3>
              <p class="muted">[Anteprima in due righe.]</p>
              <router-link to="/storia" class="more__link">Leggi la storia →</router-link>
            </div>
          </article>
        </div>
      </div>
    </section>

    <!-- Invito finale -->
    <section class="section cta-wrap">
      <div class="container">
        <div class="cta">
          <h2>Anche tu puoi scrivere la prossima storia</h2>
          <p>[Invito finale: un bonifico, anche piccolo, può cambiare la vita di una persona.]</p>
          <q-btn unelevated rounded no-caps color="secondary" text-color="dark" class="btn-brand"
            label="Vai ai dati per donare" :to="{ path: '/', hash: '#dona' }" />
        </div>
      </div>
    </section>
  </q-page>
</template>

<script setup lang="ts">
import PictureSlot from '@/components/PictureSlot.vue';
</script>

<style lang="scss" scoped>
.story-head {
  padding-top: 28px; padding-bottom: 48px;
  h1 { margin: 14px 0 20px; max-width: 16em; }
  &__back { color: $primary; font-weight: 600; text-decoration: none; display: inline-block; margin-bottom: 28px; }
  &__lead { font-size: 19px; max-width: 36em; margin: 0 0 32px; }
  &__meta {
    list-style: none; margin: 0; padding: 20px 0 0; border-top: 1px solid $line;
    display: grid; grid-template-columns: repeat(auto-fit, minmax(170px, 1fr)); gap: 20px;
    small { display: block; font-size: 12px; font-weight: 600; letter-spacing: .08em; text-transform: uppercase; color: $muted; }
    b { font-weight: 600; }
  }
}

.story-title { margin: 12px 0 32px; }

// Testo lungo con misura di lettura comoda
.prose {
  max-width: 720px; margin: 0 auto;
  p { font-size: 18px; line-height: 1.75; margin: 0 0 24px; }
  &__intro { font-size: 21px !important; color: $dark; }
  h2 { font-size: 1.9rem; margin: 48px 0 18px; }
  blockquote {
    margin: 40px 0; padding: 8px 0 8px 28px; border-left: 4px solid $secondary;
    font-family: $font-serif; font-size: 1.7rem; line-height: 1.4; color: $primary;
    cite { display: block; margin-top: 14px; font: 500 15px $font-sans; color: $muted; }
  }
  .slot { margin: 36px 0; }
}

.beforeafter {
  max-width: 720px; margin: 24px auto 0;
  display: grid; grid-template-columns: 1fr 1fr; gap: 20px;
  @media (max-width: $breakpoint-xs-max) { grid-template-columns: 1fr; }
  &__card { padding: 24px; p { margin: 8px 0 0; font-weight: 500; } }
  &__card--after { background: $primary; border-color: $primary; color: $ivory;
    .eyebrow { color: $accent; } }
}

.linked {
  display: grid; grid-template-columns: 1fr 1fr; gap: 40px; align-items: center; padding: 28px;
  @media (max-width: $breakpoint-sm-max) { grid-template-columns: 1fr; gap: 24px; }
  h3 { margin: 8px 0 10px; }
  &__meta { font-size: 14px; font-weight: 600; margin: 10px 0 22px; }
}

.more {
  overflow: hidden;
  &__body { padding: 24px; h3 { margin: 8px 0 10px; } p { margin: 0 0 14px; font-size: 16px; } }
  &__link { color: $primary; font-weight: 600; text-decoration: none; &:hover { text-decoration: underline; } }
}

.cta-wrap { padding-bottom: 96px; }
.cta {
  background: $primary; color: $ivory; border-radius: $radius-xl; padding: 64px 32px; text-align: center;
  h2 { color: $ivory; max-width: 16em; margin: 0 auto 16px; }
  p { max-width: 34em; margin: 0 auto 30px; }
}
</style>
