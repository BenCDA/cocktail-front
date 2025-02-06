import { createRouter, createWebHistory } from 'vue-router';
import Home from '../pages/Home.vue';
import CocktailDetail from '../pages/CocktailDetail.vue';
import Login from '../pages/Login.vue';
import Signup from '../pages/Signup.vue';
import AddEditCocktail from '../pages/AddEditCocktail.vue';
import { store } from '../store';

const routes = [
  { path: '/', component: Home },
  { path: '/cocktail/:id', component: CocktailDetail },
  { path: '/login', component: Login },
  { path: '/signup', component: Signup },
  { path: '/add', component: AddEditCocktail, meta: { requiresAuth: true } },
  { path: '/edit/:id', component: AddEditCocktail, meta: { requiresAuth: true } }
];

const router = createRouter({
  history: createWebHistory(),
  routes
});

router.beforeEach((to, from, next) => {
  if (to.meta.requiresAuth && !store.getters.isAuthenticated) {
    next('/login');
  } else {
    next();
  }
});

export default router;
