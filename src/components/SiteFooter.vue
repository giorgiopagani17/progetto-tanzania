<template>
  <footer class="footer">
    <div class="container">
      <div class="footer__top">
        <div>
          <div class="brand">
            <span class="brand__mark" aria-hidden="true" />
            <span class="brand__name">{{ org.name }}</span>
          </div>
          <h2>Un gesto semplice, un futuro diverso in Tanzania.</h2>
          <div class="footer__social">
            <a href="#" aria-label="Instagram"><q-icon name="photo_camera" /></a>
            <a href="#" aria-label="Facebook"><q-icon name="thumb_up" /></a>
            <a href="#" aria-label="Email"><q-icon name="mail" /></a>
          </div>
        </div>
        <div class="footer__bank">
          <div class="eyebrow">Dona con bonifico</div>
          <div class="footer__iban">
            <div><small>IBAN</small><b>{{ bank.iban }}</b></div>
            <q-btn flat round icon="content_copy" aria-label="Copia IBAN" @click="copyIban" />
          </div>
          <p>Intestatario: {{ bank.holder }} · Causale: [CAUSALE]</p>
          <q-btn unelevated rounded no-caps color="secondary" text-color="dark" class="btn-brand full-width"
                 label="Copia IBAN" @click="copyIban" />
        </div>
      </div>

      <div class="footer__rule" />

      <div class="footer__cols">
       <div>
          <h4>Naviga</h4>
          <router-link to="/">Home</router-link>
          <router-link :to="{ path: '/'}">Progetti</router-link>
          <router-link to="/cosa-abbiamo-fatto">Cosa abbiamo fatto</router-link>
          <router-link :to="{ path: '/'}">Storie dal campo</router-link>
        </div>
        <div>
          <h4>Trasparenza</h4>
          <router-link :to="{ path: '/'}">Uso dei fondi</router-link>
          <a href="#" @click.prevent>Bilancio [ANNO] (PDF)</a>
          <a href="#" @click.prevent>Statuto</a>
          <a href="#" @click.prevent>[Privacy e cookie]</a>
        </div>
        <div>
          <h4>Contatti</h4>
          <span>{{ org.address }}</span>
          <span>{{ org.email }}</span>
          <span>{{ org.phone }}</span>
          <span>{{ org.taxId }}</span>
        </div>
      </div>

      <div class="footer__bottom">
        <span>© [ANNO] {{ org.name }}. Tutti i diritti riservati.</span>
        <span>[Note legali] · [Cookie]</span>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
import { copyToClipboard, useQuasar } from 'quasar';
import { bank, org } from '@/data/content';

const $q = useQuasar();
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
$footer-muted: #d8cfb4;
.footer {
  background: $dark; color: $ivory; border-radius: $radius-xl * 1.1 $radius-xl * 1.1 0 0; padding: 72px 0 28px;
  h2 { color: $ivory; max-width: 14em; margin: 22px 0 24px; font-size: clamp(1.75rem, 3.6vw, 2.5rem); }
  h4 { font-family: $font-sans; font-size: 13px; font-weight: 600; letter-spacing: .1em; text-transform: uppercase; color: $accent; margin-bottom: 14px; }
  a { color: $ivory; text-decoration: none; &:hover { text-decoration: underline; } }

  &__top { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 48px; align-items: center; }
  &__social { display: flex; gap: 12px;
    a { width: 48px; height: 48px; border-radius: 50%; border: 1.5px solid $accent; color: $accent; display: inline-flex; align-items: center; justify-content: center; } }
  &__bank { background: #3f4332; border: 1px solid $muted; border-radius: $radius-lg; padding: 28px;
    .eyebrow { color: $accent; margin-bottom: 12px; }
    p { margin: 14px 0 18px; font-size: 14px; color: $footer-muted; } }
  &__iban { background: $ivory; color: $dark; border-radius: 18px; padding: 14px 16px; display: flex; align-items: center; justify-content: space-between; gap: 12px;
    small { display: block; font-size: 12px; font-weight: 600; letter-spacing: .08em; text-transform: uppercase; color: $muted; }
    b { word-break: break-all; } }
  &__rule { height: 4px; width: 72px; border-radius: 99px; background: $secondary; margin: 56px 0 40px; }
  &__cols { display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 36px; font-size: 15px;
    > div { display: flex; flex-direction: column; gap: 8px; } }
  &__bottom { border-top: 1px solid $muted; margin-top: 44px; padding-top: 22px; display: flex; flex-wrap: wrap; justify-content: space-between; gap: 12px; font-size: 14px; color: $footer-muted; }
}
.brand { display: flex; align-items: center; gap: 12px;
  &__mark { width: 44px; height: 44px; border-radius: 14px; background: $secondary; }
  &__name { font-family: $font-serif; font-size: 22px; font-weight: 600; } }
</style>
