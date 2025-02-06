<template>
    <div class="container mt-5">
      <h2>Inscription</h2>
      <form @submit.prevent="signup">
        <div class="mb-3">
          <input v-model="email" type="email" class="form-control" placeholder="Email" required>
        </div>
        <div class="mb-3">
          <input v-model="password" type="password" class="form-control" placeholder="Mot de passe" required>
        </div>
        <button type="submit" class="btn btn-dark-red">S'inscrire</button>
        <p class="mt-3">Déjà inscrit ? <router-link to="/login">Se connecter</router-link></p>
      </form>
    </div>
  </template>
  
  <script setup>
  import { ref } from 'vue';
  import api from '../composables/api';
  import { useRouter } from 'vue-router';
  
  const email = ref('');
  const password = ref('');
  const router = useRouter();
  
  const signup = async () => {
    try {
      const response = await api.authApi.post('/signup', { email: email.value, password: password.value });
      localStorage.setItem('token', response.data.token);
      router.push('/');
    } catch (error) {
      alert('Erreur lors de l\'inscription');
      console.error(error);
    }
  };
  </script>
  
  <style scoped>
  .container {
    max-width: 400px;
  }
  </style>
  