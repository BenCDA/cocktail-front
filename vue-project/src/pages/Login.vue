<template>
    <div class="container mt-5">
      <h2>Connexion</h2>
      <form @submit.prevent="login">
        <div class="mb-3">
          <input v-model="email" type="email" class="form-control" placeholder="Email" required>
        </div>
        <div class="mb-3">
          <input v-model="password" type="password" class="form-control" placeholder="Mot de passe" required>
        </div>
        <button type="submit" class="btn btn-dark-red">Se connecter</button>
        <p class="mt-3">Pas encore de compte ? <router-link to="/signup">Inscrivez-vous</router-link></p>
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
  
  const login = async () => {
    try {
      const response = await api.authApi.post('/login', { email: email.value, password: password.value });
      localStorage.setItem('token', response.data.token);
      router.push('/');
    } catch (error) {
      alert('Erreur de connexion');
      console.error(error);
    }
  };
  </script>
  
  <style scoped>
  /* Personnaliser le style pour ce composant */
  .container {
    max-width: 400px;
  }
  </style>
  