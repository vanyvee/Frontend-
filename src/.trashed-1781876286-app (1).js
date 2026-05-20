import './bootstrap';
import { createApp } from 'vue';
import { createRouter, createWebHistory } from 'vue-router/auto';
import { createPinia } from 'pinia';
import {routes} from 'vue-router/auto-routes'
import App from './App.vue'
import {setupGuards} from '@/router/guards'


const router = createRouter({
    history: createWebHistory(),
    routes
})

const pinia = createPinia()

//setup guards after router is created 
setupGuards(router)
 const app = createApp(App)

app.use(router)
app.use(pinia)
app.mount('#app')