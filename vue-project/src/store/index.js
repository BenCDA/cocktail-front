import { createStore } from 'vuex';

export default createStore({
  state: {
    cocktails: [],
    currentUser: null,
    token: localStorage.getItem('token') || ''
  },
  mutations: {
    setCocktails(state, cocktails) {
      state.cocktails = cocktails;
    },
    setCurrentUser(state, user) {
      state.currentUser = user;
    },
    setToken(state, token) {
      state.token = token;
      localStorage.setItem('token', token);
    }
  },
  actions: {
    async fetchCocktails({ commit }) {
      try {
        const response = await axios.get('http://localhost:5000/cocktails');
        commit('setCocktails', response.data);
      } catch (error) {
        console.error('Erreur lors de la récupération des cocktails:', error);
      }
    },
    async login({ commit }, { username, password }) {
      try {
        const response = await axios.post('http://localhost:5000/auth/login', { username, password });
        commit('setToken', response.data.token);
      } catch (error) {
        console.error('Erreur lors de la connexion:', error);
      }
    },
    async signup({ commit }, { username, password }) {
      try {
        const response = await axios.post('http://localhost:5000/auth/signup', { username, password });
        commit('setToken', response.data.token);
      } catch (error) {
        console.error('Erreur lors de l\'inscription:', error);
      }
    }
  },
  getters: {
    isAuthenticated: (state) => !!state.token
  }
});
