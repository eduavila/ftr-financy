import { useState } from "react";
import { useLocation } from "wouter";
import Navbar from "@/components/Navbar";
import { UserRound, Mail, LogOut, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuthStore } from "@/stores/auth";
import { useMutation } from "@apollo/client/react";
import { UPDATE_USER } from "@/lib/graphql/queries/users";
import { toast } from "sonner";
import type { UpdateUserInput, UpdateUserResponse } from "@/types";

export default function ProfilePage() {
    const [, setLocation] = useLocation();
    const { user, logout: authLogout, updateProfile } = useAuthStore();
    const [name, setName] = useState(user?.name || "");

    const [updateUser, { loading }] = useMutation<UpdateUserResponse, { id: string; data: UpdateUserInput }>(UPDATE_USER, {
        onCompleted: (data) => {
            if (data?.updateUser) {
                updateProfile(data.updateUser.name);
                toast.success("Perfil atualizado com sucesso!");
            }
        },
        onError: (error) => {
            toast.error(error.message || "Erro ao atualizar perfil");
        }
    });

    const handleSave = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!user?.id) {
            toast.error("Usuário não encontrado");
            return;
        }

        if (!name.trim()) {
            toast.error("Nome não pode estar vazio");
            return;
        }

        await updateUser({
            variables: {
                id: user.id,
                data: {
                    name: name.trim()
                }
            }
        });
    };

    const handleLogout = () => {
        authLogout();
        toast.success("Logout realizado com sucesso");
        setLocation("/login");
    };

    const getInitials = (name: string) => {
        return name
            .split(" ")
            .map(word => word[0])
            .join("")
            .toUpperCase()
            .slice(0, 2);
    };

    return (
        <div className="min-h-screen bg-[#f8f9fa] flex flex-col">
            <Navbar />

            <main className="flex-1 p-12 flex items-center justify-center">
                <div className="w-full max-w-[448px] p-8 bg-white rounded-xl border border-gray-200 flex flex-col gap-8">
                    {/* Header */}
                    <div className="flex flex-col items-center gap-6">
                        <div className="w-16 h-16 bg-[#1e6e42] rounded-full flex items-center justify-center overflow-hidden">
                            <span className="text-white text-2xl font-medium font-['Inter']">
                                {user?.name ? getInitials(user.name) : "??"}
                            </span>
                        </div>
                        <div className="flex flex-col gap-0.5 w-full">
                            <h1 className="text-center text-gray-900 text-xl font-semibold font-['Inter']">
                                {user?.name || "Usuário"}
                            </h1>
                            <p className="text-center text-gray-500 text-base font-normal font-['Inter']">
                                {user?.email || ""}
                            </p>
                        </div>
                    </div>

                    {/* Divider */}
                    <div className="h-px bg-gray-200" />

                    {/* Form */}
                    <form onSubmit={handleSave} className="flex flex-col gap-4">
                        {/* Name Input */}
                        <div className="flex flex-col gap-2">
                            <Label htmlFor="name" className="text-gray-700 text-sm font-medium font-['Inter']">
                                Nome completo
                            </Label>
                            <div className="relative">
                                <UserRound className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                                <Input
                                    id="name"
                                    type="text"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    disabled={loading}
                                    className="pl-10 py-3.5 bg-white rounded-lg border border-gray-300 text-base font-['Inter']"
                                />
                            </div>
                        </div>

                        {/* Email Input (Disabled) */}
                        <div className="flex flex-col gap-2">
                            <Label htmlFor="email" className="text-gray-700 text-sm font-medium font-['Inter']">
                                E-mail
                            </Label>
                            <div className="relative">
                                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                                <Input
                                    id="email"
                                    type="email"
                                    value={user?.email || ""}
                                    disabled
                                    className="pl-10 py-3.5 bg-white rounded-lg border border-gray-300 text-base font-['Inter'] opacity-50 cursor-not-allowed"
                                />
                            </div>
                            <p className="text-gray-500 text-xs font-normal font-['Inter']">
                                O e-mail não pode ser alterado
                            </p>
                        </div>
                    </form>

                    {/* Actions */}
                    <div className="flex flex-col gap-4">
                        <Button
                            onClick={handleSave}
                            disabled={loading || !name.trim() || name === user?.name}
                            className="h-12 bg-[#1e6e42] hover:bg-[#165a35] text-white text-base font-medium font-['Inter'] rounded-lg disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {loading ? (
                                <>
                                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                                    Salvando...
                                </>
                            ) : (
                                "Salvar alterações"
                            )}
                        </Button>
                        <Button
                            onClick={handleLogout}
                            disabled={loading}
                            variant="outline"
                            className="h-12 bg-white border border-gray-300 text-gray-700 text-base font-medium font-['Inter'] rounded-lg hover:bg-gray-50"
                        >
                            <LogOut className="w-[18px] h-[18px] mr-2" />
                            Sair da conta
                        </Button>
                    </div>
                </div>
            </main>
        </div>
    );
}
