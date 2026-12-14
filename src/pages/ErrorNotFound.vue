<template>
  <main class="not-found">
    <div class="container not-found__inner">
      <div class="not-found__badge" aria-hidden="true">
        <q-icon name="explore_off" size="100px" />
      </div>

      <div class="eyebrow">Pagina non trovata</div>
      <h1>Questa strada non porta da nessuna parte</h1>
      <p class="muted not-found__text">
        La pagina <code>{{ route.fullPath }}</code> non esiste o è stata spostata.
        Torna alla home oppure scopri cosa abbiamo realizzato finora in Tanzania.
      </p>

      <div class="not-found__actions">
        <q-btn unelevated rounded no-caps color="primary" class="btn-brand"
               label="Torna alla home" to="/" />
        <q-btn outline rounded no-caps color="primary" class="btn-brand"
               label="Cosa abbiamo fatto" to="/cosa-abbiamo-fatto" />
      </div>
    </div>
  </main>
</template>

<script setup lang="ts">
import { useRoute } from 'vue-router';

const route = useRoute();
</script>

<style lang="scss" scoped>
.not-found {
  display: flex;
  align-items: center;

  &__inner {
    text-align: center;
    padding-top: 64px;
    padding-bottom: 96px;
    h1 { margin: 14px auto 18px; max-width: 14em; }
  }

  &__badge {
    width: clamp(180px, 34vw, 260px);
    aspect-ratio: 1;
    margin: 0 auto 36px;
    border-radius: 50%;
    background: $accent;
    display: flex;
    align-items: center;
    justify-content: center;
    color: $dark;
    box-shadow: 0 0 0 14px rgba($secondary, .25);

    q-icon {
      font-family: $font-serif;
      font-size: clamp(3.5rem, 9vw, 5.5rem);
      font-weight: 500;
      line-height: 1;
      color: $dark;
    }
  }

  &__text {
    max-width: 34em;
    margin: 0 auto 32px;
    code {
      background: $ivory-deep;
      border-radius: 8px;
      padding: 2px 8px;
      word-break: break-all;
      font-size: .9em;
    }
  }

  &__actions {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 14px;
  }
}
</style>