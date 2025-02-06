<template>
    <div>
        <h1>
            User List
        </h1>
        <ul>
            <li v-for="user in users" :key="user.id">
                <p>{{ user.nom }}</p>
                <p> {{ user.email }}</p>
            </li>
        </ul>
    </div>
</template>

<script>
import axios from "axios"

export default {
    data() {
        return {
            users: []
        }
    },
    methods: {
        async fetchUsers() {
            try {
                const response = await axios.get("monlocalhost");
                this.users = response.data;
            } catch (error) {
                console.error(error);
            }
        }
    },
    mounted() {
        this.fetchUsers();
    }
}
</script>

<style></style>