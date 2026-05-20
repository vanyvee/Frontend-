import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import axios from 'axios'

export const useAuthStore = defineStore('auth', () => {
    const authUser = ref(null)
    const checked = ref(false)

    const isLoggedIn = computed(() => !!authUser.value)
    const authType = computed(() => authUser.value?.type)

    // ---- MOCK login for frontend-only dev ----
    // Swap this out with a real user object matching your actual API shape
    function mockLogin() {
        authUser.value = {
            id: 1,
            name: 'Regina Dev',
            type: 'admin',       // change to 'teacher' | 'student' to test different roles
            email: 'dev@school.com',
        }
        checked.value = true
    }
    // ------------------------------------------

    // ---- REAL API functions - ready when backend is back ----
    async function fetchAuthUser() {
        try {
            const { data } = await axios.get('/authUser')
            authUser.value = data
        } catch {
            authUser.value = null
        } finally {
            checked.value = true
        }
    }

    async function logout() {
        await axios.post('/logout')
        authUser.value = null
    }
    // ---------------------------------------------------------

    return {
        authUser,
        checked,
        isLoggedIn,
        authType,
        mockLogin,
        fetchAuthUser,
        logout,
    }
})
