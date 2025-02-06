<script setup>
import { RouterLink, RouterView } from 'vue-router'
import HelloWorld from '../src/components/HelloWorld.vue'
import UserList from '../src/components/UserList.vue'

</script>

<template>
  <header>
    <img alt="Vue logo" class="logo" src="@/assets/logo.svg" width="125" height="125" />

    <div class="wrapper">
      <HelloWorld msg="COUCOU!" />

      <nav>
        <RouterLink to="/home">Users list</RouterLink>
        <RouterLink to="/register">Register</RouterLink>
      </nav>
    </div>
  </header>

  <RouterView />
</template>

