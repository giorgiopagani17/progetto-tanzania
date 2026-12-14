<template>
  <q-layout view="hHh lpR fFf">
    <site-header />
    <q-page-container>
      <router-view />
    </q-page-container>
    <site-footer />
  </q-layout>
</template>

<script setup lang="ts">
import SiteHeader from '@/components/SiteHeader.vue';
import SiteFooter from '@/components/SiteFooter.vue';
</script>
