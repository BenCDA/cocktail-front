<template>
    <div>
      <h2>{{ cocktail.nom }}</h2>
      <p>{{ cocktail.description }}</p>
      <p>{{ cocktail.ingredients }}</p>
      <button v-if="isAuthenticated" @click="editCocktail">Modifier</button>
      <button v-if="isAuthenticated" @click="deleteCocktail">Supprimer</button>
    </div>
  </template>
  
  <script setup>
  import { ref, onMounted } from 'vue';
  import { useRoute, useRouter } from 'vue-router';
  import { useStore } from 'vuex';
  
  const store = useStore();
  const route = useRoute();
  const router = useRouter();
  const cocktail = ref({});
  
  onMounted(async () => {
    const response = await fetch(`/cocktails/${route.params.id}`);
    cocktail.value = await response.json();
  });
  
  const isAuthenticated = computed(() => store.getters.isAuthenticated);
  
  const editCocktail = () => {
    router.push(`/edit/${cocktail.id}`);
  };
  
  const deleteCocktail = async () => {
    await fetch(`/cocktails/${cocktail.id}`, { method: 'DELETE' });
    router.push('/');
  };
  </script>
  