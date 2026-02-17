import { useState } from "react"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { useAuthStore } from "@/stores/auth"
import { toast } from "sonner"
import { Mail, UserRound, Lock, Eye, EyeOff, LogIn } from "lucide-react"
import { useLocation } from "wouter"

export function Signup() {
  const [, setLocation] = useLocation();

  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)

  const signup = useAuthStore((state) => state.signup)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      const signupMutate = await signup({
        name,
        email,
        password,
      })
      if (signupMutate) {
        toast.success("Cadastro realizado com sucesso!")
      }
    } catch (error: any) {
      toast.error("Erro ao realizar o cadastro")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-[#f8f9fa] flex flex-col items-center justify-center p-12">
      {/* Logo */}
      <div className="mb-8 flex items-center gap-[11.13px]">
        <img src="/logo.svg" alt="Logo Financy" className="w-[134px] h-[27px]" />
      </div>

      {/* Container */}
      <div className="w-full max-w-[448px] p-8 bg-white rounded-xl border border-gray-200 flex flex-col gap-8">
        {/* Header */}
        <div className="flex flex-col items-center gap-1">
          <h1 className="text-gray-900 text-xl font-bold font-['Inter']">Criar conta</h1>
          <p className="text-gray-600 text-base font-normal font-['Inter']">
            Comece a controlar suas finanças ainda hoje
          </p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-6">
          <div className="flex flex-col gap-4">
            <div className="flex flex-col gap-2">
              <Label htmlFor="name" className="text-gray-700 text-sm font-medium font-['Inter']">
                Nome completo
              </Label>
              <div className="relative">
                <UserRound className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <Input
                  id="name"
                  type="text"
                  placeholder="Seu nome completo"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="pl-10 py-3.5 bg-white rounded-lg border border-gray-300 text-base font-['Inter'] placeholder:text-gray-400"
                />
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <Label htmlFor="email" className="text-gray-700 text-sm font-medium font-['Inter']">
                E-mail
              </Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <Input
                  id="email"
                  type="email"
                  placeholder="mail@exemplo.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="pl-10 py-3.5 bg-white rounded-lg border border-gray-300 text-base font-['Inter'] placeholder:text-gray-400"
                />
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <Label htmlFor="password" className="text-gray-700 text-sm font-medium font-['Inter']">
                Senha
              </Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Digite sua senha"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="pl-10 pr-10 py-3.5 bg-white rounded-lg border border-gray-300 text-base font-['Inter'] placeholder:text-gray-400"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  {showPassword ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                </button>
              </div>
              <p className="text-gray-500 text-xs font-normal font-['Inter']">
                A senha deve ter no mínimo 8 caracteres
              </p>
            </div>
          </div>

          {/* Submit Button */}
          <Button
            type="submit"
            className="h-12 bg-[#1e6e42] hover:bg-[#165a35] text-white text-base font-medium font-['Inter'] rounded-lg"
          >
            Cadastrar
          </Button>

          {/* Divider */}
          <div className="flex items-center gap-3">
            <div className="flex-1 h-px bg-gray-300" />
            <span className="text-gray-500 text-sm font-normal font-['Inter']">ou</span>
            <div className="flex-1 h-px bg-gray-300" />
          </div>

          {/* Sign in */}
          <div className="flex flex-col gap-4">
            <p className="text-center text-gray-600 text-sm font-normal font-['Inter']">
              Já tem uma conta?
            </p>
            <Button
              type="button"
              variant="outline"
              onClick={() => setLocation("/login")}
              className="h-12 bg-white border border-gray-300 text-gray-700 text-base font-medium font-['Inter'] rounded-lg hover:bg-gray-50"
            >
              <LogIn className="w-[18px] h-[18px] mr-2" />
              Fazer login
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
