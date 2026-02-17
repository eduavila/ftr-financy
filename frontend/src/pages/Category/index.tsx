import Navbar from "@/components/Navbar";
import { CategoryModal } from "@/pages/Category/components/CategoryModal";
import { useCategoryModal } from "@/hooks/useCategoryModal";
import { Plus, Tag, ArrowUpDown, Utensils, Pencil, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { Category, CategorySummary } from "@/types";
import { useMutation, useQuery } from "@apollo/client/react";
import { CREATE_CATEGORY, DELETE_CATEGORY, LIST_CATEGORIES, UPDATE_CATEGORY } from "@/lib/graphql/queries/categories";
import { CategoryIcon, getColorScheme } from "../../components/ui/category-icon";
import { CreateCategoryInput } from "@/schemas/category";


export default function CategoryPage() {
    const { data, loading, refetch } = useQuery<{ listCategories: Category[], listCategoriesSummary: CategorySummary }>(LIST_CATEGORIES)

    const [createCategory, { loading: createLoading }] = useMutation(CREATE_CATEGORY, {
        onCompleted() {
            toast.success("Categoria criada com sucesso")
            modal.closeModal()
            refetch()
        },
        onError() {
            toast.error("Falha ao criar a categoria")
        },
    })


    const [deleteCategory, { loading: deleteLoading }] = useMutation(DELETE_CATEGORY, {
        onCompleted() {
            toast.success("Categoria deletada com sucesso")
            modal.closeModal()
            refetch()
        },
        onError() {
            toast.error("Falha ao deletar a categoria")
        },
    })


    const [updateCategory, { loading: updateLoading }] = useMutation(UPDATE_CATEGORY, {
        onCompleted() {
            toast.success("Categoria atualizada com sucesso")
            modal.closeModal()
            refetch()
        },
        onError() {
            toast.error("Falha ao atualizar a categoria")
        },
    })

    const modal = useCategoryModal();

    const handleDeleteCategory = (deleteCategoryId: string) => {
        deleteCategory({ variables: { deleteCategoryId } });
    };

    const handleSubmitModal = (data: CreateCategoryInput) => {
        if (modal.mode === "create") {
            createCategory({ variables: { data } });
        } else {
            updateCategory({ variables: { data, updateCategoryId: modal.category?.id } });
        }
    };

    return (
        <div className="min-h-screen bg-[#f8f9fa] flex flex-col">
            <Navbar />

            <main className="flex-1 p-4 sm:p-8 lg:p-12">
                <div className="max-w-[1280px] mx-auto flex flex-col gap-6 sm:gap-8">
                    {/* Header */}
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                        <div className="flex flex-col gap-0.5">
                            <h1 className="text-gray-900 text-2xl font-bold font-['Inter']">Categorias</h1>
                            <p className="text-gray-600 text-sm sm:text-base font-normal font-['Inter']">
                                Organize suas transações por categorias
                            </p>
                        </div>
                        <Button
                            onClick={() => modal.openCreateModal()}
                            className="h-9 px-3 py-2 bg-[#1e6e42] hover:bg-[#165a35] text-white text-sm font-medium font-['Inter'] rounded-lg w-full sm:w-auto"
                        >
                            <Plus className="w-4 h-4 mr-2" />
                            Nova categoria
                        </Button>
                    </div>

                    {/* Summary Cards */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                        {/* Total Categories */}
                        <div className="p-4 sm:p-6 bg-white rounded-xl border border-gray-200 flex items-start gap-4">
                            <div className="w-8 h-8 flex items-center justify-center shrink-0">
                                <Tag className="w-6 h-6 text-gray-500" />
                            </div>
                            <div className="flex-1 flex flex-col gap-2">
                                <div className="text-gray-900 text-xl sm:text-2xl lg:text-[28px] font-bold font-['Inter']">
                                    {data?.listCategoriesSummary?.categoryCount ?? 0}
                                </div>
                                <div className="text-gray-500 text-xs font-medium font-['Inter'] uppercase">
                                    total de categorias
                                </div>
                            </div>
                        </div>

                        {/* Total Transactions */}
                        <div className="p-4 sm:p-6 bg-white rounded-xl border border-gray-200 flex items-start gap-4">
                            <div className="w-8 h-8 flex items-center justify-center shrink-0">
                                <ArrowUpDown className="w-6 h-6 text-purple-500" />
                            </div>
                            <div className="flex-1 flex flex-col gap-2">
                                <div className="text-gray-900 text-xl sm:text-2xl lg:text-[28px] font-bold font-['Inter']">
                                    {data?.listCategoriesSummary?.transactionCount ?? 0}
                                </div>
                                <div className="text-gray-500 text-xs font-medium font-['Inter'] uppercase">
                                    total de transações
                                </div>
                            </div>
                        </div>

                        {/* Most Used Category */}
                        <div className="p-4 sm:p-6 bg-white rounded-xl border border-gray-200 flex items-start gap-4">
                            <div className="w-8 h-8 flex items-center justify-center shrink-0">
                                <Utensils className="w-6 h-6 text-blue-500 " />
                            </div>
                            <div className="flex-1 flex flex-col gap-2">
                                <div className="text-gray-900 text-xl sm:text-2xl lg:text-[28px] font-bold font-['Inter'] truncate">
                                    {data?.listCategoriesSummary?.mostUsedCategory?.title ?? 'Nenhuma categoria'}
                                </div>
                                <div className="text-gray-500 text-xs font-medium font-['Inter'] uppercase">
                                    categoria mais utilizada
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Categories List */}
                    {loading && (
                        <div className="text-center py-8 text-gray-600">
                            Carregando categorias...
                        </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
                        {data?.listCategories.map((category) => {
                            const colorScheme = getColorScheme(category.color);

                            return (
                                <div
                                    key={category.id}
                                    className="p-4 sm:p-6 bg-white rounded-2xl border border-gray-100 flex flex-col hover:shadow-lg transition-all h-full"
                                >
                                    <div className="flex justify-between items-start">
                                        <CategoryIcon iconName={category.icon} color={category.color} />
                                        <div className="flex items-center gap-2">
                                            <button
                                                onClick={() => handleDeleteCategory(category.id)}
                                                className="w-9 h-9 bg-white border border-gray-100 rounded-lg shadow-sm flex items-center justify-center hover:bg-red-50 hover:border-red-100 transition-all"
                                                title="Excluir"
                                            >
                                                <Trash2 className="w-4 h-4 text-[#EF4444]" />
                                            </button>
                                            <button
                                                onClick={() => modal.openEditModal(category as any)}
                                                className="w-9 h-9 bg-white border border-gray-100 rounded-lg shadow-sm flex items-center justify-center hover:bg-gray-50 hover:border-gray-200 transition-all"
                                                title="Editar"
                                            >
                                                <Pencil className="w-4 h-4 text-[#1E293B]" />
                                            </button>
                                        </div>
                                    </div>

                                    <div className="mt-5 flex flex-col gap-1 flex-1">
                                        <h3 className="text-[#1E293B] text-[18px] font-bold leading-tight">
                                            {category.title}
                                        </h3>
                                        <p className="text-[#64748B] text-sm font-normal line-clamp-2">
                                            {category.description || "Nenhuma descrição informada"}
                                        </p>
                                    </div>

                                    <div className="mt-8 pt-4 border-t border-gray-50 flex items-center justify-between">
                                        <div className={`px-4 py-1.5 ${colorScheme.bg} rounded-full`}>
                                            <span className={`${colorScheme.text} text-xs font-bold font-['Inter']`}>
                                                {category.title}
                                            </span>
                                        </div>
                                        <span className="text-[#64748B] text-sm font-medium">
                                            {category.transactionCount || 0} itens
                                        </span>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </main>

            {/* Modal */}
            <CategoryModal
                open={modal.isOpen}
                onOpenChange={modal.closeModal}
                onSubmit={handleSubmitModal}
                title={modal.mode === "create" ? "Nova Categoria" : "Editar Categoria"}
                defaultValues={modal.getDefaultValues()}
            />
        </div>
    );
}
