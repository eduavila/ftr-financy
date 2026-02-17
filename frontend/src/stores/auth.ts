import { create } from "zustand"
import { persist } from "zustand/middleware"
import { apolloClient } from "@/lib/graphql/apollo"
import type { User, RegisterInput, LoginInput } from '@/types'
import { REGISTER } from '@/lib/graphql/mutations/Register'
import { LOGIN } from '../lib/graphql/mutations/Login'

type RegisterMutationData = {
  register: {
    token: string
    refreshToken: string
    user: User
  }
}

type LoginMutationData = {
  login: {
    token: string
    refreshToken: string
    user: User
  }
}

interface AuthState {
  user: User | null
  token: string | null
  isAuthenticated: boolean
  error: string | null
  signup: (data: RegisterInput) => Promise<boolean>
  login: (data: LoginInput) => Promise<boolean>
  clearError: () => void
  logout: () => void
  updateProfile: (name: string) => void
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      token: null,
      isAuthenticated: false,
      error: null,
      login: async (loginData: LoginInput) => {
        try {
          const { data } = await apolloClient.mutate<LoginMutationData, { data: LoginInput }>({
            mutation: LOGIN,
            variables: {
              data: {
                email: loginData.email,
                password: loginData.password
              }
            }
          })

          if (data?.login) {
            const { user, token } = data.login
            set({
              user: {
                id: user.id,
                name: user.name,
                email: user.email,
                role: user.role,
                createdAt: user.createdAt,
                updatedAt: user.updatedAt
              },
              token,
              isAuthenticated: true
              ,
              error: null
            })
            return true
          }
          return false
        } catch (error) {
          console.log("Erro ao fazer o login")
          const message = (error as any)?.graphQLErrors?.[0]?.message || (error as any)?.message || 'Erro ao fazer login'
          set({ error: message })
          return false
        }
      },
      signup: async (registerData: RegisterInput) => {
        try {
          const { data } = await apolloClient.mutate<
            RegisterMutationData,
            { data: RegisterInput }
          >({
            mutation: REGISTER,
            variables: {
              data: {
                name: registerData.name,
                email: registerData.email,
                password: registerData.password
              }
            }
          })
          if (data?.register) {
            const { token, user } = data.register
            set({
              user: {
                id: user.id,
                name: user.name,
                email: user.email,
                role: user.role,
                createdAt: user.createdAt,
                updatedAt: user.updatedAt
              },
              token,
              isAuthenticated: true
              ,
              error: null
            })
            return true
          }
          return false
        } catch (error) {
          console.log("Erro ao fazer o cadastro")
          const message = (error as any)?.graphQLErrors?.[0]?.message || (error as any)?.message || 'Erro ao cadastrar'
          set({ error: message })
          return false
        }
      },
      clearError: () => set({ error: null }),
      updateProfile: (name: string) => set((state) => ({
        user: state.user ? { ...state.user, name } : null
      })),
      logout: () => {
        set({
          user: null,
          token: null,
          isAuthenticated: false
        })
        apolloClient.clearStore()
      },
    }),
    {
      name: 'auth-storage'
    }
  )
)
