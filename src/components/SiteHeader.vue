<template>
  <header class="site-header" :class="{ 'is-scrolled': scrolled }">
    <div class="container site-header__inner">
      <router-link :to="{ path: '/' }" class="brand">
        <img class="brand__logo" src="logo-no-background.png" alt="Logo" aria-hidden="true" />
        <span class="brand__name">{{ org.name }}</span>
      </router-link>
      <nav class="site-header__nav" aria-label="Principale">
        <router-link :to="{ path: '/' }">Home</router-link>
        <router-link :to="{ path: '/progetti' }">Progetti</router-link>
        <router-link :to="{ path: '/storia' }">Storia</router-link>
        <q-btn unelevated rounded no-caps color="secondary" text-color="dark" class="btn-brand"
               label="Dona" :to="{ path: '/', hash: '#dona' }" />
      </nav>
    </div>
  </header>
</template>

<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue';
import { org } from '@/data/content';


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
    display: flex;
    align-items: center;
    gap: 28px;

    a:not(.q-btn) {
      color: $dark;
      font-weight: 500;
      text-decoration: none;
      transition: color .2s ease;

      &:hover {
        color: $primary;
      }

      &.router-link-exact-active {
        color: $primary;
        font-weight: 700;
      }
    }

    @media (max-width: $breakpoint-sm-max) {
      a:not(.q-btn) {
        display: none;
      }
    }
  }
}
.brand {
  display: flex; align-items: center; gap: 12px; color: $dark; text-decoration: none;
  &__logo { width: 44px; height: 44px; border-radius: 12px; }
  &__name { font-family: $font-serif; font-size: 20px; font-weight: 600; }
}
</style>