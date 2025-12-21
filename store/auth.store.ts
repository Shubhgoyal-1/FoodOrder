import {create} from 'zustand'
import {User} from "@/type";
import {appwriteSignOut, getCurrentUser} from "@/lib/appwrite";
import {isUser} from "@/typeGuards";
import {setUser} from "@sentry/core";

type authState = {
    isAuthenticated: boolean,
    user: User | null,
    isLoading: boolean,

    setIsAuthenticated: (value: boolean) => void,
    setIsUser: (user: User | null) => void,
    setLoading: (isLoading: boolean) => void,
    fetchAuthenticatedUser: () => Promise<void>
    signOut: () => Promise<void>


}

const useAuthStore = create<authState>((set) => ({
    isAuthenticated: false,
    user: null,
    isLoading: true,
    setIsAuthenticated: (value) => set({isAuthenticated: value}),
    setIsUser: (user) => set({user}),
    setLoading: (value) => set({isLoading: value}),
    signOut: async () => {
        await appwriteSignOut()
        set({user: null,isAuthenticated: false})
    },
    fetchAuthenticatedUser: async () => {
        set({isLoading: true})
        try {
            const user = await getCurrentUser()
            if (user && isUser(user)) set({isAuthenticated: true, user: user})
            else set({isAuthenticated: false, user: null})
        } catch (error) {
            console.log(error, "fetchAuthenticatedUser error")
            set({isAuthenticated: false, user: null})
        } finally {
            set({isLoading: false})
        }
    },

}))

export default useAuthStore;