<template>
  <header class="site-header" :class="{ 'is-scrolled': scrolled }">
    <div class="container site-header__inner">
      <router-link :to="{ path: '/' }" class="brand">
        <span class="brand__mark" aria-hidden="true" />
        <span class="brand__name">{{ org.name }}</span>
      </router-link>
      <nav class="site-header__nav" aria-label="Principale">
        <router-link :to="{ path: '/', hash: '#progetti' }">Progetti</router-link>
        <router-link :to="{ path: '/', hash: '#trasparenza' }">Trasparenza</router-link>
        <router-link :to="{ path: '/', hash: '#storia' }">Storie</router-link>
        <router-link :to="{ path: '/cosa-abbiamo-fatto' }">Cosa abbiamo fatto</router-link>
        <q-btn unelevated rounded no-caps color="secondary" text-color="dark" class="btn-brand"
               label="Dona" :to="{ path: '/', hash: '#dona' }" />
      </nav>
    </div>
  </header>
</template>

<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue';
import { org } from '@/data/content';

// Ombra sotto l'header solo dopo che la pagina è stata scrollata
const scrolled = ref(false);
const onScroll = () => {
  scrolled.value = window.scrollY > 8;
};

onMounted(() => {
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
});
onBeforeUnmount(() => window.removeEventListener('scroll', onScroll));
</script>

<style lang="scss" scoped>
.site-header {
  position: sticky;
  top: 0;
  z-index: 100;
  background: rgba($ivory, .96);
  backdrop-filter: blur(8px);
  transition: box-shadow .2s ease;

  &.is-scrolled { box-shadow: 0 1px 0 $line, 0 8px 24px rgba($dark, .08); }

  &__inner { display: flex; align-items: center; justify-content: space-between; padding-top: 22px; padding-bottom: 22px; }
  &__nav {
    display: flex; align-items: center; gap: 28px;
    a:not(.q-btn) { color: $dark; font-weight: 500; text-decoration: none; &:hover { color: $primary; } }
    @media (max-width: $breakpoint-sm-max) { a:not(.q-btn) { display: none; } }
  }
}
.brand {
  display: flex; align-items: center; gap: 12px; color: $dark; text-decoration: none;
  &__mark { width: 40px; height: 40px; border-radius: 12px; background: $primary; }
  &__name { font-family: $font-serif; font-size: 20px; font-weight: 600; }
}
</style>