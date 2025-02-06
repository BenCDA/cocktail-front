<template>
    <div class="cocktail-card" @click="goToCocktailDetail">
      <img :src="`/images/${cocktail.id}.jpg`" alt="cocktail image" />
      <h3>{{ cocktail.nom }}</h3>
      <p>{{ cocktail.description }}</p>
    </div>
  </template>
  
  <script setup>
  import { useRouter } from 'vue-router';
  
  defineProps({
    cocktail: Object
  });
  
  const router = useRouter();
  
  const goToCocktailDetail = () => {
    router.push(`/cocktail/${cocktail.id}`);
  };
  </script>
  
  <style scoped>
  </style>
  