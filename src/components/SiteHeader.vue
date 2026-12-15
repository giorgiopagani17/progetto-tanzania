<template>
  <header class="site-header" :class="{ 'is-scrolled': scrolled, 'is-open': open }">
    <div class="container site-header__inner">
      <router-link :to="{ path: '/' }" class="brand">
        <img class="brand__logo" src="/logo-no-background.png" alt="" />
        <span class="brand__name">{{ org.name }}</span>
      </router-link>

      <!-- Desktop -->
      <nav class="site-header__nav" aria-label="Principale">
        <router-link v-for="link in links" :key="link.to" :to="link.to">{{ link.label }}</router-link>
        <q-btn unelevated rounded no-caps color="secondary" text-color="ivory" class="btn-brand"
               label="Dona" :to="{ path: '/', hash: '#dona' }" />
      </nav>

      <!-- Mobile: pulsante hamburger -->
      <q-btn flat dense no-caps class="site-header__toggle" :icon="open ? 'close' : 'menu'"
             :aria-label="open ? 'Chiudi il menu' : 'Apri il menu'" :aria-expanded="open"
             aria-controls="mobile-menu" @click="open = !open" />
    </div>

    <!-- Mobile: menu a tendina -->
    <transition name="drop">
      <div v-if="open" class="site-header__dropdown">
        <div class="site-header__backdrop" @click="open = false" />
        <nav id="mobile-menu" class="site-header__panel" aria-label="Menu mobile">
          <router-link v-for="link in links" :key="link.to" :to="link.to" class="site-header__item">
            {{ link.label }}
          </router-link>
          <q-btn unelevated rounded no-caps color="secondary" text-color="ivory"
                 class="btn-brand full-width site-header__cta" label="Dona" :to="{ path: '/', hash: '#dona' }"  style="font-size: 16px;" />
        </nav>
      </div>
    </transition>
  </header>
</template>

<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { useRoute } from 'vue-router';
import { useQuasar } from 'quasar';
import { org } from '@/data/content';

const links = [
  { label: 'Home', to: '/' },
  { label: 'Progetti', to: '/progetti' },
  { label: 'Storia', to: '/storia' },
];

const $q = useQuasar();
const route = useRoute();
const open = ref(false);
const scrolled = ref(false);

const onScroll = () => {
  scrolled.value = window.scrollY > 8;
};
const onKeydown = (e: KeyboardEvent) => {
  if (e.key === 'Escape') open.value = false;
};

onMounted(() => {
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('keydown', onKeydown);
});
onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll);
  window.removeEventListener('keydown', onKeydown);
});

// Chiudi il menu quando cambia pagina/ancora o quando si passa al desktop
watch(() => route.fullPath, () => (open.value = false));
watch(() => $q.screen.lt.md, (isMobile) => {
  if (!isMobile) open.value = false;
});
</script>

<style lang="scss" scoped>
.site-header {
  position: sticky;
  top: 0;
  z-index: 100;
  background: $ivory;
  transition: box-shadow .2s ease;

  &.is-scrolled { box-shadow: 0 1px 0 $line, 0 8px 24px rgba($dark, .08); }
  &.is-open { box-shadow: none; }

  &__inner { display: flex; align-items: center; justify-content: space-between; padding-top: 22px; padding-bottom: 22px; }

  &__nav {
    display: flex;
    align-items: center;
    gap: 28px;

    a:not(.q-btn) {
      color: $dark;
      font-weight: 500;
      text-decoration: none;
      transition: color .2s ease;
      &:hover { color: $primary; }
      &.router-link-exact-active { color: $primary; font-weight: 700; }
    }
    @media (max-width: $breakpoint-sm-max) { display: none; }
  }

  // Hamburger: stesso stile dei pulsanti icona (copia IBAN): bordo olive, angoli arrotondati
  &__toggle {
    display: none;
    width: 48px; height: 48px; min-height: 48px; padding: 0;
    color: $primary;
    font-size: 16px;
    border: 1.5px solid $primary;
    border-radius: $radius-sm;
    :deep(.q-focus-helper) { display: none; } // niente cerchio grigio al tocco
    &:hover, &:active { background: $ivory-deep; }
    @media (max-width: $breakpoint-sm-max) { display: inline-flex; }
  }

  // Tendina
  &__dropdown { position: absolute; top: 100%; left: 0; right: 0; }
  &__backdrop {
    position: absolute; top: 0; left: 0; right: 0; height: 100vh;
    background: rgba($dark, .35);
  }
  &__panel {
    position: relative;
    display: flex; flex-direction: column; gap: 4px;
    padding: 24px;
    border-top: 1px solid $line;
    background: $ivory;
    border-radius: 0 0 $radius-lg $radius-lg;
    box-shadow: 0 22px 30px -14px rgba($dark, .22);
  }
  &__item {
    display: flex; align-items: center; min-height: 52px; padding: 0 16px;
    border-radius: $radius-sm;
    color: $dark; font-size: 18px; font-weight: 500; text-decoration: none;
    &:hover { background: $ivory-deep; }
    &.router-link-exact-active { background: $primary; color: $ivory; font-weight: 700; }
  }
  &__cta { margin-top: 12px; }
}

.brand {
  display: flex; align-items: center; gap: 12px; color: $dark; text-decoration: none;
  &__logo { width: 44px; height: 44px; border-radius: 12px; }
  &__name { font-family: $font-serif; font-size: 20px; font-weight: 600; }
}

// Animazione apertura/chiusura
.drop-enter-active, .drop-leave-active { transition: opacity .2s ease, transform .2s ease; }
.drop-enter-from, .drop-leave-to { opacity: 0; transform: translateY(-8px); }
</style>