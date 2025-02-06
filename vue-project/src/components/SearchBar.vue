<template>
    <div>
      <input v-model="searchQuery" @input="filterCocktails" placeholder="Rechercher un cocktail">
    </div>
  </template>
  
  <script setup>
  import { ref } from 'vue';
  
  defineProps({
    searchQuery: String,
    filterCocktails: Function
  });
  
  const query = ref(searchQuery);
  </script>
  