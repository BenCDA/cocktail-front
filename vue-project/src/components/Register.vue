<template>
    <div>
    <form>
        <label for="nom">Nom</label>
    </form>
    </div>
</template>
<script>
    import axios from 'axios';
    export default {
        data() {
            return {
                nom: "",
                email: "",
                password: "",
            }
        },
        methods: {
            try {
                const response = await axios.get("localhost")
            }
        }
    }
</script>