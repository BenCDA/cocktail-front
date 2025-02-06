<template>
    <div>
      <h1>Liste des Cocktails</h1>
      <SearchBar :searchQuery="searchQuery" :filterCocktails="filterCocktails" />
      <div v-if="cocktails.length > 0">
        <CocktailCard
          v-for="cocktail in cocktails"
          :key="cocktail.id"
          :cocktail="cocktail"
        />
      </div>
      <p v-else>Aucun cocktail trouvé.</p>
    </div>
  </template>
  
  <script setup>
  import { computed, ref, onMounted } from 'vue';
  import CocktailCard from '../components/CocktailCard.vue';
  import SearchBar from '../components/SearchBar.vue';
  import { useStore } from 'vuex';
  
  const store = useStore();
  const searchQuery = ref('');
  
  onMounted(() => {
    store.dispatch('fetchCocktails');
  });
  
  const cocktails = computed(() => store.state.cocktails);
  
  const filterCocktails = () => {
  };
  </script>
  