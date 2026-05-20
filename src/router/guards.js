import { useAuthStore } from '@/stores/auth'

export function setupGuards(router) {
    router.beforeEach(async (to) => {
        const auth = useAuthStore()

        if (!auth.checked) {
            // ---- REAL API call - disabled for frontend-only dev ----
            // await auth.fetchAuthUser()
            // --------------------------------------------------------
            auth.mockLogin()  // fake a logged-in user for now
        }

        // ---- REAL guards - disabled for frontend-only dev ----
        // if (to.meta.requiresAuth && !auth.isLoggedIn) {
        //     return { path: '/login', query: { redirect: to.fullPath } }
        // }
        // if (to.meta.guest && auth.isLoggedIn) {
        //     return { path: '/dashboard' }
        // }
        // if (to.meta.type) {
        //     const allowed = [].concat(to.meta.type)
        //     if (!allowed.includes(auth.authType)) {
        //         return { path: '/unauthorized' }
        //     }
        // }
        // ------------------------------------------------------

        return true  // let all routes through during dev
    })
}
