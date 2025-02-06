<template>
    <div class="container mt-5">
      <h2>{{ isEdit ? 'Modifier' : 'Ajouter' }} un Cocktail</h2>
      <form @submit.prevent="handleSubmit">
        <div class="mb-3">
          <input v-model="cocktail.nom" class="form-control" placeholder="Nom du cocktail" required>
        </div>
        <div class="mb-3">
          <textarea v-model="cocktail.description" class="form-control" placeholder="Description"></textarea>
        </div>
        <div class="mb-3">
          <input v-model="cocktail.verre" class="form-control" placeholder="Type de verre">
        </div>
        <div class="mb-3">
          <input v-model="cocktail.garniture" class="form-control" placeholder="Garniture">
        </div>
        <div class="form-check mb-3">
          <input type="checkbox" v-model="cocktail.alcoolise" class="form-check-input">
          <label class="form-check-label">Alcoolisé</label>
        </div>
  
        <h3>Ingrédients</h3>
        <div class="mb-3 d-flex align-items-center">
          <input v-model="newIngredient.nom" class="form-control me-2" placeholder="Nom ingrédient">
          <input v-model="newIngredient.quantite" class="form-control me-2" placeholder="Quantité">
          <button @click.prevent="addIngredient" class="btn btn-sm btn-dark-red">Ajouter</button>
        </div>
  
        <div v-if="cocktail.ingredients.length" class="table-responsive">
          <table class="table">
            <thead>
              <tr>
                <th>Nom</th>
                <th>Quantité</th>
                <th class="text-end">Action</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="(ing, index) in cocktail.ingredients" :key="index">
                <td>{{ ing.nom }}</td>
                <td>{{ ing.quantite }}</td>
                <td class="text-end">
                  <button @click.prevent="removeIngredient(index)" class="btn btn-danger">
                    <i class="bi bi-trash"></i>
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
  
        <h3>Catégories</h3>
        <div class="mb-3 d-flex align-items-center">
          <input v-model="newCategory.nom" class="form-control me-2" placeholder="Nom catégorie">
          <button @click.prevent="addCategory" class="btn btn-sm btn-dark-red">Ajouter</button>
        </div>
  
        <div v-if="cocktail.categories.length" class="table-responsive">
          <table class="table">
            <thead>
              <tr>
                <th>Nom</th>
                <th class="text-end">Action</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="(cat, index) in cocktail.categories" :key="index">
                <td>{{ cat.nom }}</td>
                <td class="text-end">
                  <button @click.prevent="removeCategory(index)" class="btn btn-danger">
                    <i class="bi bi-trash"></i>
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
  
        <button type="submit" class="btn btn-dark-red">{{ isEdit ? 'Modifier' : 'Créer' }} Cocktail</button>
      </form>
    </div>
  </template>
  
  <script setup>
  import { ref, onMounted, toRaw } from 'vue';
  import api from '../composables/api';
  import { useRoute, useRouter } from 'vue-router';
  
  const route = useRoute();
  const router = useRouter();
  
  const cocktail = ref({
    nom: '',
    description: '',
    verre: '',
    garniture: '',
    alcoolise: false,
    ingredients: [],
    categories: []
  });
  
  const newIngredient = ref({ nom: '', quantite: '' });
  const newCategory = ref({ nom: '' });
  const isEdit = ref(false);
  
  // Vérifie si la page est pour un cocktail existant ou un nouveau
  onMounted(() => {
    if (route.params.id) {
      isEdit.value = true;
      fetchCocktail(route.params.id);
    }
  });
  
  const fetchCocktail = async (id) => {
    try {
      const response = await api.cocktailApi.get(`/cocktails/${id}`);
      Object.assign(cocktail.value, response.data);
    } catch (error) {
      console.error('Erreur lors du chargement du cocktail:', error);
    }
  };
  
  const addIngredient = () => {
    if (newIngredient.value.nom && newIngredient.value.quantite) {
      cocktail.value.ingredients.push({ ...newIngredient.value });
      newIngredient.value.nom = '';
      newIngredient.value.quantite = '';
    }
  };
  
  const removeIngredient = (index) => cocktail.value.ingredients.splice(index, 1);
  
  const addCategory = () => {
    if (newCategory.value.nom) {
      cocktail.value.categories.push({ ...newCategory.value });
      newCategory.value.nom = '';
    }
  };
  
  const removeCategory = (index) => cocktail.value.categories.splice(index, 1);
  
  const handleSubmit = async () => {
    const cocktailData = toRaw(cocktail.value);
    try {
      if (isEdit.value) {
        await api.cocktailApi.put(`/cocktails/${route.params.id}`, cocktailData);
        alert('Cocktail modifié avec succès');
      } else {
        await api.cocktailApi.post('/cocktails', cocktailData);
        alert('Cocktail ajouté avec succès');
      }
      router.push('/');
    } catch (error) {
      console.error('Erreur:', error);
      alert('Une erreur est survenue');
    }
  };
  </script>
  
  <style scoped>
  .container {
    max-width: 800px;
  }
  </style>
  