import {create} from 'zustand'
import {User} from "@/type";
import {getCurrentUser} from "@/lib/appwrite";
import {isUser} from "@/typeGuards";

type authState = {
    isAuthenticated: boolean,
    user: User | null,
    isLoading: boolean,

    setIsAuthenticated: (value: boolean) => void,
    setIsUser: (user: User | null) => void,
    setLoading: (isLoading: boolean) => void,
    fetchAuthenticatedUser: () => Promise<void>


}

const useAuthStore = create<authState>((set) => ({
    isAuthenticated: false,
    user: null,
    isLoading: true,
    setIsAuthenticated: (value) => set({isAuthenticated: value}),
    setIsUser: (user) => set({user}),
    setLoading: (value) => set({isLoading: value}),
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
    }

}))

export default useAuthStore;