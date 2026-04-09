import api from '@/lib/axios'
import { create } from 'zustand'

const initAuth = () => {
    const user = localStorage.getItem('user') ? JSON.parse(localStorage.getItem('user')) : null
    const token = localStorage.getItem('token') || null

    if (!token || !user) {
        return {
            user: null,
            isAuthenticated: false,
            token: null,
            loading: false,
        }
    }

    return {
        user,
        isAuthenticated: !!token,
        token,
        loading: false,
    }
}


export const useAuthStore = create((set) => ({
    loading : true,
    ...initAuth(),

    checkToken: async () => {
        set({ loading: true })
        try {
            const res = await api.get('/api/auth/me')
            const { data } = res.data;
            if (res.status === 200) {
                set({ user: data.user, isAuthenticated: true, token: data.accessToken })
            } else {
                set({ user: null, isAuthenticated: false, token: null })
            }
        } catch (error) {
            console.error('Error checking token:', error)
            set({ user: null, isAuthenticated: false, token: null })
        } finally {
            set({ loading: false })
        }
    },

    register: async ({ name, email, password }) => {
        set({ loading: true })
        try {
            const res = await api.post('/api/auth/register', {
                name,
                email,
                password
            })

            console.log(res);
            

            const { data } = res.data;
            if (res.status === 201) {
                localStorage.setItem('needVerification', JSON.stringify(data.user.email))
                return { success: true, message: data.message }
            } else {
                set({ user: null, isAuthenticated: false, token: null })
                return { success: false, error: res.response.data.message }
            }
        } catch (error) {
            console.error('Error registering:', error)
            set({ user: null, isAuthenticated: false, token: null, loading: false })
            return { success: false, error: error.response?.data?.message || 'Registration failed' }
        } finally {
            set({ loading: false })
        }
    },

    login: async ({ email, password }) => {
        set({ loading: true })
        try {
            const res = await api.post('/api/auth/login', {
                email,
                password
            })
            const { data } = res.data;
            if (res.status === 200) {
                localStorage.clear()
                localStorage.setItem('user', JSON.stringify(data.user))
                localStorage.setItem('token', JSON.stringify(data.accessToken))
                set({ user: data.user, isAuthenticated: true, token: data.accessToken })
                return { success: true, message: data.message }
            } else {
                set({ user: null, isAuthenticated: false, token: null })
                return { success: false, error: res.response.data.message }
            }
        } catch (error) {
            console.error('Error logging in:', error)
            set({ user: null, isAuthenticated: false, token: null, loading: false })
            return { success: false, error: error.response?.data?.message || 'Login failed' }
        } finally {
            set({ loading: false })
        }
    },

    logout: async () => {
        set({ loading: true })
        try {
            await api.post('/api/auth/logout')
            localStorage.clear()
        } catch (error) {
            console.error('Error logging out:', error)
        } finally {
            set({ user: null, isAuthenticated: false, token: null, loading: false })
        }
    }
}))
