import { useState } from "react"
import logo from "@/assets/logo.svg"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { useAuthStore } from "@/stores/auth"
import { toast } from "sonner"
import { Eye, EyeOff, Lock, Mail, UserRoundPlus } from "lucide-react"
import { useLocation } from "wouter"
import { Checkbox } from "@/components/ui/checkbox"

export function Login() {
  const [, setLocation] = useLocation();
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [loading, setLoading] = useState(false)
  const [rememberMe, setRememberMe] = useState(false)
  const [showPassword, setShowPassword] = useState(false)

  const login = useAuthStore((state) => state.login)
  const error = useAuthStore((state) => state.error)
  const clearError = useAuthStore((state) => state.clearError)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    try {
      const loginMutate = await login({ email, password })
      if (loginMutate) {
        toast.success("Login realizado com sucesso!")
        setLocation('/')
      } else {
        toast.error(error || 'Falha ao realizar o login!')
      }
    } catch (err) {
      console.error(err)
      toast.error('Erro inesperado ao realizar o login')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-[#f8f9fa] flex flex-col items-center justify-center p-4 sm:p-8 lg:p-12">
      <div className="mb-6 sm:mb-8 flex items-center">
        <img src="/logo.svg" alt="Logo Financy" className="w-[134px] h-[27px]" />
      </div>

      <div className="w-full max-w-[448px] p-4 sm:p-6 lg:p-8 bg-white rounded-xl border border-gray-200 flex flex-col gap-6 sm:gap-8">

        <div className="flex flex-col items-center gap-1">
          <h1 className="text-gray-900 text-lg sm:text-xl font-bold font-['Inter']">Fazer login</h1>
          <p className="text-gray-600 text-sm sm:text-base font-normal font-['Inter'] text-center">
            Entre na sua conta para continuar
          </p>
        </div>

        {error && (
          <div className="p-3 bg-red-50 border border-red-200 rounded text-red-700 text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-6">
          <div className="flex flex-col gap-4">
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
                  onChange={(e) => { clearError(); setEmail(e.target.value) }}
                  className="pl-10 py-2.5 sm:py-3.5 bg-white rounded-lg border border-gray-300 text-sm sm:text-base font-['Inter'] placeholder:text-gray-400"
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
                  onChange={(e) => { clearError(); setPassword(e.target.value) }}
                  className="pl-10 pr-10 py-2.5 sm:py-3.5 bg-white rounded-lg border border-gray-300 text-sm sm:text-base font-['Inter'] placeholder:text-gray-400"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  {showPassword ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                </button>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
              <div className="flex items-center gap-2">
                <Checkbox
                  id="remember"
                  checked={rememberMe}
                  onCheckedChange={(checked) => setRememberMe(checked as boolean)}
                />
                <label
                  htmlFor="remember"
                  className="text-gray-700 text-xs sm:text-sm font-normal font-['Inter'] cursor-pointer"
                >
                  Lembrar-me
                </label>
              </div>
              <button
                type="button"
                className="text-[#1e6e42] text-xs sm:text-sm font-medium font-['Inter'] hover:underline"
              >
                Recuperar senha
              </button>
            </div>
          </div>

          {/* Submit Button */}
          <Button
            type="submit"
            className="h-10 sm:h-12 bg-[#1e6e42] hover:bg-[#165a35] text-white text-sm sm:text-base font-medium font-['Inter'] rounded-lg"
          >
            Entrar
          </Button>

          {/* Divider */}
          <div className="flex items-center gap-3">
            <div className="flex-1 h-px bg-gray-300" />
            <span className="text-gray-500 text-xs sm:text-sm font-normal font-['Inter']">ou</span>
            <div className="flex-1 h-px bg-gray-300" />
          </div>

          {/* Sign up */}
          <div className="flex flex-col gap-4">
            <p className="text-center text-gray-600 text-xs sm:text-sm font-normal font-['Inter']">
              Ainda não tem uma conta?
            </p>
            <Button
              type="button"
              variant="outline"
              onClick={() => setLocation("/register")}
              className="h-10 sm:h-12 bg-white border border-gray-300 text-gray-700 text-sm sm:text-base font-medium font-['Inter'] rounded-lg hover:bg-gray-50"
            >
              <UserRoundPlus className="w-4 h-4 sm:w-[18px] sm:h-[18px] mr-2" />
              Criar conta
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
