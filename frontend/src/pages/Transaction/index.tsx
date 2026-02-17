import { useState } from "react";
import Navbar from "@/components/Navbar";
import { TransactionModal } from "@/pages/Transaction/components/TransactionModal";
import { useTransactionModal } from "@/hooks/useTransactionModal";
import {
    Plus,
    CircleArrowUp,
    CircleArrowDown,
    Edit2,
    Trash2,
    ChevronLeft,
    ChevronRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { Transaction, Category } from "@/types";
import { GET_TRANSACTIONS, DELETE_TRANSACTION, CREATE_TRANSACTION, UPDATE_TRANSACTION } from "@/lib/graphql/queries/transactions";
import { LIST_CATEGORIES } from "@/lib/graphql/queries/categories";
import { useMutation, useQuery } from "@apollo/client/react";
import { CreateTransactionInput } from "@/schemas/transaction";
import { CategoryIcon } from "../../components/ui/category-icon";
import { periodToDateRange, getColorScheme, getDefaultPeriod } from "@/lib/utils";
import { Filters } from "./components/Filters";

export default function TransactionPage() {
    const [page, setPage] = useState(1);
    const [perPage] = useState(10);

    const [filters, setFilters] = useState({
        type: "all",
        category: "all",
        search: "",
        period: getDefaultPeriod(),
    });

    const modal = useTransactionModal();


    const { data: categoriesData } = useQuery<{ listCategories: Category[] }>(LIST_CATEGORIES);

    const dateRange = periodToDateRange(filters.period);

    const { data: transactionsData, loading, refetch } = useQuery<{ transactions: { transactions: Transaction[], totalCount: number } }>(GET_TRANSACTIONS, {
        variables: {
            page,
            perPage,
            filter: {
                type: filters.type === "all" ? null : filters.type,
                categoryId: filters.category === "all" ? null : filters.category,
                search: filters.search || null,
                startDate: dateRange.startDate,
                endDate: dateRange.endDate,
            }
        },
        fetchPolicy: "network-only"
    });

    const [createTransaction, { loading: createLoading }] = useMutation(CREATE_TRANSACTION, {
        onCompleted() {
            toast.success("Transação criada com sucesso")
            modal.closeModal()
            refetch()
        },
        onError() {
            toast.error("Falha ao criar a transação")
        },
    })

    const [updateTransaction, { loading: updateLoading }] = useMutation(UPDATE_TRANSACTION, {
        onCompleted() {
            toast.success("Transação atualizada com sucesso")
            modal.closeModal()
            refetch()
        },
        onError() {
            toast.error("Falha ao atualizar a transação")
        },
    })

    const [deleteTransaction] = useMutation(DELETE_TRANSACTION, {
        onCompleted: () => {
            toast.success("Transação deletada com sucesso!");
            refetch();
        },
        onError: (err) => {
            toast.error(err.message || "Erro ao deletar transação.");
        }
    });

    const categories = categoriesData?.listCategories || [];
    const transactions = transactionsData?.transactions.transactions || [];
    const totalCount = transactionsData?.transactions.totalCount || 0;

    const handleDeleteTransaction = (id: string) => {
        if (window.confirm("Tem certeza que deseja deletar esta transação?")) {
            deleteTransaction({ variables: { deleteTransactionId: id } });
        }
    };

    const totalPages = Math.ceil(totalCount / perPage);
    const from = totalCount === 0 ? 0 : (page - 1) * perPage + 1;
    const to = Math.min(page * perPage, totalCount);


    const handleSubmitModal = (data: CreateTransactionInput) => {
        if (modal.mode === "create") {
            createTransaction({ variables: { data } });
        } else {
            updateTransaction({ variables: { data, updateTransactionId: modal.transaction?.id } });
        }
    };

    return (
        <div className="min-h-screen bg-[#f8f9fa] flex flex-col font-['Inter']">
            <Navbar />

            <main className="flex-1 p-4 sm:p-8 lg:p-12">
                <div className="max-w-[1280px] mx-auto flex flex-col gap-6 sm:gap-8">
                    {/* Header */}
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                        <div className="flex flex-col gap-0.5">
                            <h1 className="text-gray-900 text-[28px] font-bold">Transações</h1>
                            <p className="text-gray-600 text-base font-normal">
                                Gerencie todas as suas transações financeiras
                            </p>
                        </div>
                        <Button
                            onClick={() => modal.openCreateModal()}
                            className="h-10 px-4 bg-[#1e6e42] hover:bg-[#165a35] text-white text-sm font-semibold rounded-lg"
                        >
                            <Plus className="w-4 h-4 mr-2" />
                            Nova transação
                        </Button>
                    </div>

                    {/* Filters Section */}
                    <Filters
                        filters={filters}
                        setFilters={setFilters}
                        page={page}
                        setPage={setPage}
                        categories={categories}
                    />

                    {/* Table Container */}
                    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden flex flex-col">
                        {/* Table Header */}
                        <div className="px-6 py-4 bg-gray-50 border-b border-gray-100 flex items-center text-[11px] font-bold text-gray-400 uppercase tracking-wider">
                            <div className="flex-1">Descrição</div>
                            <div className="w-32 text-center">Data</div>
                            <div className="w-40 text-center">Categoria</div>
                            <div className="w-32 text-center">Tipo</div>
                            <div className="w-32 text-right">Valor</div>
                            <div className="w-24 text-right">Ações</div>
                        </div>

                        {/* Transactions List */}
                        <div className="flex flex-col min-h-[400px]">
                            {loading ? (
                                <div className="flex-1 flex items-center justify-center">
                                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#1e6e42]"></div>
                                </div>
                            ) : transactions.length > 0 ? (
                                transactions.map((transaction: Transaction) => {
                                    const colorScheme = getColorScheme(transaction.category.color);
                                    return (
                                        <div
                                            key={transaction.id}
                                            className="px-6 h-[72px] border-b border-gray-50 flex items-center hover:bg-gray-50/50 transition-colors group"
                                        >
                                            {/* Description with Icon */}
                                            <div className="flex-1 flex items-center gap-4">
                                                <CategoryIcon iconName={transaction.category.icon} color={transaction.category.color} />
                                                <span className="text-gray-900 font-semibold text-sm">
                                                    {transaction.description}
                                                </span>
                                            </div>

                                            {/* Date */}
                                            <div className="w-32 text-center text-gray-500 text-sm">
                                                {new Date(transaction.date).toLocaleDateString("pt-BR")}
                                            </div>

                                            {/* Category Badge */}
                                            <div className="w-40 flex justify-center">
                                                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${colorScheme.bg} ${colorScheme.text}`}>
                                                    {transaction.category.title}
                                                </span>
                                            </div>

                                            {/* Type */}
                                            <div className="w-32 flex justify-center items-center gap-2">
                                                {transaction.type === "INCOME" ? (
                                                    <>
                                                        <CircleArrowUp className="w-4 h-4 text-green-500" />
                                                        <span className="text-green-600 text-sm font-medium">Entrada</span>
                                                    </>
                                                ) : (
                                                    <>
                                                        <CircleArrowDown className="w-4 h-4 text-red-500" />
                                                        <span className="text-red-600 text-sm font-medium">Saída</span>
                                                    </>
                                                )}
                                            </div>

                                            {/* Amount */}
                                            <div className="w-32 text-right">
                                                <span className={`text-sm font-bold ${transaction.type === "INCOME" ? "text-gray-900" : "text-gray-900"}`}>
                                                    {transaction.type === "INCOME" ? "+ " : "- "}
                                                    R$ {transaction.amount.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}
                                                </span>
                                            </div>

                                            {/* Actions */}
                                            <div className="w-24 flex justify-end items-center gap-1">
                                                <button
                                                    onClick={() => handleDeleteTransaction(transaction.id)}
                                                    className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all"
                                                >
                                                    <Trash2 className="w-4 h-4" />
                                                </button>
                                                <button
                                                    onClick={() => modal.openEditModal(transaction as any)}
                                                    className="p-2 text-gray-400 hover:text-[#1e6e42] hover:bg-green-50 rounded-lg transition-all"
                                                >
                                                    <Edit2 className="w-4 h-4" />
                                                </button>
                                            </div>
                                        </div>
                                    );
                                })
                            ) : (
                                <div className="flex-1 flex flex-col items-center justify-center p-8 text-center text-gray-500">
                                    <p className="text-sm font-medium">Nenhuma transação encontrada</p>
                                    <p className="text-xs">Tente ajustar seus filtros ou buscar por outro termo.</p>
                                </div>
                            )}
                        </div>

                        {/* Footer / Pagination */}
                        <div className="px-6 py-5 flex items-center justify-between border-t border-gray-100 bg-gray-50/30">
                            <div className="text-gray-500 text-sm font-medium">
                                <span className="text-gray-900 font-bold">{from} a {to}</span> | {totalCount} resultados
                            </div>

                            <div className="flex items-center gap-1.5">
                                <Button
                                    variant="ghost"
                                    size="icon"
                                    className="h-8 w-8 hover:bg-gray-100 text-gray-500 disabled:opacity-30"
                                    onClick={() => setPage(Math.max(1, page - 1))}
                                    disabled={page === 1}
                                >
                                    <ChevronLeft className="w-4 h-4" />
                                </Button>

                                {totalPages > 0 && [...Array(totalPages)].map((_, i) => {
                                    const pageNum = i + 1;
                                    if (totalPages > 5) {
                                        if (pageNum === 1 || pageNum === totalPages || (pageNum >= page - 1 && pageNum <= page + 1)) {
                                            return (
                                                <Button
                                                    key={pageNum}
                                                    variant={page === pageNum ? "default" : "ghost"}
                                                    className={`h-8 w-8 p-0 text-sm font-bold transition-all ${page === pageNum
                                                        ? "bg-[#1e6e42] hover:bg-[#165a35] text-white shadow-sm"
                                                        : "text-gray-500 hover:bg-gray-100"
                                                        }`}
                                                    onClick={() => setPage(pageNum)}
                                                >
                                                    {pageNum}
                                                </Button>
                                            );
                                        } else if (pageNum === page - 2 || pageNum === page + 2) {
                                            return <span key={pageNum} className="text-gray-300 px-1 select-none">...</span>;
                                        }
                                        return null;
                                    }

                                    return (
                                        <Button
                                            key={pageNum}
                                            variant={page === pageNum ? "default" : "ghost"}
                                            className={`h-8 w-8 p-0 text-sm font-bold transition-all ${page === pageNum
                                                ? "bg-[#1e6e42] hover:bg-[#165a35] text-white shadow-sm"
                                                : "text-gray-500 hover:bg-gray-100"
                                                }`}
                                            onClick={() => setPage(pageNum)}
                                        >
                                            {pageNum}
                                        </Button>
                                    );
                                })}

                                <Button
                                    variant="ghost"
                                    size="icon"
                                    className="h-8 w-8 hover:bg-gray-100 text-gray-500 disabled:opacity-30"
                                    onClick={() => setPage(Math.min(totalPages, page + 1))}
                                    disabled={page === totalPages || totalPages === 0}
                                >
                                    <ChevronRight className="w-4 h-4" />
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>
            </main>

            <TransactionModal
                open={modal.isOpen}
                onOpenChange={modal.closeModal}
                onSubmit={handleSubmitModal}
                categories={categories}
                title={modal.mode === "create" ? "Nova Transação" : "Editar Transação"}
                defaultValues={modal.getDefaultValues()}
            />
        </div>
    );
}
