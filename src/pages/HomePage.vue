
<template>
  <q-page>
    <!-- HERO -->
    <section class="container hero">
      <div class="hero__content">
        <div class="eyebrow">Tanzania · [ZONA / REGIONE]</div>

        <h1>
          Ogni dono diventa futuro,
          <span class="hero__accent">in Tanzania.</span>
        </h1>

        <p class="muted hero__lead">
          [Presentazione dell'associazione e dei suoi obiettivi.
          Racconta brevemente chi siete, cosa fate e chi aiutate.]
          Il tuo contributo arriva direttamente ai progetti sul campo,
          con un rendiconto chiaro e trasparente.
        </p>

        <div class="hero__actions">
          <q-btn
            unelevated
            rounded
            no-caps
            color="primary"
            class="btn-brand"
            label="Dona con bonifico"
            href="#dona"
          />

          <q-btn
            outline
            rounded
            no-caps
            color="primary"
            class="btn-brand"
            label="Scopri i progetti"
            href="#progetti"
          />
        </div>

        <div class="hero__visual">
          <picture-slot
            ratio="16 / 10"
            label="Foto principale — [descrizione]"
            radius="24px"
          />

          <div class="hero__caption">
            <span>Il nostro impegno, sul campo.</span>
            <span>Tanzania</span>
          </div>
        </div>
      </div>

      <div class="hero__donation">
        <donation-card />
      </div>
    </section>

    <!-- IMPATTO -->
    <section class="section section--olive">
      <div class="container">
        <div class="eyebrow">Il nostro impatto</div>

        <h2 class="impact__title">
          Cosa è cambiato, grazie a te
        </h2>

        <div class="impact-grid">
          <div
            v-for="(item, i) in impact"
            :key="i"
            class="impact-item"
          >
            <div class="impact__num">{{ item.value }}</div>
            <p>{{ item.label }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- PROGETTI -->
    <section id="progetti" class="section">
      <div class="container">
        <div class="eyebrow">Progetti sostenuti</div>

        <h2 class="section__title">
          Dove arrivano le tue donazioni
        </h2>

        <div class="projects-grid">
          <project-card
            v-for="(p, i) in projects"
            :key="i"
            :project="p"
          />
        </div>

        <div class="section__more">
          <q-btn
            unelevated
            rounded
            no-caps
            color="primary"
            class="btn-brand"
            label="Vedi tutti i progetti"
            :to="{ name: 'archive' }"
          />
        </div>
      </div>
    </section>

    <!-- TRASPARENZA -->
    <section
      id="trasparenza"
      class="section section--sand"
    >
      <div class="container transparency-grid">
        <div class="transparency__content">
          <div class="eyebrow">Trasparenza</div>

          <h2 class="section__title">
            Sai sempre come usiamo ogni euro
          </h2>

          <p class="muted">
            [Racconta come vengono gestite le donazioni,
            come vengono distribuite le risorse e in che modo
            rendicontate ogni attività.]
          </p>

          <q-btn
            unelevated
            rounded
            no-caps
            color="primary"
            class="btn-brand transparency__btn"
            label="Scarica il bilancio [ANNO]"
            href="#"
          />
        </div>

        <div class="surface-card funds">
          <h3>Uso dei fondi</h3>

          <div
            v-for="(f, i) in funds"
            :key="i"
            class="funds__row"
          >
            <div class="funds__head">
              <span>{{ f.label }}</span>
              <span>{{ f.value }}</span>
            </div>

            <q-linear-progress
              :value="f.progress"
              rounded
              size="12px"
              :color="f.color"
              track-color="grey-4"
            />
          </div>

          <p class="muted funds__note">
            Barre indicative: inserisci i valori reali
            relativi alla rendicontazione.
          </p>
        </div>
      </div>
    </section>

    <!-- STORIA DAL CAMPO -->
    <section id="storia" class="section">
      <div class="container story-grid">
        <div class="story__image">
          <picture-slot
            ratio="4 / 5"
            label="Ritratto — [NOME], [VILLAGGIO]"
            radius="24px"
          />
        </div>

        <div class="story__content">
          <div class="eyebrow">Una storia dal campo</div>

          <h2 class="section__title">
            [Titolo della storia]
          </h2>

          <blockquote class="story__quote">
            “[Citazione della persona protagonista,
            in poche righe.]”
          </blockquote>

          <p class="muted">
            [Racconto breve: chi è, qual era la situazione
            prima del progetto e cosa è cambiato dopo.]
          </p>

          <p class="story__author">
            [NOME] · [VILLAGGIO] · [ETÀ]
          </p>

          <q-btn
            outline
            rounded
            no-caps
            color="primary"
            class="btn-brand"
            label="Leggi tutta la storia"
            href="/storia"
          />
        </div>
      </div>
    </section>

    <!-- CTA FINALE -->
    <section class="container cta-wrap">
      <div class="cta">
        <div class="eyebrow">Il cambiamento parte da te</div>

        <h2>Un bonifico, un futuro diverso.</h2>

        <p>
          [Ringrazia chi sceglie di sostenervi.
          Ricorda che ogni contributo, anche piccolo,
          può fare la differenza.]
        </p>

        <q-btn
          unelevated
          rounded
          no-caps
          color="secondary"
          text-color="dark"
          class="btn-brand"
          label="Sostieni il progetto"
          href="#dona"
        />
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
// HERO
.hero {
  display: grid;
  grid-template-columns: minmax(0, 1.15fr) minmax(380px, 0.85fr);
  gap: 48px;
  align-items: stretch;

  padding-top: 48px;
  padding-bottom: 88px;

  &__content {
    display: flex;
    flex-direction: column;
    min-width: 0;
  }

  h1 {
    margin: 16px 0 22px;
    max-width: 12em;
  }

  &__accent {
    color: $primary;
  }

  &__lead {
    font-size: 18px;
    line-height: 1.7;
    max-width: 36em;
    margin: 0 0 28px;
  }

  &__actions {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
    margin-bottom: 32px;
  }

  &__visual {
    margin-top: auto;
  }

  &__caption {
    display: flex;
    justify-content: space-between;
    gap: 12px;
    padding: 12px 2px 0;
    font-size: 13px;
    color: $muted;
  }

  &__donation {
    min-width: 0;
  }
}

// IMPACT
.impact {
  &__title {
    margin: 12px 0 44px;
  }

  &__num {
    font-family: $font-serif;
    font-size: clamp(2.5rem, 5vw, 3.5rem);
    line-height: 1;
    color: $accent;
  }
}

.impact-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 32px;
}

.impact-item {
  p {
    margin: 12px 0 0;
    max-width: 18em;
    line-height: 1.6;
  }
}

// SEZIONI
.section {
  padding-top: 80px;
  padding-bottom: 80px;

  &__title {
    margin: 12px 0 40px;
    max-width: 16em;
  }

  &__more {
    display: flex;
    justify-content: center;
    margin-top: 44px;
  }
}

.section--olive {
  padding-top: 72px;
  padding-bottom: 72px;
}

.section--sand {
  background: $ivory-deep;
}

// PROGETTI
.projects-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 28px;
}

// TRASPARENZA
.transparency-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  align-items: center;
  gap: 64px;
}

.transparency__content {
  .section__title {
    margin-bottom: 20px;
  }

  p {
    line-height: 1.8;
  }
}

.transparency__btn {
  margin-top: 18px;
}

.funds {
  padding: 32px;
  box-shadow: none;

  h3 {
    font-size: 1.4rem;
    margin: 0 0 26px;
  }

  &__row {
    margin-bottom: 24px;
  }

  &__head {
    display: flex;
    justify-content: space-between;
    gap: 16px;
    font-weight: 600;
    margin-bottom: 10px;
  }

  &__note {
    font-size: 13px;
    line-height: 1.6;
    margin: 24px 0 0;
  }
}

// STORIA
.story-grid {
  display: grid;
  grid-template-columns: minmax(0, 0.85fr) minmax(0, 1.15fr);
  align-items: center;
  gap: 72px;
}

.story__content {
  .section__title {
    margin-bottom: 28px;
  }
}

.story__quote {
  font-family: $font-serif;
  font-size: clamp(1.35rem, 2.5vw, 1.7rem);
  line-height: 1.5;
  color: $primary;
  margin: 0 0 24px;
}

.story__author {
  font-size: 13px;
  font-weight: 600;
  color: $dark;
  margin: 18px 0 26px;
}

// CTA FINALE
.cta-wrap {
  padding-top: 24px;
  padding-bottom: 96px;
}

.cta {
  background: $primary;
  color: $ivory;
  border-radius: $radius-xl;
  padding: 64px 32px;
  text-align: center;

  .eyebrow {
    color: $secondary;
  }

  h2 {
    color: $ivory;
    max-width: 16em;
    margin: 12px auto 18px;
  }

  p {
    max-width: 36em;
    line-height: 1.7;
    margin: 0 auto 30px;
  }
}

// TABLET
@media (max-width: $breakpoint-md-max) {
  .hero {
    grid-template-columns: minmax(0, 1fr) minmax(320px, 0.85fr);
    gap: 28px;
  }

  .transparency-grid,
  .story-grid {
    gap: 36px;
  }

  .projects-grid {
    gap: 20px;
  }
}

// MOBILE
@media (max-width: $breakpoint-sm-max) {
  .hero {
    grid-template-columns: 1fr;
    gap: 36px;
    padding-top: 28px;
    padding-bottom: 56px;

    h1 {
      max-width: 14em;
    }

    &__lead {
      font-size: 16px;
    }

    &__actions {
      margin-bottom: 26px;
    }

    &__visual {
      margin-top: 0;
    }
  }

  .impact-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 36px 24px;
  }

  .section {
    padding-top: 56px;
    padding-bottom: 56px;

    &__title {
      margin-bottom: 30px;
    }
  }

  .section--olive {
    padding-top: 56px;
    padding-bottom: 56px;
  }

  .projects-grid {
    grid-template-columns: 1fr;
    gap: 24px;
  }

  .transparency-grid,
  .story-grid {
    grid-template-columns: 1fr;
    gap: 32px;
  }

  .story__image {
    max-width: 480px;
    width: 100%;
    margin: 0 auto;
  }

  .funds {
    padding: 24px;
  }

  .cta-wrap {
    padding-top: 12px;
    padding-bottom: 64px;
  }

  .cta {
    padding: 44px 24px;
  }
}

// SCHERMI MOLTO PICCOLI
@media (max-width: 480px) {
  .hero {
    &__actions {
      flex-direction: column;

      :deep(.q-btn) {
        width: 100%;
      }
    }

    &__caption {
      font-size: 11px;
    }
  }

  .impact-grid {
    gap: 30px 16px;
  }

  .impact__num {
    font-size: 2.5rem;
  }

  .funds {
    padding: 20px;
  }
}
</style>
