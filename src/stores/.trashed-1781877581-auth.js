import {defineStore} from 'pinia'
import {ref, computed} from 'vue'
import axios from 'axios'
export const useAuthStore = defineStore('auth', ()=> {
    const authUser = ref(null)
    const checked = ref(false)
    const isLoggedIn = computed(()=> !!authUser.value)
    const authUserType = computed(()=> authUser.value?.type)

    async function fetchAuthUser(){
        try{
            const{data}= await axios.get('/authUser')
            authUser.value = data
        }catch{
            authUser.value = null
        }finally{
            checked.value = true
        }
    }

    async function logout(){
        await axios.post('/logout')
        authUser.value = null
        router.push('/login')
    }

    return{authUser,checked, isLoggedIn,  fetchAuthUser, logout,}
})