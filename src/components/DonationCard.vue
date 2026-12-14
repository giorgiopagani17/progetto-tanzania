
<template>
  <section
    id="dona"
    class="donation surface-card"
    aria-labelledby="donation-title"
  >
    <div class="donation__header">
      <div class="donation__eyebrow">
        <span class="donation__dot"></span>
        Il tuo contributo conta
      </div>

      <h2 id="donation-title" class="donation__title">
        Sostieni un progetto
      </h2>

      <p class="muted donation__lead">
        Il tuo aiuto può trasformarsi in opportunità concrete.
        Puoi sostenerci facilmente tramite bonifico bancario.
      </p>
    </div>

    <div class="donation__divider"></div>

    <div class="donation__bank">
      <div class="donation__bank-title">
        <span>Coordinate bancarie</span>
        <span class="donation__bank-icon">
          <q-icon name="account_balance" size="20px" />
        </span>
      </div>

      <copy-row
        label="Intestatario"
        :value="bank.holder"
      />

      <copy-row
        label="IBAN"
        :value="bank.iban"
        copyable
      />

      <copy-row
        label="Causale"
        :value="bank.reference"
        copyable
      />

      <copy-row
        label="BIC / Banca"
        :value="`${bank.bic} · ${bank.bankName}`"
      />
    </div>

    <div class="donation__footer">
      <q-btn
        unelevated
        rounded
        no-caps
        color="primary"
        class="btn-brand full-width donation__cta"
        icon="content_copy"
        label="Copia IBAN"
        @click="copyIban"
      />

      <p class="muted donation__foot">
        [Nota sulla detraibilità fiscale e sulla possibilità
        di ricevere una ricevuta della donazione.]
      </p>
    </div>
  </section>
</template>

<script setup lang="ts">
import { copyToClipboard, useQuasar } from 'quasar';

import CopyRow from '@/components/CopyRow.vue';
import { bank } from '@/data/content';

const $q = useQuasar();

async function copyIban() {
  try {
    await copyToClipboard(bank.iban);

    $q.notify({
      type: 'positive',
      message: 'IBAN copiato',
      timeout: 1800,
    });
  } catch {
    $q.notify({
      type: 'negative',
      message: 'Copia non riuscita, selezionalo manualmente',
    });
  }
}
</script>

<style lang="scss" scoped>
.donation {
  height: 100%;
  min-width: 0;
  padding: 34px;

  display: flex;
  flex-direction: column;

  background: $paper;
  border: 1px solid rgba($dark, 0.07);
  box-shadow: 0 18px 45px rgba($dark, 0.09);

  &__eyebrow {
    display: flex;
    align-items: center;
    gap: 9px;

    font-size: 12px;
    font-weight: 700;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: $primary;

    margin-bottom: 18px;
  }

  &__dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: $accent;
  }

  &__title {
    font-size: clamp(1.6rem, 2.2vw, 2rem);
    line-height: 1.2;
    margin: 0 0 12px;
  }

  &__lead {
    font-size: 15px;
    line-height: 1.7;
    margin: 0;
  }

  &__divider {
    height: 1px;
    background: rgba($dark, 0.1);
    margin: 28px 0;
  }

  &__bank {
    background: $ivory;
    border: 1px solid rgba($dark, 0.06);
    border-radius: 18px;
    padding: 20px 18px;
  }

  &__bank-title {
    display: flex;
    justify-content: space-between;
    align-items: center;

    font-weight: 700;
    font-size: 15px;

    margin-bottom: 16px;
  }

  &__bank-icon {
    width: 38px;
    height: 38px;
    display: flex;
    align-items: center;
    justify-content: center;

    border-radius: 12px;
    background: $ivory-deep;
    color: $primary;
  }

  &__footer {
    margin-top: auto;
    padding-top: 26px;
  }

  &__cta {
    min-height: 52px;
    font-weight: 700;
  }

  &__foot {
    font-size: 12px;
    line-height: 1.6;
    text-align: center;
    margin: 16px 0 0;
  }
}

// TABLET
@media (max-width: $breakpoint-md-max) {
  .donation {
    padding: 26px;

    &__bank {
      padding: 18px 14px;
    }
  }
}

// MOBILE
@media (max-width: $breakpoint-sm-max) {
  .donation {
    height: auto;
    padding: 26px;

    &__divider {
      margin: 22px 0;
    }

    &__footer {
      padding-top: 24px;
    }
  }
}

@media (max-width: 480px) {
  .donation {
    padding: 22px 18px;

    &__bank {
      padding: 16px 12px;
    }

    &__title {
      font-size: 1.65rem;
    }
  }
}
</style>
